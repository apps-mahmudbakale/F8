import { whyF8 } from '../../data/content.js';
import Reveal from '../ui/Reveal.jsx';

export default function WhyF8() {
  return (
    <section className="bg-cream-50">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="eyebrow text-ember-600">{whyF8.eyebrow}</p>
          <h2 className="font-display max-w-3xl text-4xl leading-[1.05] font-light tracking-tight text-plum-950 sm:text-6xl">
            {whyF8.heading}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-plum-950/10 bg-plum-950/10 sm:grid-cols-3">
          {whyF8.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.1} className="bg-cream-50">
              <div className="group flex h-full flex-col p-8 transition-colors duration-500 hover:bg-cream-100 sm:p-10">
                <span className="font-display text-sm text-ember-600 italic">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display mt-8 text-2xl font-light text-plum-950">
                  {point.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-plum-900/70">
                  {point.text}
                </p>
                <span className="mt-auto block pt-8">
                  <span className="block h-px w-10 bg-plum-950/20 transition-all duration-500 group-hover:w-20 group-hover:bg-ember-500" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
