import { motion } from 'framer-motion';
import { HiDownload, HiArrowRight } from 'react-icons/hi';
import { aboutMeData } from '../data/aboutMe';
import Overview from '../components/about/Overview';
import Timeline from '../components/about/Timeline';
import Certifications from '../components/about/Certifications';
import Awards from '../components/about/Awards';
import SectionHeader from '../components/SectionHeader';

const skills = [
    { title: 'Automation', items: ['Playwright', 'Selenium', 'Robot Framework', 'Appium', 'Cucumber'] },
    { title: 'API & Data', items: ['RestAssured', 'Kafka', 'Testcontainers', 'MongoDB'] },
    { title: 'Languages', items: ['Python', 'Java', 'JavaScript', 'C#'] },
    { title: 'Frontend', items: ['React', 'Tailwind CSS', 'HTML5 / CSS3', 'Framer Motion'] },
    { title: 'Tooling', items: ['Git', 'Docker', 'Jenkins', 'Postman', 'Grafana', 'JIRA'] },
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
                            I'm an SDET and automation engineer with a knack for building robust testing
                            frameworks. From Salesforce suites at Wipro and agentic test tooling at TransUnion
                            to evaluating Etihad's AI voice and chat agents, I like the hard part: making tests fast, stable and trusted.
                        </p>
                        <p>
                            Outside work I explore new tech, contribute to open source and game. I believe
                            clean code and efficient automation make software delivery smoother and faster.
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
