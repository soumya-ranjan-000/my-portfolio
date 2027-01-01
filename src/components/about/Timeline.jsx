import { motion } from 'framer-motion';

const Achievements = ({ items }) => (
    <ul className="mt-4 max-w-2xl space-y-2">
        {items.map((ach, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-paper-muted">
                <span className="mt-[3px] font-mono text-[11px] text-primary-400">✓</span>
                <span>{ach}</span>
            </li>
        ))}
    </ul>
);

const Timeline = ({ data }) => (
    <ol className="border-t border-line">
        {data.map((item, idx) => (
            <motion.li
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                viewport={{ once: true }}
                className="grid gap-3 border-b border-line py-8 md:grid-cols-[200px_1fr] md:gap-10"
            >
                <div className="font-mono text-xs leading-relaxed text-paper-dim">
                    <div>{item.duration || item.year}</div>
                    {item.location && <div className="mt-1">{item.location}</div>}
                </div>
                <div>
                    <h3 className="text-xl font-medium text-paper">{item.role || item.degree}</h3>
                    <p className="mt-1 text-primary-300/90">{item.company || item.institution}</p>
                    {item.description && <p className="mt-3 max-w-2xl text-paper-muted">{item.description}</p>}
                    {item.achievements && <Achievements items={item.achievements} />}
                    {item.engagements && (
                        <ol className="mt-6 space-y-8 border-l border-line pl-5 md:pl-6">
                            {item.engagements.map((eng) => (
                                <li key={eng.client}>
                                    <h4 className="text-lg font-medium text-paper">{eng.client}</h4>
                                    <p className="mt-1 text-sm text-primary-300/90">{eng.role}</p>
                                    <p className="mt-3 max-w-2xl text-paper-muted">{eng.description}</p>
                                    <Achievements items={eng.achievements} />
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            </motion.li>
        ))}
    </ol>
);

export default Timeline;
