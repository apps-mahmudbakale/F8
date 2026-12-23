import { Link } from 'react-router-dom';
import { divisions } from '../../data/content.js';
import { artworkDataURL } from '../three/textures.js';
import Reveal from '../ui/Reveal.jsx';

/**
 * Two major divisions — visually distinct cards that feel related but not
 * duplicated: Imagery is photographic/editorial, Media Arts is gallery/dark.
 */
export default function Divisions() {
  return (
    <section className="bg-cream-50 pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ember-600">Creative divisions</p>
              <h2 className="font-display text-4xl font-light tracking-tight text-plum-950 sm:text-6xl">
                Two houses,
                <br />
                <em className="text-plum-700 italic">one signature</em>.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-plum-900/70">
              Each division keeps its own identity — its own audience, its own
              output — while sharing the same standard of craft.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {divisions.map((division, i) => (
            <Reveal key={division.id} id={division.id} delay={i * 0.12}>
              <Link
                to={division.href}
                className={`group relative flex h-full min-h-[480px] flex-col justify-end overflow-hidden rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-1.5 sm:p-10 ${
                  division.id === 'media-arts' ? 'bg-plum-950 text-cream-50' : 'bg-plum-900 text-cream-50'
                }`}
              >
                {/* Imagery card — light editorial image band */}
                {division.id === 'imagery' && (
                  <img
                    src={artworkDataURL(division.seed)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
                {division.id === 'media-arts' && (
                  <>
                    <img
                      src="/art/the-watchful-shore.jpg"
                      alt=""
                      loading="lazy"
                      className="absolute top-0 right-0 h-2/3 w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-[1.04] group-hover:opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-plum-950/40 to-transparent" />
                  </>
                )}
                {division.id === 'imagery' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-plum-950/95 via-plum-950/30 to-plum-950/20" />
                )}

                <div className="relative">
                  <p className="text-[11px] font-semibold tracking-[0.3em] text-ember-400 uppercase">
                    {division.tagline}
                  </p>
                  <h3 className="font-display mt-3 text-4xl font-light tracking-tight sm:text-5xl">
                    {division.name}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-cream-200/85">
                    {division.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {division.services.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-cream-50/20 px-3 py-1 text-[10px] font-medium tracking-[0.12em] text-cream-200/80 uppercase"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.2em] text-ember-400 uppercase transition-all group-hover:gap-4">
                    Explore {division.name} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
