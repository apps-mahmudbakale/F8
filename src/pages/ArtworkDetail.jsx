import { useParams, Link } from 'react-router-dom';
import { artworks } from '../data/artworks.js';
import Reveal from '../components/ui/Reveal.jsx';
import Nav from '../components/navigation/Nav.jsx';
import Footer from '../components/footer/Footer.jsx';
import { MessageCircle } from 'lucide-react';

export default function ArtworkDetail() {
  const { id } = useParams();
  const index = artworks.findIndex((a) => a.id === id);
  const artwork = artworks[index];

  if (!artwork) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-6">
        <Nav />
        <h1 className="font-display text-4xl">Artwork not found</h1>
        <Link to="/media-arts" className="text-ember-400 underline">
          Back to the collection
        </Link>
      </div>
    );
  }

  const prev = artworks[(index - 1 + artworks.length) % artworks.length];
  const next = artworks[(index + 1) % artworks.length];
  const waMessage = encodeURIComponent(
    `Hi! I'm interested in "${artwork.title}". Is this piece still available?`
  );

  return (
    <div className="min-h-svh">
      <Nav />
      <main className="mx-auto max-w-7xl px-5 pt-28 pb-20 sm:px-8">
        <Reveal>
          <Link
            to="/media-arts#collection"
            className="text-[11px] font-semibold tracking-[0.3em] text-cream-400 uppercase transition-colors hover:text-ember-400"
          >
            ← Back to collection
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-cream-50/10 bg-plum-900">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full object-cover"
              />
              <span className="absolute top-4 right-4 rounded-full bg-plum-950/85 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-cream-50 uppercase backdrop-blur">
                {artwork.editions}
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="text-[11px] font-semibold tracking-[0.35em] text-ember-400 uppercase">
                {artwork.technique} — {artwork.category}
              </p>
              <h1 className="font-display mt-3 text-4xl leading-tight font-light tracking-tight text-cream-50 sm:text-5xl">
                {artwork.title}
              </h1>
              <p className="mt-3 text-xs tracking-[0.15em] text-cream-400 uppercase">
                {[artwork.year, artwork.location].filter(Boolean).join(' · ')}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-6 text-base leading-relaxed text-cream-200/85">
                {artwork.description}
              </p>
            </Reveal>

            {/* Sizes & pricing */}
            {artwork.sizes?.length > 0 && (
              <Reveal delay={0.25}>
                <div className="mt-8 rounded-xl border border-cream-50/10 bg-plum-900/60 p-5">
                  <p className="mb-4 text-[10px] font-bold tracking-[0.3em] text-cream-400 uppercase">
                    Sizes &amp; pricing
                  </p>
                  <ul className="space-y-3">
                    {artwork.sizes.map((s) => (
                      <li key={s.size} className="flex items-center justify-between text-sm">
                        <span className="text-cream-200">{s.size}</span>
                        <span className="font-semibold text-ember-300">{s.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {/* Story */}
            {artwork.story && (
              <Reveal delay={0.3}>
                <details className="group mt-6">
                  <summary className="cursor-pointer text-[12px] font-bold tracking-[0.25em] text-cream-200 uppercase transition-colors hover:text-ember-300">
                    The story behind the work <span className="text-cream-400 group-open:hidden">+</span>
                    <span className="hidden text-cream-400 group-open:inline">−</span>
                  </summary>
                  <div className="mt-4 max-h-72 space-y-4 overflow-y-auto pr-2 text-sm leading-relaxed text-cream-200/80">
                    {artwork.story.split('\n').filter(Boolean).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </details>
              </Reveal>
            )}

            {/* What's included */}
            {artwork.features?.length > 0 && (
              <Reveal delay={0.35}>
                <div className="mt-8">
                  <p className="mb-3 text-[10px] font-bold tracking-[0.3em] text-cream-400 uppercase">
                    Every piece includes
                  </p>
                  <ul className="space-y-2">
                    {artwork.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-cream-200/80">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.4}>
              <a
                href={`https://wa.me/?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 text-[13px] font-bold tracking-[0.15em] text-plum-950 uppercase transition-colors hover:bg-ember-400"
              >
                <MessageCircle size={16} /> Enquire via WhatsApp
              </a>
              <p className="mt-3 text-xs text-cream-400">
                Or email <a href="mailto:hello@f8media.events" className="underline decoration-cream-50/30 underline-offset-4 hover:text-ember-300">hello@f8media.events</a>
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-4 border-t border-cream-50/10 pt-10">
          <Link to={`/artwork/${prev.id}`} className="group">
            <p className="text-[10px] tracking-[0.3em] text-cream-400 uppercase">← Previous</p>
            <p className="font-display mt-2 text-xl font-light text-cream-50 transition-colors group-hover:text-ember-300">
              {prev.title}
            </p>
          </Link>
          <Link to={`/artwork/${next.id}`} className="group text-right">
            <p className="text-[10px] tracking-[0.3em] text-cream-400 uppercase">Next →</p>
            <p className="font-display mt-2 text-xl font-light text-cream-50 transition-colors group-hover:text-ember-300">
              {next.title}
            </p>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
