import { motion } from 'framer-motion';
import { HiDownload, HiArrowRight } from 'react-icons/hi';
import { aboutMeData } from '../data/aboutMe';
import Overview from '../components/about/Overview';
import Timeline from '../components/about/Timeline';
import Certifications from '../components/about/Certifications';
import Awards from '../components/about/Awards';
import SectionHeader from '../components/SectionHeader';

const skills = [
    { title: 'Test Automation', items: ['Selenium WebDriver', 'Playwright', 'Appium', 'TestNG', 'Cucumber (BDD)', 'Robot Framework', 'PyTest'] },
    { title: 'API & Data', items: ['REST Assured', 'Postman', 'Swagger / OpenAPI', 'Contract testing', 'OAuth 2.0', 'Kafka / RabbitMQ', 'SQL'] },
    { title: 'AI & LLM Testing', items: ['DeepEval', 'RAGAS', 'LLM-as-a-judge', 'Golden datasets', 'Prompt injection', 'LangGraph / LangChain', 'LangSmith / LangFuse'] },
    { title: 'Languages & Performance', items: ['Java', 'Python', 'JavaScript', 'Shell / Bash', 'k6', 'Locust', 'CloudWatch / Splunk'] },
    { title: 'CI/CD & Cloud', items: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Azure DevOps', 'Docker / Kubernetes', 'AWS / GCP', 'BrowserStack'] },
];

function About() {
    return (
        <div className="w-full">
            {/* Intro */}
            <section className="shell grid gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="eyebrow mb-6"><span className="text-primary-400">03</span>&nbsp;&nbsp;About</p>
                    <h1 className="display text-6xl md:text-8xl">
                        Quality is a feature. <em className="italic text-primary-400">I engineer it.</em>
                    </h1>
                    <div className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-paper-muted">
                        <p>
                            I'm a hands-on Senior Automation QA Lead and SDET with 6 years of automation testing
                            across airline, banking and FinTech, for Etihad Airways, Qatar Airways, Charles Schwab
                            and TransUnion. I've led QA teams at 3 employers, and currently lead 7 people across
                            onshore and offshore, setting test strategy, automation standards and release gates.
                        </p>
                        <p>
                            Along the way that has meant 70% better test execution efficiency, 85% more coverage and
                            40% fewer critical production defects. These days I also evaluate conversational AI
                            agents. Outside work I explore new tech, contribute to open source and game.
                        </p>
                    </div>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <a href="/resume.pdf" download className="btn-primary">
                            <HiDownload /> Download résumé
                        </a>
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline group">
                            View online <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                        </a>
                    </div>
                </motion.div>

                <motion.figure
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15, duration: 0.8 }}
                    className="group relative mx-auto w-full max-w-sm self-start lg:mt-12"
                >
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl border border-line">
                        <img
                            src="/images/about.png"
                            alt="Soumya Ranjan by the sea"
                            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                        />
                    </div>
                    <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-paper-dim">
                        <span>fig. 01</span>
                        <span>off-duty</span>
                    </figcaption>
                </motion.figure>
            </section>

            <section className="shell pb-24">
                <Overview data={aboutMeData.overview} />
            </section>

            <section className="shell pb-24 md:pb-32">
                <SectionHeader index="A" label="Experience" title="Work history" />
                <Timeline data={aboutMeData.workHistory} />
            </section>

            <section className="shell pb-24 md:pb-32">
                <SectionHeader index="B" label="Toolkit" title="What I work with" />
                <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
                    {skills.map((cat) => (
                        <div key={cat.title} className="bg-dark-900 p-6">
                            <h3 className="eyebrow mb-5">{cat.title}</h3>
                            <ul className="space-y-2.5">
                                {cat.items.map((item) => (
                                    <li key={item} className="text-paper">{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section className="shell pb-24 md:pb-32">
                <SectionHeader index="C" label="Credentials" title="Certified & recognised" />
                <div className="grid gap-12 lg:grid-cols-2">
                    <Certifications data={aboutMeData.certifications} />
                    <Awards data={aboutMeData.awards} />
                </div>
            </section>

            <section className="shell pb-24 md:pb-32">
                <SectionHeader index="D" label="Education" title="Education" />
                <Timeline data={aboutMeData.education} />
            </section>
        </div>
    );
}

export default About;
