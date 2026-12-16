## At a glance

| | |
| --- | --- |
| **What** | The site you are reading right now, plus the admin console that publishes it |
| **Why** | A portfolio that needs a redeploy for every typo stops getting updated; a hosted CMS means a second bill and a second place content can rot |
| **How** | An admin console behind GitHub OAuth writes Markdown straight into this repo through the GitHub API, so publishing *is* a commit |
| **Stack** | React 18 · Vite 5 · Tailwind CSS 3 · react-router 6 · Octokit · react-markdown (+ Mermaid, KaTeX, PrismJS) · Vercel |
| **Size** | ~8,100 lines of JS/JSX across the public site, the reader and the admin console |
| **Proof** | This page was written in that editor and stored as `data/projects/portfolio-cms.md` |

## The problem

A portfolio is a long-lived thing that gets edited in short, irregular bursts: a new project here, a fixed sentence there, an award six months later. Two usual options both work badly for that:

- **Hard-code the content.** Every edit means opening an editor, touching JSX, rebuilding and redeploying. The friction is small but constant, so the site quietly goes stale.
- **Bolt on a hosted CMS.** Now there's an account, probably a bill, an API to be rate-limited by, and the content lives somewhere that can disappear independently of the code.

I wanted the editing experience of a CMS with the durability of plain files in Git: content reviewable in a diff, restorable from history, and never dependent on a service I don't control.

## The idea: the repo is the database

There's no content database. A project is two files committed next to the code:

```text
data/projects/portfolio-cms.json   # metadata: title, slug, tags, cover, status
data/projects/portfolio-cms.md     # the body you're reading
```

The admin console is a GitHub API client in a browser tab. When you hit publish, it commits. The flow end to end:

```mermaid
flowchart LR
    A[Admin console<br/>/admin] -->|GitHub OAuth| B[Octokit]
    B -->|commit .json + .md| C[(GitHub repo)]
    C -->|push triggers| D[Vercel build]
    C -->|raw.githubusercontent| E[Public site<br/>reads content]
    D --> E
```

Two consequences fall out of this, and they're the whole point:

1. **Every edit has an author, a message and a diff.** Content history is just `git log`. A bad edit is reverted the way a bad commit is.
2. **Reading never needs a token.** Visitors fetch content from `raw.githubusercontent.com`, not the authenticated API, so the public site isn't subject to GitHub's API rate limits and doesn't ship credentials.

## Getting in: OAuth, with an allowlist of one

`/admin` is a route on the public site, so the interesting question is who gets past it.

Login is the GitHub OAuth web flow with `scope=repo` — the token must be able to commit. The code-for-token exchange needs a client secret, which cannot live in a Vite bundle, so it runs server-side in `api/github-oauth.js` as a Vercel function. To keep `npm run dev` working identically, `vite.config.mjs` registers a middleware that mirrors the same endpoint locally.

Authorisation is deliberately crude, because the real rule is crude:

```js
const isAuthorized = user.login === import.meta.env.VITE_ADMIN_GITHUB_USERNAME;
```

One username. `ProtectedRoute` shows a login card without a token and a 403 card to anyone who authenticates as somebody else. Logging out revokes the token through GitHub's `/applications/:id/token` endpoint rather than just dropping it from `localStorage` — a forgotten token in a browser is a live `repo`-scoped credential, and clearing the key would leave it valid.

There's no link to `/admin` anywhere in the navigation. `Ctrl + Shift + A` navigates there.

## Storage targets: pluggable backends behind one interface

The console doesn't talk to GitHub directly. It asks `storageManager` for a driver, and every driver implements the same small interface:

```js
{ getFile, upsertFile, deleteFile, listFiles, uploadImage }
```

Three drivers exist: **GitHub** (Octokit), **Google Drive** (Drive v3 REST), and a **sandbox** that keeps everything in `localStorage` so the admin UI can be explored without credentials and without writing anything real.

Targets carry two independent flags, and the asymmetry between them is intentional:

- `isWriteActive` is **exclusive** — exactly one target receives writes, so there is never ambiguity about where a publish landed.
- `isReadActive` is **per-target and additive** — the site reads from every active target in parallel and merges the results, which is what makes migrating between backends a non-event.

A guard stops you disabling reads on the target you're currently writing to, which would hide your own publishes.

### Listing files without an API token

Public reads go through `raw.githubusercontent.com`, which serves individual files but can't list a directory. So after each write the GitHub driver regenerates `data/<dir>/index.json` — a plain manifest of what's in the folder — and commits it alongside the content. Visitors fetch the manifest, then the files it names. Directory listing without authentication, at the cost of one extra file per folder.

## Reading content: three tiers, newest wins

`useCMS` assembles the project list from three sources, in priority order:

1. **Remote CMS targets** — whatever was published, fetched at runtime.
2. **Local files** — `import.meta.glob('../../data/projects/*.json')`, bundled at build time.
3. **A static array** in `src/data/projects.js`.

Each tier only contributes a project if its slug hasn't already been claimed, and drafts are filtered out before anything renders. The practical effect is a site that degrades gracefully instead of failing: if GitHub is unreachable or the repo is misconfigured, the build-time copy of the content still renders, and if that somehow fails too, the hard-coded array keeps the page from being empty. A portfolio that shows a spinner during an outage is worse than one showing slightly stale content.

## The editor

Writing happens in a split-pane Markdown editor with scroll-synced live preview — the preview uses the exact same renderer as the public page, so there's no "looked right in the editor" surprise.

The details that actually save time:

- **Images by drag-and-drop or paste.** Dropping a file or pasting from the clipboard uploads it and inserts the Markdown. Screenshots go from clipboard to published page without touching the filesystem.
- **A document outline** built by a hand-written heading parser that skips fenced and indented code blocks — so a `# comment` inside a Bash snippet doesn't become a heading.
- **Fullscreen** via a React portal, for long pieces.
- **Autosaved drafts** in `localStorage`, because a browser tab is a lossy place to keep a half-written case study.

## The reader

The public renderer handles what technical writing actually needs:

- **Mermaid diagrams**, rendered with a dark theme and a toggle to inspect the raw source (the diagram above is one).
- **KaTeX math**, via `remark-math` + `rehype-katex`.
- **Syntax highlighting** through PrismJS, with copy and download buttons on every block.
- **A table of contents** that tracks the active section with an `IntersectionObserver`.
- **GFM tables**, click-to-zoom images, inline video for `.mp4`/`.webm`/`.ogg`, YouTube embeds, and sandboxed iframes for Marimo/Jupyter notebooks.

## What I'd do differently

- **The single-username allowlist is a design limit, not a feature.** It's right for one person and wrong the moment a second editor needs access.
- **`scope=repo` is broader than this needs.** It grants full control of every repo the user owns, to write Markdown into one folder. A fine-grained token scoped to a single repository would be the correct trade.
- **`src/admin/services/githubCMS.js` is dead code** — superseded by the driver in `storageManager.js` and still sitting in the tree. Worth deleting rather than leaving for the next reader to puzzle over.
