import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import { aboutMeData } from '../data/aboutMe';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
});

const tools = [
    'Java', 'Selenium', 'Playwright', 'REST Assured', 'Appium', 'TestNG', 'Cucumber', 'Robot Framework', 'Python', 'PyTest',
    'Postman', 'DeepEval', 'RAGAS', 'LangGraph', 'LangFuse', 'Cognigy', 'k6', 'Locust', 'Jenkins', 'Docker', 'AWS',
];

function HeroSection() {
    const { overview } = aboutMeData;
    const report = [
        { k: 'experience', v: `${overview.yearsOfExperience} yrs` },
        { k: 'companies', v: overview.companies },
        { k: 'certifications', v: overview.certifications },
        { k: 'projects', v: overview.projects },
    ];

    return (
        <section className="relative overflow-hidden">
            {/* Background texture */}
            <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_top_left,black_20%,transparent_70%)]" />

            <div className="shell relative grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:pb-24">
                {/* Copy */}
                <div>
                    <motion.div {...fadeUp(0)} className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className="chip border-primary-400/25 text-primary-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                            Currently AI Evaluation Engineer / SDET @ HTC Global · Etihad Airways
                        </span>
                        <span className="eyebrow">Abu Dhabi, UAE</span>
                    </motion.div>

                    <motion.h1 {...fadeUp(0.08)} className="display text-[3.4rem] sm:text-7xl lg:text-[5.75rem]">
                        I build the tests that let teams{' '}
                        <em className="italic text-primary-400">ship with confidence.</em>
                    </motion.h1>

                    <motion.p {...fadeUp(0.16)} className="mt-8 max-w-xl text-lg leading-relaxed text-paper-muted">
                        I'm <span className="text-paper">Soumya Ranjan</span>, a Senior Automation QA Lead
                        with 6 years across airline, banking and FinTech. I lead QA teams, build automation
                        frameworks for web, mobile and APIs, and evaluate conversational AI agents.
                    </motion.p>

                    <motion.div {...fadeUp(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
                        <Link to="/projects" className="btn-primary group">
                            See my work
                            <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        <Link to="/contact" className="btn-outline">
                            Get in touch
                        </Link>
                    </motion.div>
                </div>

                {/* Portrait + report card */}
                <motion.figure
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative mx-auto w-full max-w-sm lg:max-w-none"
                >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-dark-800">
                        <img
                            src="/images/hero.png"
                            alt="Portrait of Soumya Ranjan"
                            className="h-full w-full object-cover object-top grayscale contrast-110"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent" />
                    </div>

                    {/* Test-report overlay */}
                    <figcaption className="absolute inset-x-3 bottom-3 rounded-xl border border-line bg-dark-900/85 p-4 font-mono text-[11.5px] backdrop-blur-md">
                        <div className="mb-3 flex items-center justify-between text-paper-dim">
                            <span>$ run profile.spec</span>
                            <span className="text-primary-400">PASS</span>
                        </div>
                        <ul className="space-y-1.5">
                            {report.map((r) => (
                                <li key={r.k} className="flex items-center gap-2">
                                    <span className="text-primary-400">✓</span>
                                    <span className="text-paper-muted">{r.k}</span>
                                    <span className="flex-1 border-b border-dotted border-line" />
                                    <span className="text-paper">{r.v}</span>
                                </li>
                            ))}
                        </ul>
                    </figcaption>
                </motion.figure>
            </div>

            {/* Tool marquee */}
            <div className="relative border-y border-line py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                <div className="flex w-max animate-marquee gap-10 font-mono text-xs uppercase tracking-[0.2em] text-paper-dim">
                    {[...tools, ...tools].map((t, i) => (
                        <span key={i} className="flex items-center gap-10">
                            {t}
                            <span className="text-primary-400/50">/</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
