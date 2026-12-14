import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowUpRight } from 'react-icons/hi2';

function ProjectCard({ slug, title, image, description, tags = [], index = 0 }) {
    const number = String(index + 1).padStart(2, '0');
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: (index % 3) * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: '-40px' }}
            className="h-full"
        >
            <Link
                to={`/projects/${slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-dark-800/50 transition-colors duration-300 hover:border-white/20"
            >
                {/* Image plate — light so diagram/screenshot images with white backgrounds sit cleanly */}
                <div className="relative m-2 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-[#efeee8]">
                    {image && !imgFailed ? (
                        <img
                            src={image}
                            alt=""
                            loading="lazy"
                            onError={() => setImgFailed(true)}
                            className="h-full w-full object-contain p-5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                    ) : (
                        <span className="display text-6xl text-dark-700/30">{number}</span>
                    )}
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-dark-900 text-paper opacity-0 transition-all duration-300 group-hover:opacity-100">
                        <HiArrowUpRight size={14} />
                    </span>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <div className="mb-3 flex items-center gap-3">
                        <span className="font-mono text-[11px] text-paper-dim">{number}</span>
                        <span className="h-px flex-1 bg-line" />
                    </div>
                    <h3 className="text-xl font-medium leading-snug text-paper transition-colors group-hover:text-primary-300">
                        {title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-paper-muted">
                        {description}
                    </p>
                    {tags?.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                            {tags.slice(0, 4).map((tag) => (
                                <span key={tag} className="chip py-0.5">{tag}</span>
                            ))}
                        </div>
                    )}
                </div>
            </Link>
        </motion.div>
    );
}

export default ProjectCard;
