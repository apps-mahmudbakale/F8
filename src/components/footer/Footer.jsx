import { Link } from 'react-router-dom';
import { navLinks, socialLinks, brand } from '../../data/content.js';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-cream-50/10 bg-plum-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-semibold tracking-tight">
              F<span className="text-ember-400">8</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-400">
              {brand.name} — photography, visual art and creative experiences
              under one roof.
            </p>
            <a
              href={`mailto:${brand.contactEmail}`}
              className="mt-6 inline-block text-sm text-cream-200 transition-colors hover:text-ember-300"
            >
              {brand.contactEmail}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="mb-5 text-[10px] font-bold tracking-[0.3em] text-cream-400 uppercase">
              Navigate
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-cream-200/80 transition-colors hover:text-cream-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Divisions">
            <p className="mb-5 text-[10px] font-bold tracking-[0.3em] text-cream-400 uppercase">
              Divisions
            </p>
            <ul className="space-y-3">
              <li>
                <Link to="/imagery" className="text-sm text-cream-200/80 transition-colors hover:text-cream-50">
                  F8 Imagery
                </Link>
              </li>
              <li>
                <Link to="/media-arts" className="text-sm text-cream-200/80 transition-colors hover:text-cream-50">
                  F8 Media Arts
                </Link>
              </li>
              <li>
                <Link to="/#events" className="text-sm text-cream-200/80 transition-colors hover:text-cream-50">
                  Events &amp; Services
                </Link>
              </li>
              <li>
                <Link to="/#portfolio" className="text-sm text-cream-200/80 transition-colors hover:text-cream-50">
                  Selected Work
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[0.3em] text-cream-400 uppercase">
              Elsewhere
            </p>
            <ul className="space-y-3">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm text-cream-200/80 transition-colors hover:text-cream-50"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-cream-50/10 pt-8">
          <p className="text-[11px] tracking-[0.15em] text-cream-400/70 uppercase">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-cream-400 uppercase transition-colors hover:text-ember-300"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
