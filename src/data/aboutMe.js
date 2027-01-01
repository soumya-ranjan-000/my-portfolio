
export const aboutMeData = {
    overview: {
        yearsOfExperience: "6", // Feb 2021 onwards, as stated on the résumé
        certifications: "5",
        projects: "10+", // Kept as estimate, resume lists one main but implies many features
        companies: "3" // HTC Global Services (Etihad), Transunion, Wipro
    },
    workHistory: [
        {
            company: "HTC Global Services · Etihad Airways",
            role: "AI Evaluation Engineer / SDET",
            location: "Abu Dhabi, UAE · On-site",
            duration: "08.2026 - Current",
            description: "Leading a 7-person onshore/offshore QA team and the end-to-end evaluation of Etihad's two customer-facing AI agents: a Cognigy IVR voice agent and an agentic web chatbot.",
            achievements: [
                "Lead 4 offshore and 3 onshore QA engineers, agreeing acceptance criteria with AI engineers, business analysts and product owners and driving Jira defects to closure.",
                "Evaluate both agents across 11 servicing journeys, including Know My Booking, change booking, seats, meals, excess baggage, check-in, payment and flight status.",
                "Set the chatbot release gate: hallucination rate is measured every release, and promotion is blocked when grounding accuracy regresses.",
                "Architected a Python and LangGraph pipeline that simulates multi-turn conversations, with Azure STT/TTS and ElevenLabs audio for speech-to-speech testing of the voice agent.",
                "Built a dataset of 1,000+ multi-turn scenarios from booking policies and FAQs to test intents, entities, context retention, fallback handling and adversarial edge cases.",
                "Scored agents with 8 DeepEval metrics, including Faithfulness, Hallucination, Task Completion and Tool Correctness, plus policy checks.",
                "Performance-tested the agent workflows, measuring the voice agent's reply time and, with LangFuse traces, latency across retrieval, agent routing and tool calls.",
                "Automated prompt injection and jailbreak tests, with LangFuse tracing to locate failures."
            ]
        },
        {
            company: "TransUnion",
            role: "Senior SDET",
            location: "Bengaluru, India",
            duration: "06.2025 - 07.2026",
            description: "Led a 5-person QA team across the TruAudience dashboard, compliance APIs, audience data and AI agents.",
            achievements: [
                "Reviewed automation code and test strategies, mentored engineers, and ran test planning, defect triage and release-readiness reviews.",
                "Led design and rollout of automation frameworks in Playwright, Selenium and Robot Framework, improving test execution efficiency by 70% and setting standards across multiple projects.",
                "Designed the test strategy for 2 RAG/AI agents, scoring retrieval separately from generation and tool use separately from answer quality, so each failure could be traced to its stage.",
                "Evaluated the RAG pipeline with 5 RAGAS metrics on a golden Q&A dataset, and the Search & Discovery Agent with 4 DeepEval metrics, catching regressions across model and prompt versions.",
                "Performance-tested RAG and agent workflows with LangSmith traces, measuring the effect of chunk size, overlap and top-k on response time.",
                "Ran distributed k6 and Locust load tests across 5 AWS components and validated Spot.io, which replaces up to 50% of On-Demand EC2 with cheaper Spot Instances.",
                "Automated API tests with REST Assured, Postman and OpenAPI, with CI/CD gates in Jenkins and Harness.",
                "Created 2 in-house tools: an LLM-based self-healing locator for Robot Framework, and a database client that connects 5 data sources and generates SQL through an AI chatbot."
            ]
        },
        // One tenure, two client engagements; the résumé only dates the tenure.
        {
            company: "Wipro",
            role: "Senior Project Engineer",
            location: "Bengaluru, India",
            duration: "02.2021 - 06.2025",
            engagements: [
                {
                    role: "Senior Project Engineer, QA Lead",
                    client: "Charles Schwab",
                    description: "Two-year banking engagement, leading a 3-person QA team for one year and automating Salesforce and core banking regression.",
                    achievements: [
                        "Automated Salesforce Sales Cloud and Service Cloud regression in Selenium and Playwright, increasing end-to-end test coverage by 85% and reducing critical production defects by 40%.",
                        "Set up smoke and sanity checks on 3 critical Salesforce workflows (leads, cases, accounts) before UAT.",
                        "Built REST Assured and Postman suites for Salesforce, MuleSoft and core banking APIs, covering OAuth 2.0 and failover.",
                        "Connected UI and API suites to Jenkins, GitLab CI and Azure DevOps with Allure and Extent reporting, and ran cross-browser tests on 4 browsers.",
                        "Logged and tracked 200+ defects in Jira with severity classification and root cause analysis."
                    ]
                },
                {
                    role: "Software Trainee",
                    client: "Qatar Airways",
                    description: "2.4-year airline engagement, building the automation framework behind booking, servicing and check-in.",
                    achievements: [
                        "Architected a Java, Selenium, Playwright, TestNG and Cucumber (BDD) framework and automated 14 booking workflows, from flight search and reservation to payment, check-in, refunds and rebooking.",
                        "Led automation design reviews and mentored junior QA engineers on framework and coding standards.",
                        "Designed REST Assured and Postman suites for 7 API domains, covering authentication, schema, contract and third-party integration checks.",
                        "Tested 4 platforms (web, mobile, Crew Management, Salesforce CRM), with Appium for Android and iOS.",
                        "Used SQL to verify 6 data areas, including reservations, ticketing, payments and loyalty points.",
                        "Ran parallel suites in Jenkins, BrowserStack and LambdaTest, and supported production release validation."
                    ]
                }
            ]
        }
    ],
    education: [
        {
            institution: "Gangadhar Meher University",
            degree: "BSC.IST - Information Science and Telecommunication",
            location: "Sambalpur, Odisha, India",
            year: "01.2020",
            description: "GPA: 83%"
        },
        {
            institution: "G M Junior College",
            degree: "Intermediate",
            location: "Sambalpur, Odisha, India",
            year: "01.2017",
            description: "GPA: 69%"
        },
        {
            institution: "D.A.V HIGH SCHOOL",
            degree: "Matriculation",
            location: "Jharsuguda, India",
            year: "01.2015",
            description: "GPA: 92%"
        }
    ],
    certifications: [
        "Kubernetes and Cloud Native Associate (KCNA)",
        "Microsoft AZ-900",
        "GitHub Copilot",
        "Oracle Cloud Infrastructure 2023 Certified Foundations Associate",
        "Postman API Fundamentals Student Expert"
    ],
    awards: [
        "Client Delight Award – Q3 2026",
        "Quarterly Performance Award – Q4 2025",
        "Habit Bearer Award",
        "Victory League Award",
        "The Bright Beginning Award",
        "Inspiring Performance Award",
        "Habit Flagbearer - Demonstrating Stewardship Award"
    ]
};
