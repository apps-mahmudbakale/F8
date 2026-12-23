import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import Scene from '../components/three/Scene.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Nav from '../components/navigation/Nav.jsx';
import Footer from '../components/footer/Footer.jsx';
import { divisions } from '../data/content.js';
import { artworks, artworkCategories } from '../data/artworks.js';

const GalleryScene = lazy(() => import('../components/three/scenes/GalleryScene.jsx'));

const mediaArts = divisions.find((d) => d.id === 'media-arts');

function StaticFrames() {
  return (
    <div className="flex h-full items-center justify-center gap-4 px-8">
      {artworks.slice(0, 3).map((a) => (
        <img key={a.id} src={a.image} alt={a.title} className="h-56 w-44 rounded-lg object-cover" />
      ))}
    </div>
  );
}

function fromPrice(artwork) {
  return artwork.sizes?.[0]?.price ?? artwork.price ?? null;
}

export default function MediaArtsPage() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? artworks : artworks.filter((a) => a.category === filter);

  return (
    <div className="min-h-svh">
      <Nav />
      <main>
        {/* Division intro */}
        <section className="bg-plum-950 pt-16">
          <div className="mx-auto max-w-7xl px-5 pt-14 pb-12 sm:px-8 lg:pt-20">
            <Reveal>
              <Link
                to="/"
                className="text-[11px] font-semibold tracking-[0.3em] text-cream-400 uppercase transition-colors hover:text-ember-300"
              >
                ← F8 Media &amp; Events
              </Link>
              <p className="eyebrow mt-8 text-ember-400">{mediaArts.tagline}</p>
              <h1 className="font-display max-w-3xl text-5xl leading-[1.02] font-light tracking-tight text-cream-50 sm:text-6xl lg:text-7xl">
                F8 <em className="text-iris-300 italic">Media Arts</em>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/85">
                {mediaArts.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {mediaArts.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-cream-50/20 px-4 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-cream-200/80 uppercase"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3D gallery */}
        <section className="relative">
          <div className="relative h-[80vh] min-h-[520px] w-full overflow-hidden">
            <Scene
              className="absolute inset-0"
              camera={{ position: [0, 0.4, 9.5], fov: 42 }}
              fallback={<StaticFrames />}
            >
              <Suspense fallback={null}>
                <GalleryScene />
              </Suspense>
            </Scene>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-plum-950/60 via-transparent to-plum-950" aria-hidden="true" />
            <div className="pointer-events-none absolute top-8 left-5 z-10 sm:left-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.35em] text-ember-400 uppercase">
                  The Gallery
                </p>
                <p className="mt-2 max-w-xs text-sm text-cream-200/80">
                  Browse the current exhibition — click a frame to view the work.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Collection index */}
          <div id="collection" className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-24 sm:px-8">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="eyebrow text-ember-400">The Collection</p>
                  <h2 className="font-display text-3xl font-light tracking-tight text-cream-50 sm:text-4xl">
                    {visible.length} {visible.length === 1 ? 'work' : 'works'}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {artworkCategories.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setFilter(c.id)}
                      className={`rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.15em] uppercase transition-colors ${
                        filter === c.id
                          ? 'bg-ember-500 text-plum-950'
                          : 'border border-cream-50/20 text-cream-200/80 hover:border-cream-50/50'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {visible.map((artwork) => (
                <Link key={artwork.id} to={`/artwork/${artwork.id}`} className="group">
                  <div className="relative overflow-hidden rounded-lg border border-cream-50/10 bg-plum-900">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-plum-950/85 px-3 py-1 text-[9px] font-bold tracking-[0.18em] text-cream-50 uppercase backdrop-blur">
                      {artwork.editions}
                    </span>
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base leading-snug font-light text-cream-50 transition-colors group-hover:text-ember-300">
                        {artwork.title}
                      </h3>
                      <p className="mt-1 text-[10px] tracking-[0.18em] text-cream-400 uppercase">
                        {artwork.technique}
                      </p>
                    </div>
                    {fromPrice(artwork) && (
                      <span className="shrink-0 text-[11px] font-semibold text-ember-300">
                        {fromPrice(artwork)}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-10 max-w-2xl text-xs leading-relaxed text-cream-400">
                Prints are produced on archival substrates in limited editions,
                hand-signed and numbered with a certificate of authenticity.
                Prices shown are for the 18×24″ size; larger sizes and framing
                options on the artwork page. Order via WhatsApp enquiry —
                worldwide shipping included.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
