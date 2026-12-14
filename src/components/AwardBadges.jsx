import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaStar, FaAward, FaRibbon, FaTimes } from 'react-icons/fa';

// High-fidelity inline SVG Wipro Logo
const WiproLogo = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 100 100" className={`${className} flex-shrink-0`}>
        {/* Core circle */}
        <circle cx="50" cy="50" r="16" fill="#1b365d" />
        {/* Colorful ring dots */}
        <circle cx="50" cy="20" r="7.5" fill="#e4002b" />
        <circle cx="71" cy="29" r="7.5" fill="#ff5c39" />
        <circle cx="80" cy="50" r="7.5" fill="#ffb81c" />
        <circle cx="71" cy="71" r="7.5" fill="#00b050" />
        <circle cx="50" cy="80" r="7.5" fill="#00a3e0" />
        <circle cx="29" cy="71" r="7.5" fill="#0033a0" />
        <circle cx="20" cy="50" r="7.5" fill="#753bbd" />
        <circle cx="29" cy="29" r="7.5" fill="#ec4899" />
    </svg>
);

// High-fidelity inline SVG TransUnion Logo
const TransUnionLogo = ({ className = "w-4 h-4" }) => (
    <svg viewBox="0 0 100 100" className={`${className} flex-shrink-0`}>
        {/* TransUnion brand color background */}
        <rect x="5" y="5" width="90" height="90" rx="20" fill="#00a9e0" />
        {/* Stylized 't' */}
        <path 
            d="M36 28 V64 C36 69, 39 72, 45 72 H48 M28 44 H45" 
            fill="none" 
            stroke="white" 
            strokeWidth="9.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
        />
        {/* Stylized 'u' */}
        <path 
            d="M56 44 V62 C56 68, 60 72, 67 72 C74 72, 78 68, 78 62 V44" 
            fill="none" 
            stroke="white" 
            strokeWidth="9.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
        />
    </svg>
);

const CompanyLogo = ({ logoKey, sizeClass = "w-4 h-4" }) => {
    if (logoKey === 'wipro') {
        return <WiproLogo className={sizeClass} />;
    }
    if (logoKey === 'transunion') {
        return <TransUnionLogo className={sizeClass} />;
    }
    return null;
};

const awards = [
    {
        id: 'tu-q4-2025',
        title: 'Quarterly Performance Award – Q4 2025',
        company: 'TransUnion',
        logo: 'transunion',
        description: 'Awarded for outstanding performance, ownership, and contribution to test automation. Improved test stability, execution efficiency, and delivered reliable results leveraging GenAI.',
        icon: FaTrophy,
        color: 'from-cyan-400 to-blue-500',
        glowColor: 'group-hover:border-cyan-500/30 group-hover:shadow-cyan-500/5',
        image: 'https://media.licdn.com/dms/image/v2/D562DAQGxbFJjDD54vg/profile-treasury-image-shrink_800_800/B56ZstZXu8IkAY-/0/1765993191704?e=1781294400&v=beta&t=LF1t9mAg_W-DamoW6Q7P5q8VyV3WgCOzKdtAh6YUUQo'
    },
    {
        id: 'wipro-habit-bearer',
        title: 'Habit Bearer Award',
        company: 'Wipro',
        logo: 'wipro',
        description: 'Recognized for consistently embodying core organizational habits, strong work ethics, and delivering quality outputs.',
        icon: FaRibbon,
        color: 'from-amber-400 to-orange-500',
        glowColor: 'group-hover:border-amber-500/30 group-hover:shadow-amber-500/5'
    },
    {
        id: 'wipro-victory-league',
        title: 'Victory League Award',
        company: 'Wipro',
        logo: 'wipro',
        description: 'Awarded for outstanding contributions to project milestones and high-performance framework development.',
        icon: FaTrophy,
        color: 'from-yellow-400 to-amber-500',
        glowColor: 'group-hover:border-yellow-500/30 group-hover:shadow-yellow-500/5'
    },
    {
        id: 'wipro-bright-beginning',
        title: 'The Bright Beginning Award',
        company: 'Wipro',
        logo: 'wipro',
        description: 'Awarded to promising newcomers for outstanding quick learning, proactive ownership, and early impact.',
        icon: FaStar,
        color: 'from-cyan-400 to-blue-500',
        glowColor: 'group-hover:border-cyan-500/30 group-hover:shadow-cyan-500/5'
    },
    {
        id: 'wipro-inspiring-perf',
        title: 'Inspiring Performance Award',
        company: 'Wipro',
        logo: 'wipro',
        description: 'Recognized for high-impact achievements, outstanding SDET contributions, and driving automation success.',
        icon: FaMedal,
        color: 'from-purple-400 to-indigo-500',
        glowColor: 'group-hover:border-purple-500/30 group-hover:shadow-purple-500/5'
    },
    {
        id: 'wipro-habit-flagbearer',
        title: 'Habit Flagbearer',
        company: 'Wipro',
        logo: 'wipro',
        description: 'Recognized as an exemplary role model for outstanding team stewardship, mentorship, and technical leadership.',
        icon: FaAward,
        color: 'from-emerald-400 to-teal-500',
        glowColor: 'group-hover:border-emerald-500/30 group-hover:shadow-emerald-500/5'
    },
];

