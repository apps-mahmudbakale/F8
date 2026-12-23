import { events } from '../../data/content.js';
import Scene from '../three/Scene.jsx';
import Reveal from '../ui/Reveal.jsx';
import { Suspense, lazy } from 'react';
import { artworkDataURL } from '../three/textures.js';

const EventLights = lazy(() => import('../three/scenes/EventLights.jsx'));

function StaticStage() {
  return (
    <div
      className="flex h-full items-end justify-center"
      style={{
        background:
          'radial-gradient(50% 60% at 50% 110%, rgba(255,122,61,0.25), transparent 70%), radial-gradient(40% 50% at 30% 100%, rgba(139,111,216,0.2), transparent 70%)',
      }}
      aria-hidden="true"
    />
  );
}

/**
 * Events & Experiences — cinematic stage-lighting 3D scene with real event
 * photography kept prominent alongside.
 */
export default function Events() {
  return (
    <section id="events" className="relative overflow-hidden bg-plum-950">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-32">
        <div>
          <Reveal>
            <p className="eyebrow text-ember-400">{events.eyebrow}</p>
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-tight text-cream-50 sm:text-6xl">
              {events.heading}
              <br />
              <em className="text-iris-300 italic">{events.headingEm}</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream-200/80 sm:text-base">
              {events.body}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={events.href}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 text-[12px] font-bold tracking-[0.18em] text-plum-950 uppercase transition-colors hover:bg-ember-400"
            >
              {events.cta} <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_0.8fr] lg:block">
          <Reveal delay={0.1} className="relative h-[320px] sm:h-[420px] lg:h-[540px]">
            <Scene
              className="absolute inset-0"
              camera={{ position: [0, 1.6, 9], fov: 45 }}
              fallback={<StaticStage />}
            >
              <Suspense fallback={null}>
                <EventLights />
              </Suspense>
            </Scene>
          </Reveal>
          <Reveal delay={0.2} className="relative hidden h-[300px] lg:block">
            <img
              src={artworkDataURL(43)}
              alt="F8 event coverage"
              loading="lazy"
              className="h-full w-full rounded-2xl border border-cream-50/10 object-cover opacity-90"
            />
            <p className="absolute bottom-4 left-4 text-[10px] font-semibold tracking-[0.25em] text-cream-50/80 uppercase">
              On location — event coverage
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
