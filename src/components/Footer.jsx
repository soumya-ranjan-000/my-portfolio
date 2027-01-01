import { Link } from 'react-router-dom';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

export const SOCIALS = [
  { href: 'https://www.linkedin.com/in/soumya-ranjan-ghadei7609', icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://github.com/soumya-ranjan-000', icon: FaGithub, label: 'GitHub' },
  { href: 'mailto:rakiraja7751841655@gmail.com', icon: FaEnvelope, label: 'Email' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto border-t border-line">
      <div className="shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="display text-3xl">Soumya Ranjan</p>
          <p className="mt-2 max-w-xs text-sm text-paper-muted">
            Senior Automation QA Lead. Making software, and AI agents, boringly reliable.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Index</p>
          <ul className="space-y-2 text-sm">
            {[['Work', '/projects'], ['Writing', '/articles'], ['About', '/about'], ['Contact', '/contact']].map(([name, to]) => (
              <li key={to}>
                <Link to={to} className="link-underline text-paper-muted hover:text-paper">{name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-paper-muted transition-colors hover:text-paper"
                >
                  <Icon size={13} /> {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell flex flex-col gap-2 border-t border-line py-6 font-mono text-[11px] text-paper-dim sm:flex-row sm:justify-between">
        <span>© {year} Soumya Ranjan</span>
        <span>
          <span className="text-primary-400">●</span> all checks passing
        </span>
      </div>
    </footer>
  );
}

export default Footer;
