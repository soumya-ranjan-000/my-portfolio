import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';
import HeroSection from '../components/HeroSection';
import AwardBadges from '../components/AwardBadges';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import { useCMS } from '../hooks/useCMS';
import { aboutMeData } from '../data/aboutMe';

const FEATURED_SLUGS = [
  'test-data-management-system',
  'automation-framework-playwright',
  'self-healing-robot-framework-gemini',
  'how-i-analyzed-scalability-and-end-to-end-latency-for-aws-hosted-batch-servers-using-k6',
];

function ProjectSkeleton() {
  return (
    <div className="h-[380px] animate-pulse rounded-2xl border border-line bg-dark-800/50 p-2">
      <div className="aspect-[16/10] rounded-xl bg-dark-700" />
    </div>
  );
}

function Home() {
  const { projects, loadingProjects } = useCMS();
  // Pinned projects lead in this order; the sort is stable, so the rest keep theirs.
  const rank = (p) => {
    const i = FEATURED_SLUGS.indexOf(p.slug);
    return i === -1 ? FEATURED_SLUGS.length : i;
  };
  const featured = [...projects].sort((a, b) => rank(a) - rank(b)).slice(0, 4);

  return (
    <div className="w-full">
      <HeroSection />

      {/* 01 — Selected work */}
      <section className="shell py-24 md:py-32">
        <SectionHeader
          index="01"
          label="Selected work"
          title={<>Frameworks, tooling <em className="italic text-paper-muted">&amp;</em> experiments</>}
          action={
            <Link to="/projects" className="btn-outline group">
              All projects
              <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        >
          From test data that heals itself and Gemini-powered locators to BDD frameworks and
          k6 load tests on AWS, these are things I've built in the open.
        </SectionHeader>

        <div className="grid gap-5 md:grid-cols-2">
          {loadingProjects
            ? Array.from({ length: 4 }).map((_, i) => <ProjectSkeleton key={i} />)
            : featured.map((project, index) => (
                <ProjectCard key={project.id || project.slug} {...project} index={index} />
              ))}
        </div>
      </section>

      {/* 02 — Experience */}
      <section className="shell pb-24 md:pb-32">
        <SectionHeader
          index="02"
          label="Experience"
          title="Where I've been shipping"
          action={
            <Link to="/about" className="btn-outline group">
              Full background
              <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <ol className="border-t border-line">
          {aboutMeData.workHistory.map((job, i) => (
            <motion.li
              key={`${job.company}-${job.role}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="grid gap-2 border-b border-line py-7 md:grid-cols-[180px_1fr_auto] md:gap-10"
            >
              <span className="font-mono text-xs text-paper-dim md:pt-1.5">{job.duration}</span>
              <div>
                <h3 className="text-xl font-medium text-paper">{job.role}</h3>
                {job.description && <p className="mt-1.5 max-w-2xl text-paper-muted">{job.description}</p>}
                {job.engagements && (
                  <ol className="mt-4 space-y-4 border-l border-line pl-5">
                    {job.engagements.map((eng) => (
                      <li key={eng.client}>
                        <h4 className="text-paper">
                          {eng.client} <span className="text-sm text-paper-dim">· {eng.role}</span>
                        </h4>
                        <p className="mt-1 max-w-2xl text-paper-muted">{eng.description}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
              <span className="text-sm text-paper md:pt-1">{job.company}</span>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* 03 — Recognition */}
      <section className="shell pb-24 md:pb-32">
        <SectionHeader index="03" label="Recognition" title="Awards along the way" />
        <AwardBadges />
      </section>

      {/* CTA */}
      <section className="shell pb-24 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-line bg-dark-800/60 px-6 py-16 text-center md:px-16 md:py-24"
        >
          <div className="pointer-events-none absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <p className="eyebrow relative mb-6">Next step</p>
          <h2 className="display relative mx-auto max-w-3xl text-5xl md:text-7xl">
            Need a test strategy that <em className="italic text-primary-400">actually holds?</em>
          </h2>
          <div className="relative mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-primary">Start a conversation</Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">View résumé</a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
