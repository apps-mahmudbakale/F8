import { about, divisions } from '../../data/content.js';
import Reveal, { Parallax } from '../ui/Reveal.jsx';

export default function About() {
  return (
    <section id="about" className="bg-cream-50 text-plum-950">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-36">
        <div>
          <Reveal>
            <p className="eyebrow text-ember-600">{about.eyebrow}</p>
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-6xl">
              {about.heading}
              <br />
              <em className="text-plum-700 italic">{about.headingEm}</em>
            </h2>
          </Reveal>
          {about.body.map((para, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-plum-900/75">
                {para}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-3">
              {divisions.map((d) => (
                <a
                  key={d.id}
                  href={`#${d.id}`}
                  className="rounded-full border border-plum-950/20 px-5 py-2 text-[11px] font-semibold tracking-[0.18em] text-plum-950 uppercase transition-colors hover:border-ember-600 hover:text-ember-600"
                >
                  {d.name} →
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Photographic composition */}
        <Reveal delay={0.15} className="relative">
          <div className="relative">
            <Parallax speed={0.08}>
              <img
                src="/art/between-the-veins-of-light.jpg"
                alt="F8 Media & Events — artwork still"
                className="aspect-[4/5] w-full rounded-2xl object-cover shadow-2xl"
                loading="lazy"
              />
            </Parallax>
            <Parallax speed={-0.06} className="absolute -bottom-8 -left-6 w-44 sm:-left-12 sm:w-60">
              <img
                src="/art/ikoyi-link-bridge.jpg"
                alt=""
                className="aspect-[3/4] w-full rounded-xl border-4 border-cream-50 object-cover shadow-xl"
                loading="lazy"
              />
            </Parallax>
            <div className="absolute -top-5 -right-4 rounded-full bg-plum-950 px-5 py-2.5 text-[10px] font-bold tracking-[0.25em] text-cream-50 uppercase sm:-right-8">
              Est. creative house
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
