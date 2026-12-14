import { motion } from 'framer-motion';

const Overview = ({ data }) => {
    const stats = [
        { label: 'Years of experience', value: data.yearsOfExperience },
        { label: 'Certifications', value: data.certifications },
        { label: 'Projects shipped', value: data.projects },
        { label: 'Companies', value: data.companies },
    ];

    return (
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {stats.map((stat, idx) => (
                <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    viewport={{ once: true }}
                    className={`px-1 py-8 md:px-6 ${idx % 2 === 1 ? 'border-l border-line pl-5' : ''} ${idx >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${idx === 2 ? 'lg:border-l lg:pl-6' : ''}`}
                >
                    <dd className="display text-6xl md:text-7xl">{stat.value}</dd>
                    <dt className="eyebrow mt-3">{stat.label}</dt>
                </motion.div>
            ))}
        </dl>
    );
};

export default Overview;
