import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import Scene from '../components/three/Scene.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Nav from '../components/navigation/Nav.jsx';
import Footer from '../components/footer/Footer.jsx';
import { divisions, portfolioItems } from '../data/content.js';
import { artworkDataURL } from '../components/three/textures.js';

const CameraScene = lazy(() => import('../components/three/scenes/CameraScene.jsx'));

const imagery = divisions.find((d) => d.id === 'imagery');
const photographyWork = portfolioItems.filter((p) =>
  ['Portraits', 'Weddings', 'Fashion', 'Products', 'Corporate', 'Lifestyle', 'Events'].includes(p.category)
);

function StaticCamera() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-56 w-72 rounded-3xl border border-cream-50/15 bg-plum-800/60" />
    </div>
  );
}

export default function ImageryPage() {
  return (
    <div className="min-h-svh">
      <Nav />
      <main>
        {/* Division hero — camera as centrepiece */}
        <section className="relative overflow-hidden pt-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:pt-20 lg:pb-24">
            <div>
              <Reveal>
                <Link
                  to="/"
                  className="text-[11px] font-semibold tracking-[0.3em] text-cream-400 uppercase transition-colors hover:text-ember-300"
                >
                  ← F8 Media &amp; Events
                </Link>
                <p className="eyebrow mt-8 text-ember-400">{imagery.tagline}</p>
                <h1 className="font-display text-5xl leading-[1.02] font-light tracking-tight text-cream-50 sm:text-6xl lg:text-7xl">
                  F8 <em className="text-iris-300 italic">Imagery</em>
                </h1>
                <p className="mt-6 max-w-md text-base leading-relaxed text-cream-200/85">
                  {imagery.description}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {imagery.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-cream-50/20 px-4 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-cream-200/80 uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <a
                  href={`mailto:hello@f8media.events?subject=F8%20Imagery%20enquiry`}
                  className="mt-10 inline-block rounded-full bg-ember-500 px-8 py-3.5 text-[13px] font-bold tracking-[0.15em] text-plum-950 uppercase transition-colors hover:bg-ember-400"
                >
                  Book a session
                </a>
                <p className="mt-4 text-xs text-cream-400">
                  Tip: hover the camera — click it to jump to the work.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1} className="relative h-[380px] sm:h-[520px]">
              <Scene
                className="absolute inset-0"
                camera={{ position: [0, 0.4, 8.5], fov: 40 }}
                fallback={<StaticCamera />}
              >
                <Suspense fallback={null}>
                  <CameraScene />
                </Suspense>
              </Scene>
            </Reveal>
          </div>
        </section>

        {/* Photography work */}
        <section id="imagery-work" className="bg-cream-50 text-plum-950">
          <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
            <Reveal>
              <p className="eyebrow text-ember-600">F8 Imagery — selected photography</p>
              <h2 className="font-display text-4xl font-light tracking-tight sm:text-5xl">
                Through the lens.
              </h2>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {photographyWork.map((item, i) => (
                <Reveal key={item.id} delay={(i % 4) * 0.06}>
                  <figure className="group relative overflow-hidden rounded-xl">
                    <img
                      src={artworkDataURL(item.seed)}
                      alt={`${item.category} — F8 Imagery`}
                      loading="lazy"
                      className={`${item.ratio} w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]`}
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-950/85 to-transparent p-4 pt-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="text-[11px] font-semibold tracking-[0.22em] text-cream-50 uppercase">
                        {item.category}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <p className="mt-8 text-xs text-plum-900/60">
                Portfolio imagery shown are placeholders pending delivery of final F8 photography selects.
              </p>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
