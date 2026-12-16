
export const aboutMeData = {
    overview: {
        yearsOfExperience: "5+", // Feb 2021 to 2026 is approx 5 years
        certifications: "5",
        projects: "10+", // Kept as estimate, resume lists one main but implies many features
        companies: "3" // HTC Global Services (Etihad), Transunion, Wipro
    },
    workHistory: [
        {
            company: "HTC Global Services · Etihad Airways",
            role: "Senior AI Test Engineer (AI Evaluation) | SDET",
            location: "Abu Dhabi, UAE · On-site",
            duration: "08.2026 - Current",
            description: "Evaluating Etihad's AI voice agent (booking IVR) and agentic web chatbot: multi-turn simulation, LLM-as-a-judge, RAG validation and red teaming.",
            achievements: [
                "Voice IVR: architected a Python + LangGraph evaluation simulator for Etihad's Cognigy-powered IVR, using Azure STT/TTS and ElevenLabs to mock audio for end-to-end acoustic and semantic testing of multi-turn workflows.",
                "Voice IVR: benchmarked context retention, hallucination rate and policy compliance with DeepEval; validated RAG answers against Oracle databases and enterprise documents for FAQs, Meals, Baggage, Flight Status and Seat Selection.",
                "Voice IVR: engineered a dataset of 1,000+ multi-turn scenarios synthesized from business rules, including adversarial edge cases to stress-test guardrails.",
                "Web chatbot: built a DeepEval harness for multi-turn state retention and automated tests verifying the LLM reliably triggers business APIs for Check-in, Booking Changes, Shuttle and Payments.",
                "Web chatbot: implemented custom DeepEval metrics (Faithfulness, Answer Relevance, Contextual Relevancy) for the RAG pipeline, with LangFuse tracing to debug retrieval steps and agentic routing.",
                "Web chatbot: designed automated red-teaming suites probing for prompt injection and jailbreaks, hardening the bot against adversarial and off-topic inputs."
            ]
        },
        {
            company: "Transunion",
            role: "SDET Engineer",
            location: "Bengaluru",
            duration: "06.2025 - 07.2026",
            description: "Spearheading agentic automation and AI-driven testing initiatives.",
            achievements: [
                "Built agentic automation frameworks using Playwright and Selenium tailored for AI agents.",
                "Deployed MCP servers to bridge local testing tools with LLMs for real-time context.",
                "Optimized CI/CD pipelines with hybrid Playwright & AI-driven validation.",
                "Engineered RAG workflows to generate high-coverage test data and edge-case scenarios."
            ]
        },
        {
            company: "Wipro Pvt Ltd",
            role: "Senior Project Engineer (SDET/QA)",
            location: "Bengaluru",
            duration: "12.2024 - 06.2025",
            description: "Led automation framework scalability and team mentorship.",
            achievements: [
                "Achieved 100% API coverage using RestAssured, accelerating defect detection by 30%.",
                "Integrated test automation into CI/CD pipelines (Bamboo, Bitbucket, SauceLabs).",
                "Guided a team of 5 junior engineers, boosting productivity by 35%."
            ]
        },
        {
            company: "Wipro Pvt Ltd",
            role: "Software Trainee (SDET/QA)",
            location: "Bangalore",
            duration: "02.2021 - 11.2024",
            description: "Delivered comprehensive test automation solutions for web and Salesforce applications.",
            achievements: [
                "Increased test coverage by 85% and reduced critical production issues by 40%.",
                "Authored Cucumber/Gherkin feature files for better cross-team collaboration.",
                "Developed Playwright frameworks integrated with Jenkins on AWS EC2.",
                "Identified and tracked over 200 bugs with a 95% closure rate."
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
