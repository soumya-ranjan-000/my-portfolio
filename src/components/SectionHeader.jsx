import { motion } from 'framer-motion';

/**
 * Editorial section header: numbered mono eyebrow, large serif title,
 * optional supporting copy and a right-aligned action slot.
 */
function SectionHeader({ index, label, title, children, action, as: Tag = 'h2' }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 md:mb-14"
        >
            <div className="mb-6 flex items-center gap-3 border-t border-line pt-5">
                {index && <span className="font-mono text-[11px] text-primary-400">{index}</span>}
                <span className="eyebrow">{label}</span>
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="max-w-3xl">
                    <Tag className="display text-5xl md:text-6xl">{title}</Tag>
                    {children && <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper-muted md:text-lg">{children}</p>}
                </div>
                {action && <div className="shrink-0">{action}</div>}
            </div>
        </motion.div>
    );
}

export default SectionHeader;
