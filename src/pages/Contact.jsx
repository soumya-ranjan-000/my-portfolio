import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import { SOCIALS } from '../components/Footer';

const EMAIL = 'rakiraja7751841655@gmail.com';

const inputClass =
    'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-paper placeholder:text-paper-dim focus:border-primary-400 focus:outline-none focus:ring-0 transition-colors';

function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

    // No backend: compose the message in the visitor's mail client.
    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = `Hello from ${form.name || 'your portfolio'}`;
        const body = `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="shell py-16 md:py-24">
            <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="eyebrow mb-6"><span className="text-primary-400">04</span>&nbsp;&nbsp;Contact</p>
                    <h1 className="display text-6xl md:text-8xl">
                        Let's <em className="italic text-primary-400">talk</em> AI.
                    </h1>
                    <p className="mt-8 max-w-md text-lg leading-relaxed text-paper-muted">
                        Hiring an AI Engineer, turning a RAG or agent prototype into something
                        production-ready, or want to compare notes on LLM evaluation? My inbox is open.
                    </p>

                    <a
                        href={`mailto:${EMAIL}`}
                        className="link-underline mt-10 inline-block break-all font-mono text-sm text-paper md:text-base"
                    >
                        {EMAIL}
                    </a>

                    <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
                        <div>
                            <dt className="eyebrow mb-2">Based in</dt>
                            <dd className="text-paper">Abu Dhabi, UAE</dd>
                        </div>
                        <div>
                            <dt className="eyebrow mb-2">Elsewhere</dt>
                            <dd className="flex gap-4">
                                {SOCIALS.filter((s) => s.label !== 'Email').map(({ href, icon: Icon, label }) => (
                                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-paper-muted transition-colors hover:text-paper" aria-label={label}>
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </dd>
                        </div>
                    </dl>
                </motion.div>

                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.6 }}
                    className="self-end rounded-2xl border border-line bg-dark-800/50 p-6 md:p-8"
                >
                    <p className="eyebrow mb-6">Send a note</p>
                    <div className="space-y-6">
                        <label className="block">
                            <span className="sr-only">Name</span>
                            <input required type="text" value={form.name} onChange={update('name')} className={inputClass} placeholder="Your name" />
                        </label>
                        <label className="block">
                            <span className="sr-only">Email</span>
                            <input type="email" value={form.email} onChange={update('email')} className={inputClass} placeholder="you@company.com" />
                        </label>
                        <label className="block">
                            <span className="sr-only">Message</span>
                            <textarea required rows="5" value={form.message} onChange={update('message')} className={`${inputClass} resize-none`} placeholder="What are you working on?" />
                        </label>
                    </div>
                    <button type="submit" className="btn-primary group mt-8 w-full">
                        Compose email
                        <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <p className="mt-3 text-center font-mono text-[10.5px] text-paper-dim">Opens in your mail app</p>
                </motion.form>
            </div>
        </div>
    );
}

export default Contact;
