import { Suspense, lazy } from 'react';
import Scene from '../three/Scene.jsx';
import Reveal from '../ui/Reveal.jsx';
import { brand } from '../../data/content.js';

const ContactForms = lazy(() => import('../three/scenes/ContactForms.jsx'));

function StaticForms() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-52 w-72 rounded-2xl border border-ember-500/30 bg-plum-800/50" />
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-plum-900">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <Reveal>
            <p className="eyebrow text-iris-300">Contact</p>
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-tight text-cream-50 sm:text-6xl">
              Let's create something
              <em className="text-ember-400 italic"> worth remembering</em>.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream-200/80 sm:text-base">
              Whether it's a wedding weekend, a portrait session, a gallery
              print or a full event production — tell us about it. We reply
              within two business days.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-4 text-sm">
              <li>
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="group flex items-center gap-3 text-cream-200 transition-colors hover:text-ember-300"
                >
                  <span className="h-px w-8 bg-cream-50/30 transition-all group-hover:w-12 group-hover:bg-ember-400" />
                  {brand.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-3 text-cream-400">
                <span className="h-px w-8 bg-cream-50/30" />
                Available wherever the story happens
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.25}>
            <a
              href={`mailto:${brand.contactEmail}?subject=Project%20enquiry`}
              className="mt-10 inline-block rounded-full bg-ember-500 px-8 py-3.5 text-[13px] font-bold tracking-[0.15em] text-plum-950 uppercase transition-all hover:bg-ember-400 hover:shadow-[0_0_40px_rgba(255,122,61,0.35)]"
            >
              Start the conversation
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative h-[380px] sm:h-[480px] lg:h-[540px]">
          <Scene
            className="absolute inset-0"
            camera={{ position: [0, 0.6, 8.5], fov: 42 }}
            fallback={<StaticForms />}
          >
            <Suspense fallback={null}>
              <ContactForms />
            </Suspense>
          </Scene>
        </Reveal>
      </div>
    </section>
  );
}
