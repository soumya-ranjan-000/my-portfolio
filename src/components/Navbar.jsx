import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { FaShieldAlt, FaSignOutAlt } from 'react-icons/fa';
import { useGitHubAuth } from '../hooks/useGitHubAuth';

const navLinks = [
    { name: 'Work', path: '/projects' },
    { name: 'Writing', path: '/articles' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
];

function isActive(pathname, path) {
    return pathname === path || pathname.startsWith(`${path}/`);
}

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { isAuthorized, logout } = useGitHubAuth();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 8);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || isOpen
                    ? 'border-b border-line bg-dark-900/80 backdrop-blur-xl'
                    : 'border-b border-transparent bg-transparent'
            }`}
        >
            <nav className="shell flex h-16 items-center justify-between">
                {/* Brand */}
                <Link to="/" className="group flex items-center gap-3 select-none" aria-label="Home">
                    <span className="relative h-8 w-8 overflow-hidden rounded-full border border-line">
                        <img
                            src="/logo.png"
                            alt=""
                            className="h-full w-full object-cover grayscale transition duration-300 group-hover:grayscale-0"
                        />
                    </span>
                    <span className="font-mono text-[13px] tracking-tight text-paper">
                        soumya<span className="text-paper-dim">.ranjan</span>
                    </span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    <ul className="flex items-center gap-1">
                        {navLinks.map((link) => {
                            const active = isActive(location.pathname, link.path);
                            return (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                                            active ? 'text-paper' : 'text-paper-muted hover:text-paper'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="nav-pill"
                                                className="absolute inset-0 -z-10 rounded-full bg-white/[0.06] ring-1 ring-inset ring-line"
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {isAuthorized ? (
                        <div className="flex items-center gap-2 border-l border-line pl-6">
                            <Link
                                to="/admin"
                                className="flex items-center gap-1.5 rounded-full border border-primary-400/30 bg-primary-400/10 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider text-primary-300 transition hover:border-primary-400/60"
                            >
                                <FaShieldAlt size={10} /> CMS
                            </Link>
                            <button
                                onClick={logout}
                                className="rounded-full border border-line p-2 text-paper-muted transition hover:border-red-500/40 hover:text-red-400"
                                title="Log out of CMS session"
                                aria-label="Log out of CMS session"
                            >
                                <FaSignOutAlt size={10} />
                            </button>
                        </div>
                    ) : (
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 rounded-full border border-line py-1.5 pl-3 pr-3.5 text-sm text-paper transition hover:border-paper/40"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
                            </span>
                            Résumé
                        </a>
                    )}
                </div>

                {/* Mobile toggle */}
                <div className="flex items-center gap-2 md:hidden">
                    {isAuthorized && (
                        <Link
                            to="/admin"
                            className="rounded-full border border-primary-400/30 bg-primary-400/10 p-2 text-primary-300"
                            title="Admin dashboard"
                        >
                            <FaShieldAlt size={12} />
                        </Link>
                    )}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="-mr-2 p-2 text-paper"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                    >
                        {isOpen ? <HiX size={24} /> : <HiMenuAlt4 size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden border-t border-line md:hidden"
                    >
                        <ul className="shell flex flex-col py-4">
                            {[{ name: 'Home', path: '/' }, ...navLinks].map((link, i) => {
                                const active = link.path === '/' ? location.pathname === '/' : isActive(location.pathname, link.path);
                                return (
                                    <li key={link.name}>
                                        <Link
                                            to={link.path}
                                            className={`flex items-baseline gap-4 py-3 ${active ? 'text-paper' : 'text-paper-muted'}`}
                                        >
                                            <span className="font-mono text-[11px] text-paper-dim">0{i}</span>
                                            <span className="font-display text-3xl">{link.name}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                            <li className="mt-3 flex gap-2 border-t border-line pt-4">
                                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline flex-1">
                                    Résumé
                                </a>
                                {isAuthorized && (
                                    <button onClick={logout} className="btn-outline flex-1 text-red-400">
                                        Log out
                                    </button>
                                )}
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

export default Navbar;