function AwardBadges() {
    const [selectedAward, setSelectedAward] = useState(null);

    useEffect(() => {
        if (!selectedAward) return;
        const onKey = (e) => e.key === 'Escape' && setSelectedAward(null);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedAward]);

    return (
        <div className="relative">
            <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
                {awards.map((award, idx) => {
                    const IconComponent = award.icon;
                    return (
                        <motion.li
                            key={award.id}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: (idx % 2) * 0.05, duration: 0.45 }}
                            viewport={{ once: true }}
                            className="border-b border-line"
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedAward(award)}
                                className="group flex w-full items-start gap-4 py-6 text-left"
                            >
                                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-paper-muted transition-colors group-hover:border-primary-400/50 group-hover:text-primary-400">
                                    <IconComponent className="h-4 w-4" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="flex items-center gap-2">
                                        <CompanyLogo logoKey={award.logo} sizeClass="w-3.5 h-3.5" />
                                        <span className="eyebrow">{award.company}</span>
                                    </span>
                                    <span className="mt-1.5 block text-lg font-medium text-paper transition-colors group-hover:text-primary-300">
                                        {award.title}
                                    </span>
                                    <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-paper-muted">
                                        {award.description}
                                    </span>
                                </span>
                                <span className="mt-1 font-mono text-xs text-paper-dim transition-transform group-hover:translate-x-0.5 group-hover:text-paper">→</span>
                            </button>
                        </motion.li>
                    );
                })}
            </ul>

            {/* Detail dialog */}
            <AnimatePresence>
                {selectedAward && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedAward(null)}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-dark-950/80 p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="award-dialog-title"
                            initial={{ scale: 0.97, y: 12 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.97, y: 12 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-dark-800 p-7 shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedAward(null)}
                                className="absolute right-5 top-5 text-paper-dim transition-colors hover:text-paper"
                                aria-label="Close"
                            >
                                <FaTimes className="h-4 w-4" />
                            </button>

                            <div className="mb-5 flex items-center gap-2">
                                <CompanyLogo logoKey={selectedAward.logo} sizeClass="w-5 h-5" />
                                <span className="eyebrow text-primary-400">{selectedAward.company} award</span>
                            </div>

                            <h2 id="award-dialog-title" className="display text-4xl">
                                {selectedAward.title}
                            </h2>

                            <p className="mt-4 text-sm leading-relaxed text-paper-muted">
                                {selectedAward.description}
                            </p>

                            {selectedAward.image && (
                                <div className="mt-6 overflow-hidden rounded-lg border border-line bg-dark-950">
                                    <img
                                        src={selectedAward.image}
                                        alt={selectedAward.title}
                                        className="h-auto max-h-[300px] w-full object-contain"
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default AwardBadges;
