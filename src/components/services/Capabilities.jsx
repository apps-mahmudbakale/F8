import { capabilities } from '../../data/content.js';
import Reveal from '../ui/Reveal.jsx';

export default function Capabilities() {
  return (
    <section className="bg-cream-50">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-ember-600">F8 capabilities</p>
              <h2 className="font-display text-4xl leading-[1.05] font-light tracking-tight text-plum-950 sm:text-5xl">
                The full creative
                <br />
                <em className="text-plum-700 italic">toolkit</em>.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-plum-900/70">
                One enquiry can become a photograph, a print edition, an event
                coverage plan and a film — because the disciplines live under
                one roof.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-plum-950/10">
            {capabilities.map((cap, i) => (
              <Reveal key={cap.index} delay={i * 0.05}>
                <div className="group grid grid-cols-[auto_1fr] items-baseline gap-5 border-b border-plum-950/10 py-6 transition-colors hover:bg-plum-950/[0.03] sm:grid-cols-[3rem_1fr_1.2fr] sm:gap-8 sm:px-4">
                  <span className="font-display text-sm text-ember-600 italic">
                    {cap.index}
                  </span>
                  <h3 className="font-display text-2xl font-light text-plum-950 transition-colors group-hover:text-plum-700 sm:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="col-span-2 max-w-md text-sm leading-relaxed text-plum-900/70 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:text-right">
                    {cap.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
