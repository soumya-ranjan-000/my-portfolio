
export const aboutMeData = {
    overview: {
        yearsOfExperience: "5+", // Feb 2021 onwards; résumé says "nearly 6"
        certifications: "5",
        projects: "10+", // Kept as estimate, resume lists one main but implies many features
        companies: "3" // HTC Global Services (Etihad), Transunion, Wipro
    },
    workHistory: [
        {
            company: "HTC Global Services · Etihad Airways",
            role: "AI Engineer, Conversational AI & Agentic Systems",
            location: "Abu Dhabi, UAE · On-site",
            duration: "08.2026 - Current",
            description: "Building the evaluation frameworks behind Etihad's AI voice agent (booking IVR) and agentic web chatbot: multi-turn simulation, LLM-as-a-judge scoring, RAG validation, tracing and guardrail testing.",
            achievements: [
                "Voice agent: built a Python evaluation framework for the Cognigy-powered IVR, using LangGraph to simulate stateful, multi-turn customer conversations with conditional routing.",
                "Voice agent: curated 1,000+ multi-turn scenarios from booking policies, FAQs and servicing requirements, including synthetic data, edge cases and adversarial inputs.",
                "Voice agent: developed a speech-to-speech pipeline with Azure Speech (STT, TTS) and ElevenLabs that generates caller audio, transcribes replies and scores acoustic and semantic quality.",
                "Voice agent: implemented LLM-as-a-judge scoring with DeepEval and custom Python metrics for faithfulness, hallucination rate, policy adherence and task completion across 7 servicing workflows.",
                "Web chatbot: built a DeepEval framework with custom RAG metrics (faithfulness, answer relevance, contextual relevancy) covering 7 customer journeys, including change booking, check-in and payment.",
                "Web chatbot: automated tool-calling checks for tool selection, parameter accuracy, execution order and response synthesis, with Langfuse tracing to find root causes of AI defects.",
                "Web chatbot: engineered adversarial suites for prompt injection, jailbreaks and policy violations to test guardrails and safe fallback."
            ]
        },
        {
            company: "TransUnion",
            role: "AI Engineer",
            location: "Bengaluru, India",
            duration: "06.2025 - 07.2026",
            description: "Architected Python-based RAG and agentic AI applications for search, discovery and audience building over enterprise analytics data.",
            achievements: [
                "Designed modular RAG pipelines with LangChain, LangGraph, Google Vertex AI and Neo4j vector search for context-aware retrieval and grounded responses.",
                "Tuned chunking, embeddings, top-k retrieval and context assembly to improve relevance, answer quality and inference efficiency.",
                "Developed LangGraph agent workflows with state management, conversation memory, conditional routing and validated tool calling.",
                "Created evaluation frameworks with PyTest, DeepEval, RAGAS and LLM-as-a-judge, running golden datasets in CI to catch model, prompt and retrieval regressions.",
                "Integrated Google ADK and benchmarked Gemini, Claude Sonnet and Gemma at application level.",
                "Traced retrieval and agent runs with LangSmith, and added guardrails for prompt injection, input validation and sensitive-data exposure."
            ]
        },
        {
            company: "Wipro · Charles Schwab",
            role: "Senior Project Engineer, Salesforce Developer",
            location: "Bengaluru, India",
            duration: "02.2021 - 06.2025",
            description: "Developed Salesforce Sales Cloud and Service Cloud solutions, including Einstein AI, in a regulated banking environment.",
            achievements: [
                "Implemented Einstein Bots, Case Classification and Next Best Action in Service Cloud, configuring intents, dialogs and models for automated service and case routing.",
                "Configured Einstein Prediction Builder, refining training datasets and business rules based on observed behaviour.",
                "Built REST and SOAP integrations with core banking applications using Apex callouts, OAuth 2.0 and asynchronous processing, and worked on MuleSoft API-led integration.",
                "Wrote scalable Apex classes, triggers and SOQL/SOSL, plus reusable Lightning Web Components.",
                "Managed CI/CD releases across development, QA, UAT and production with Bamboo, Bitbucket and Azure DevOps."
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
