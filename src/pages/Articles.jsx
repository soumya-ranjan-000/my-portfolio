import React, { useState, useEffect, useMemo } from 'react';
import { useCMS, fetchCMSContent } from '../hooks/useCMS';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaArrowLeft, FaSpinner, FaEye, FaTag } from 'react-icons/fa';
import NotebookEmbeds from '../components/NotebookEmbeds';
import MarkdownContent, { createMarkdownComponents } from '../components/reader/MarkdownContent';
import ReaderShell from '../components/reader/ReaderShell';
import { extractMarkdownHeadings as parseMarkdownHeadings } from '../components/reader/markdownUtils';

export default function Articles() {
  const { articles, loadingArticles } = useCMS();
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [articleContent, setArticleContent] = useState('');
  const [loadingContent, setLoadingContent] = useState(false);

  const outlineItems = useMemo(() => {
    return parseMarkdownHeadings(articleContent);
  }, [articleContent]);

  // Fetch article body content when one is selected
  useEffect(() => {
    if (selectedArticle) {
      setLoadingContent(true);
      fetchCMSContent(selectedArticle.slug, 'articles')
        .then(setArticleContent)
        .catch(err => {
          console.error(err);
          setArticleContent('Could not load article body content.');
        })
        .finally(() => setLoadingContent(false));
    } else {
      setArticleContent('');
    }
  }, [selectedArticle]);

  const readerMarkdownComponents = createMarkdownComponents({
    accent: 'secondary',
    imageAlt: 'Article asset',
  });

  const formatDate = (d, month = 'short') =>
    new Date(d).toLocaleDateString(undefined, { month, day: 'numeric', year: 'numeric' });

  return (
    <div className="w-full min-h-[calc(100vh-5.5rem)] px-3 pb-10 md:px-5">
      <AnimatePresence mode="wait">
        {!selectedArticle ? (
          /* ================= LIST VIEW ================= */
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="shell py-16 md:py-24"
          >
            <header className="mb-14">
              <p className="eyebrow mb-6"><span className="text-secondary-400">02</span>&nbsp;&nbsp;Writing</p>
              <h1 className="display text-6xl md:text-8xl">
                Notes from the <em className="italic text-secondary-400">AI workbench</em>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-muted">
                Technical guides on RAG, agentic AI and cloud-native infrastructure, with
                lessons from building and evaluating AI systems.
              </p>
            </header>

            {loadingArticles ? (
              <div className="space-y-px border-t border-line">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-40 animate-pulse border-b border-line bg-dark-800/30" />
                ))}
              </div>
            ) : articles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line px-6 py-20 text-center">
                <p className="display text-4xl">Drafts in progress</p>
                <p className="mx-auto mt-4 max-w-md text-paper-muted">
                  Deep dives on RAG, agentic workflows and LLM evaluation are on the way.
                </p>
              </div>
            ) : (
              <ul className="border-t border-line">
                {articles.map((art, index) => (
                  <motion.li
                    key={art.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="border-b border-line"
                  >
                    <button
                      type="button"
                      onClick={() => { setSelectedArticle(art); window.scrollTo({ top: 0 }); }}
                      className="group grid w-full gap-5 py-8 text-left md:grid-cols-[140px_1fr_220px] md:gap-10"
                    >
                      <div className="font-mono text-xs leading-relaxed text-paper-dim">
                        <div>{formatDate(art.publishDate)}</div>
                        <div className="mt-1">{art.readTime || '3 min read'}</div>
                      </div>
                      <div className="min-w-0">
                        <h2 className="display text-3xl transition-colors group-hover:text-secondary-300 md:text-4xl">
                          {art.title}
                        </h2>
                        <p className="mt-3 line-clamp-2 max-w-2xl text-paper-muted">{art.excerpt}</p>
                        {art.tags?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {art.tags.slice(0, 3).map((tag) => (
                              <span key={tag} className="chip py-0.5">{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      {art.coverImage && (
                        <div className="hidden aspect-[1.91/1] overflow-hidden rounded-xl border border-line bg-[#efeee8] md:block">
                          <img
                            src={art.coverImage}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        ) : (
          /* ================= DETAILED ARTICLE READER ================= */
          <motion.article
            key="detail"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="w-full pt-8"
          >
            <ReaderShell
              outlineItems={outlineItems}
              outlineTitle="Article outline"
              accent="secondary"
              header={
                <header className="border-b border-white/10 px-4 py-5 md:px-8 lg:px-10">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedArticle(null)}
                      className="btn-outline px-3.5 py-2 text-xs"
                >
                  <FaArrowLeft size={12} /> <span>All writing</span>
                </button>
                    <div className="flex items-center gap-4 font-mono text-[11px] text-paper-dim">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt /> {new Date(selectedArticle.publishDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaClock /> {selectedArticle.readTime}
                      </span>
                    </div>
                  </div>

                {/* Banner Header Image */}
                {selectedArticle.coverImage && (
                    <div className="mb-5 max-h-[280px] w-full overflow-hidden rounded-xl border border-line">
                    <img src={selectedArticle.coverImage} alt={selectedArticle.title} className="w-full h-full object-contain bg-white" />
                  </div>
                )}

                {/* Headline info */}
                  <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {selectedArticle.tags && selectedArticle.tags.map(tag => (
                      <span key={tag} className="chip border-secondary-400/25 py-0.5 text-secondary-300">
                        <FaTag size={8} /> {tag}
                      </span>
                    ))}
                  </div>
                    <h1 className="display text-4xl md:text-6xl">
                    {selectedArticle.title}
                  </h1>
                  </div>
                </header>
              }
            >
              {loadingContent ? (
                <div className="flex items-center justify-center py-16 text-slate-400">
                  <FaSpinner className="mr-3 animate-spin" /> Loading article...
                </div>
              ) : (
                <>

                {/* Article Content */}
                  <MarkdownContent content={articleContent} components={readerMarkdownComponents} />

                <NotebookEmbeds item={selectedArticle} accent="secondary" />
                </>
              )}
            </ReaderShell>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
