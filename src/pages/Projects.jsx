import React, { useState, useMemo } from 'react';
import ProjectCard from '../components/ProjectCard';
import { useCMS } from "../hooks/useCMS";
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';

function Projects() {
    const { projects, loadingProjects } = useCMS();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState('all');

    // 1. Extract all unique tags dynamically from loaded projects
    const allTags = useMemo(() => {
        const tagsSet = new Set(['all']);
        projects.forEach(project => {
            if (project.tags && Array.isArray(project.tags)) {
                project.tags.forEach(tag => {
                    if (tag) tagsSet.add(tag.trim().toLowerCase());
                });
            }
        });
        return Array.from(tagsSet);
    }, [projects]);

    // 2. Filter projects list based on search query and selected tag
    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            const matchesSearch = 
                project.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                project.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (project.tags && project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));

            const matchesTag = 
                selectedTag === 'all' || 
                (project.tags && project.tags.some(tag => tag.trim().toLowerCase() === selectedTag));

            return matchesSearch && matchesTag;
        });
    }, [projects, searchQuery, selectedTag]);

    // Helper to format tag label
    const formatTagLabel = (tag) => {
        if (tag === 'all') return 'All';
        if (tag === 'bdd') return 'BDD';
        if (tag === 'llm' || tag === 'api') return tag.toUpperCase();
        return tag.charAt(0).toUpperCase() + tag.slice(1);
    };

    return (
        <div className="shell py-16 md:py-24">
            <motion.header
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-14"
            >
                <p className="eyebrow mb-6"><span className="text-primary-400">01</span>&nbsp;&nbsp;Work</p>
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <h1 className="display text-6xl md:text-8xl">
                        Projects <em className="italic text-paper-muted">&amp;</em> frameworks
                    </h1>
                    {!loadingProjects && (
                        <span className="font-mono text-xs text-paper-dim md:pb-3">
                            {String(filteredProjects.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} shown
                        </span>
                    )}
                </div>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-muted">
                    Test automation frameworks, self-healing and AI-assisted tooling, reporting dashboards
                    and event-driven validation, each built around a real problem.
                </p>
            </motion.header>

            {loadingProjects ? (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-[380px] animate-pulse rounded-2xl border border-line bg-dark-800/50 p-2">
                            <div className="aspect-[16/10] rounded-xl bg-dark-700" />
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    {/* Search + filters */}
                    <div className="sticky top-16 z-20 -mx-5 mb-10 border-y border-line bg-dark-900/85 px-5 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                            <label className="relative lg:w-72 lg:shrink-0">
                                <span className="sr-only">Search projects</span>
                                <FaSearch size={12} className="absolute left-0 top-1/2 -translate-y-1/2 text-paper-dim" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search — e.g. playwright, java, kafka"
                                    className="w-full border-0 bg-transparent py-1.5 pl-6 pr-2 text-sm text-paper placeholder:text-paper-dim focus:outline-none focus:ring-0"
                                />
                            </label>
                            <div className="-mb-1 flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
                                {allTags.map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => setSelectedTag(tag)}
                                        className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                                            selectedTag === tag
                                                ? 'border-primary-400 bg-primary-400 text-dark-950'
                                                : 'border-line text-paper-muted hover:border-white/25 hover:text-paper'
                                        }`}
                                    >
                                        {formatTagLabel(tag)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="popLayout">
                        {filteredProjects.length > 0 ? (
                            <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {filteredProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id || project.slug}
                                        layout
                                        initial={{ opacity: 0, scale: 0.97 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.97 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <ProjectCard {...project} index={index} />
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="rounded-2xl border border-dashed border-line py-20 text-center"
                            >
                                <p className="font-mono text-sm text-paper-muted">0 results · no projects match these filters</p>
                                <button
                                    onClick={() => { setSearchQuery(''); setSelectedTag('all'); }}
                                    className="btn-outline mt-6"
                                >
                                    Clear filters
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </div>
    );
}

export default Projects;
