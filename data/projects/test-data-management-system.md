![TDMS: self-healing airline test data](/images/projects/tdms/cover.png)

## At a glance

| | |
| --- | --- |
| **What** | A service that creates, checks and repairs airline test data (PNRs) automatically, for manual and automated tests |
| **Why** | Test PNRs silently expire, get cancelled or get purged, and QA was rebuilding them by hand |
| **How** | QA declares the data a test needs in a YAML block on the test case; TDMS keeps a live PNR that matches it, forever |
| **Stack** | Go 1.25 · PostgreSQL (pgx, JSONB) · server-rendered HTML + htmx · QMetry API · pluggable LLMs (OpenAI, Azure, Anthropic, Gemini, Ollama) |
| **Size** | ~9,500 lines of Go, ~2,000 lines of tests, 4 SQL migrations |
| **Proof** | Running against a real QMetry project ([screenshots](#see-it-running)); 15 tested packages, 76 tests + 57 subtests, all passing ([test suite](#proof-the-test-suite)) |

## The problem

Airline test data isn't a static row in a table. A PNR (booking record) is **live state inside the airline's reservation system**, and it decays on its own:

- its **check-in window closes** as the departure date approaches,
- a test **cancels or refunds** it, so it can't be reused,
- the airline **auto-cancels or purges** it overnight.

So data that was valid on Monday fails a test on Thursday, nobody touched it, and the failure looks like a product bug. QA kept hand-building PNRs and re-checking them before every run. That's slow, it doesn't scale across teams, and it makes test results untrustworthy.

## The idea: a self-healing loop

TDMS keeps **declared intent** and **live reality** in sync. You declare once what data a test needs, and the system keeps reality matching it:

```mermaid
flowchart LR
    A[QMetry test case<br/>YAML block] -->|sync| B[(TDMS<br/>Postgres)]
    B --> C{Live PNR<br/>still valid?}
    C -->|yes| D[Keep it]
    C -->|no: expired, consumed, dead| E[Retire with reason]
    E --> F[Generate fresh PNR<br/>from the requirement]
    F --> B
    C -->|PSS unreachable| G[check_error:<br/>leave it alone]
```

Two ideas make this work:

1. **Slots vs instances.** A *slot* belongs to a test case forever ("this cancel test needs one confirmed PNR"). An *instance* is the actual PNR filling it right now. Instances get used up and replaced; the slot never dies, and every retired instance is kept as a debugging trail.
2. **TDMS owns the truth.** Tests never report back "I cancelled it". A test's claim is what it *tried* to do, not what happened. TDMS looks at the real booking and decides. A side effect: a failed test run leaves its data untouched and valid for the retry.

## Declaring the data: one YAML block per test

QA writes the requirement (the **Do's**: what shape the PNR must have) and the validity rules (the **Don'ts**: conditions that make it unusable) in a custom field on the test case:

```yaml
# What PNR this test needs (the Do's)
requirement:
  airline: EK
  trip_type: round_trip
  passengers:
    ADT: 1
  route: AUH-LHR
  depart: T+90d          # relative: 90 days from the day it is generated
  return: T+97d
  cabin: economy
  ticketed: true

# When this data stops being usable (the Don'ts; all must pass)
validity:
  class: OWNED           # OWNED = test mutates the booking; SHARED = read-only
  rules:
    - checkin_window: { opens_hrs: 48, closes_hrs: 2 }
    - booking_status: { valid_when: [CONFIRMED, TICKETED], consumed_when: CANCELLED }
```

**Relative dates** (`T+90d`) are the key detail: a fixed date would book a trip in the past when the PNR is regenerated months later. They turn the block into a template that regenerates correctly forever.

Every rule has the same shape (field, operator, value) and is checked against a **versioned dictionary** of legal fields, operators and enum values. That lets one generic evaluator check any rule, and a malformed rule is rejected on ingest instead of failing at 2am.

## How a run works

Every run (scheduled, a custom scan, or an action on selected test cases) has two steps:

1. **Sync**: one QMetry search lists every test case in the team's folder; each TDMS block is normalised, hashed and stored per environment. A test case that leaves the folder is marked *orphaned*, but only after a **complete, non-empty** listing, so a flaky API call can't wipe a team's data.
2. **Evaluate**: each slot's live PNR is checked against its stored block, then acted on by mode:

| Mode | What it does |
| --- | --- |
| `check` | Report only |
| `heal` | Retire invalid PNRs, generate fresh ones, fill empty slots |
| `regenerate` | Replace selected test cases' PNRs even if they're still valid |

A PNR is retired **only on a positive finding**, always with a reason:

| Finding | Retire reason |
| --- | --- |
| Check-in window closed (now past departure − `closes_hrs`) | `expired` |
| Booking status failed and equals the rule's `consumed_when` | `consumed` |
| Booking status failed otherwise, or the PSS returns 404 | `dead` |
| The test case's block changed since generation | `requirement_changed` |
| Regenerated from the UI | `manual` |

### The instance lifecycle

```mermaid
stateDiagram-v2
    [*] --> EmptySlot
    EmptySlot --> Generating: TDMS generates
    Generating --> Valid: created + verified
    Generating --> EmptySlot: generation fails, retry
    Valid --> Consumed: hit terminal state
    Valid --> Expired: time rule failed
    Valid --> Dead: airline killed it
    Consumed --> Retired
    Expired --> Retired
    Dead --> Retired
    Retired --> EmptySlot: regenerate fresh instance
```

### "Unknown" never deletes data

The verdict function is deliberately three-valued. If the reservation system can't be reached or a value can't be evaluated, the result is *unknown*, and unknown **never** retires a PNR:

```go
// judge decides a live PNR's fate from the booking lookup result and the
// slot's compiled rules.
func judge(booking *pss.Booking, lookupErr error, checks []dictionary.CompiledCheck) verdict {
	if errors.Is(lookupErr, pss.ErrNotFound) {
		return verdict{kind: verdictInvalid,
			reason: model.ReasonDead, failedRule: "pnr_not_found"}
	}
	if lookupErr != nil {
		// PSS unreachable: we know nothing, so we change nothing.
		return verdict{kind: verdictUnknown,
			err: fmt.Errorf("looking up PNR: %w", lookupErr)}
	}
	snap := pss.Snapshot(booking)
	for _, check := range checks {
		ok, err := rules.Evaluate(check, snap)
		if err != nil {
			return verdict{kind: verdictUnknown,
				err: fmt.Errorf("evaluating %s: %w", check.Rule, err)}
		}
		if !ok {
			return verdict{kind: verdictInvalid,
				reason: retireReason(check, snap), failedRule: check.Rule}
		}
	}
	return verdict{kind: verdictValid}
}
```

Every rule result is also written to the run's **activity log** in plain English, for example `Rule checkin_window: FAIL — departs 2026-10-02 09:15 UTC, check-in closes 2026-10-02 07:15 UTC`, so anyone can see exactly why a PNR was replaced.

### Change detection that costs nothing

Blocks are normalised before hashing, so reformatting isn't mistaken for a change. A changed hash flags the PNR for re-evaluation, and it's regenerated only if it's now actually invalid. Ingest is **idempotent**: running it twice does nothing the second time, so scheduled batches and (future) real-time events can share one safe path.

## The AI authoring tool: an AI that can't make things up

Writing YAML blocks by hand is a barrier, so TDMS has an **Author** page: pick a test case (its description, precondition and steps are pulled from QMetry), and an LLM proposes its test data. The design rule is that **the AI never writes the block**. It only proposes values, and code decides what to use:

1. **Closed vocabulary.** The model answers through structured output with a JSON Schema generated from the dictionary: airlines, trip types, cabins, passenger types and statuses are enums.
2. **Every value needs a verbatim quote** from the test case. Code checks that the quote is really there and **drops any value whose quote isn't**:

```go
// verified reports whether a quote really appears in the test case.
verified := func(quote string) bool {
	q := normalize(quote)
	return len(q) >= 3 && strings.Contains(src, q)
}
// reject explains why a proposed value was not used.
reject := func(key, value, quote string) {
	p := Provenance{Kind: ProvDefault}
	if value != "" && value != NotStated {
		if quote == "" {
			p.Note = fmt.Sprintf("The AI suggested %s without quoting "+
				"the test case, so it wasn't used.", value)
		} else if !verified(quote) {
			p.Note = fmt.Sprintf("The AI suggested %s, but its quote \"%s\" "+
				"isn't in the test case, so it wasn't used.", value, quote)
		}
		// ...
	}
	prov[key] = p
}
```

3. **Code re-checks everything.** Strict decoding (unknown fields rejected), every enum re-validated (local models enforce schemas loosely), dates returned as numbers and written as `T+90d` by code.
4. **Provenance badges** on every field: *From test case* (with the quote), *Interpreted* ("next month" → 30 days, "Abu Dhabi" → AUH), *Default*, *Needs input* or *Edited*.
5. **Generate** validates the form with the same checks the generator uses, renders canonical YAML, **re-parses it and requires the same hash**, then shows a plain-English read-back ("1 adult, round trip AUH–LHR, invalid once cancelled. Correct?") and mis-declaration warnings (e.g. marked read-only but has a `consumed_when` rule).

Without an LLM configured, the page still works as a manual form with the same validation.

## Built for many teams

- **Isolation by `team_id`**: every table carries it or reaches it through `slots`, and handlers only ever receive a repository bound to the signed-in user's team. Another team's IDs return 404.
- **Three roles**: the *operator* creates teams and environments from the CLI; *team admins* configure the QMetry folder, environments, daily run times and timezone, report emails and members; *members* run scans and heal or regenerate test cases.
- **Scheduler and worker**: each team's heal runs are queued daily in its own timezone (deduplicated in the database), executed one at a time, and reported by email.
- **Security**: bcrypt passwords with forced change of temporary ones, hashed server-side session tokens (12h absolute / 2h idle, HttpOnly + Secure + SameSite cookies), per-IP and per-email login rate limiting, Go 1.25 cross-origin CSRF protection and a strict Content-Security-Policy.

## Architecture

```mermaid
flowchart TB
    UI[Web UI<br/>Go templates + htmx] --> W[Worker<br/>one run at a time]
    S[Scheduler<br/>per-team timezone] --> W
    UI --> L[LLM providers<br/>for the Author page]
    W --> SC[Scan pipeline<br/>sync → evaluate → heal]
    W --> N[SMTP reports]
    SC --> Q[QMetry client]
    SC --> P[PSS client<br/>lookup + generation]
    SC --> RU[Rule evaluator<br/>+ dictionary]
    SC --> DB[(Postgres<br/>tdms schema · JSONB)]
```

| Package | Responsibility |
| --- | --- |
| `internal/scan` | Sync + evaluate pipeline, verdicts, retire reasons, pluggable `Source` for test-management tools |
| `internal/dictionary`, `internal/rules` | Rule vocabulary (v1.2.0), requirement validation, generic evaluator |
| `internal/authoring`, `internal/llm` | AI authoring with evidence checks, form ↔ block, canonical YAML; provider adapters |
| `internal/qmetry`, `internal/pss` | QMetry search and block parsing; reservation-system lookup and PNR generation |
| `internal/worker`, `internal/scheduler` | Run queue and per-team daily schedules |
| `internal/storage`, `migrations/` | Postgres store, team-scoped repositories, embedded migrations |
| `internal/web`, `internal/auth` | Handlers, templates, sessions, passwords |

Why Postgres instead of a document store: the core is highly relational (test → slot → instances → environment → history), and it needs **atomic reservation** (two parallel runs must never take the same PNR) and **reporting** (valid counts per environment, failing replenishment). The flexible YAML block lives in a JSONB column, so there's no second database.

## See it running

These screenshots are from TDMS running against its real QMetry project (`ACP`, folder `/chatbot-booking-retrival`) and a mock reservation system (PSS) deployed on Render. Only the signed-in email address has been masked.

### Dashboard

Slot health per environment, the next scheduled heal run, recent runs, and recent problems. The `generation_failed` rows are real too: on 29 Sep the generator refused a requirement for airline `EY` because the dictionary didn't know it yet, instead of guessing.

![TDMS dashboard: 4 valid PNRs in acp-dev, schedule, recent runs and problems](/images/projects/tdms/ui-dashboard.webp)

### The self-healing loop, on a real test case

`ACP-TC-1` expanded: its YAML block as written in QMetry, and its PNR history. Two earlier PNRs (`MS3JE9`, `JCV9SJ`) were found **dead** in the live system and retired with that reason; each time, the slot was refilled with a freshly generated PNR, and `UMWJS7` is the current valid one. Nobody rebuilt test data by hand.

![Test case ACP-TC-1 with its TDMS block and PNR history showing two retired (dead) PNRs and the current valid one](/images/projects/tdms/ui-testcase-expanded.webp)

### A heal run and its activity log

A full heal run: sync found 7 test cases in the folder (4 carrying a TDMS block, none changed), then every live PNR was checked against the PSS with the rule result written in plain English, for example *"PNR UMWJS7 is valid: Rule booking_status: PASS, status TICKETED is in [CONFIRMED TICKETED]"*. The log is searchable, filterable and downloadable.

![Run detail: 4 checked, 4 valid, with a step-by-step activity log](/images/projects/tdms/ui-run-detail.webp)

### Every PNR it has ever created

The creation report: 6 PNRs generated since the project started, what each one is now, and the run that created it. The two `dead` retirements match the history above.

![Creation report: 6 PNRs created, 4 valid and 2 retired as dead](/images/projects/tdms/ui-generation-report.webp)

### The AI authoring tool refusing to guess

The Author page on `ACP-TC-4`, a test case with no block yet. The model (here `gpt-4o-mini`) proposed values, and every field shows where its value came from. Two proposals were **rejected by code** because the model couldn't quote the test case: *"The AI suggested SHARED without quoting the test case, so it wasn't used"* and the same for the ticketed flag. The route is marked **Needs input** because the test case never names one. QA fixes those fields, then **Generate YAML** renders the block.

![Author page: AI-proposed test data with provenance badges and rejected unquoted suggestions](/images/projects/tdms/ui-author-ai.webp)

## Proof: the test suite

The whole suite runs without a database or network, against fakes for QMetry, the reservation system and the LLM:

![go test ./... — 15 packages, 76 tests and 57 subtests, all passing](/images/projects/tdms/go-test-all.png)

The anti-hallucination guarantees are tested directly. For example, `TestExtractDropsValuesWithFabricatedQuotes` feeds the extractor an answer whose quotes aren't in the test case and asserts the values are thrown away:

![AI authoring evidence-check tests: 6 of 6 passing](/images/projects/tdms/go-test-authoring.png)

Other tests cover the things that would hurt most in production:

| Test | Guards against |
| --- | --- |
| `TestJudge` | Wrong retire reason, or retiring on an unknown result |
| `TestRefundedIsConsumedWhenDeclared` | Ticketed bookings that become `REFUNDED` on cancel |
| `TestShouldOrphanOnlyOnCompleteFullListing` | A partial QMetry response orphaning a team's test cases |
| `TestGeneratedYAMLIsReadByIngestAndIsIdempotent` | Authoring and ingest disagreeing about a block |
| `TestEditingAnExistingBlockKeepsItsHash` | No-op edits triggering needless regeneration |
| `TestWarningsFlagMisdeclaration` | Read-only tests that actually mutate their data |
| `TestNormalizeToleratesPunctuationButNotWords` | Quote matching being too loose or too strict |

## What's next

Honest limits of the current version:

- **Ancillaries** (seat, baggage, lounge): generation fails loudly rather than guessing until the mapping is designed.
- **Reservation**, handing a PNR to a test run under a lock: the schema is ready, nothing uses it yet.
- **SHARED data**: read-only tests still get their own slot; the many-tests-share-one-PNR dedup isn't built.
- **Write-back to QMetry**: the authoring tool is copy-paste for now.

## Takeaways

- Treat test data as **live state with a lifecycle**, not fixtures.
- Let the system **verify reality** instead of trusting what tests claim they did.
- Use AI for **intent, never for correctness**: closed vocabularies, verifiable evidence, and code that has the final word.
