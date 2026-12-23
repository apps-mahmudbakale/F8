import { portfolioItems } from '../../data/content.js';
import { artworkDataURL } from '../three/textures.js';
import Reveal from '../ui/Reveal.jsx';

/**
 * Selected Work — asymmetric editorial grid. Placeholder imagery stands in
 * for real F8 photography until assets are delivered (see content.js note).
 */
export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-ember-600">Selected work</p>
              <h2 className="font-display text-4xl font-light tracking-tight text-plum-950 sm:text-6xl">
                Frames worth
                <br />
                <em className="text-plum-700 italic">stopping for</em>.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-plum-900/70">
              A cross-section of recent work across weddings, portraits,
              fashion, product, corporate, events and fine art.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {portfolioItems.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.06} className={item.span}>
              <figure className="group relative overflow-hidden rounded-xl bg-plum-800">
                <img
                  src={artworkDataURL(item.seed)}
                  alt={`${item.category} — F8 portfolio`}
                  loading="lazy"
                  className={`${item.ratio} w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute right-4 bottom-4 left-4 flex items-center justify-between opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-cream-50 uppercase">
                    {item.category}
                  </span>
                  <span className="text-ember-400 transition-transform duration-500 group-hover:translate-x-1">→</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-plum-950/20 px-7 py-3 text-[12px] font-bold tracking-[0.18em] text-plum-950 uppercase transition-colors hover:border-ember-600 hover:text-ember-600"
            >
              Request full portfolio <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
