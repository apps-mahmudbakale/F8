import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene from '../three/Scene.jsx';
import Reveal from '../ui/Reveal.jsx';
import { processSteps } from '../../data/content.js';

const ProcessScene = lazy(() => import('../three/scenes/ProcessScene.jsx'));

gsap.registerPlugin(ScrollTrigger);

function StaticProcess() {
  return (
    <div className="flex h-full items-center justify-center gap-6">
      {processSteps.map((s) => (
        <span key={s.index} className="h-2 w-2 rounded-full bg-plum-700" />
      ))}
    </div>
  );
}

/**
 * Creative Process — four stages presented alongside a scroll-driven 3D
 * sequence. The GSAP scrub activates each stage in turn as the user reads.
 */
export default function Process() {
  const sectionRef = useRef(null);
  const driver = useRef({ p: 0 });
  const progressRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const tween = gsap.to(driver.current, {
      p: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top 70%',
        end: 'bottom 55%',
        scrub: 0.5,
      },
    });

    const bar = progressRef.current;
    const barTween = bar
      ? gsap.fromTo(
          bar,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 70%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          }
        )
      : null;

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      barTween?.scrollTrigger?.kill();
      barTween?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <p className="eyebrow text-ember-600">Our process</p>
          <h2 className="font-display max-w-2xl text-4xl font-light tracking-tight text-plum-950 sm:text-6xl">
            How a story becomes
            <em className="text-plum-700 italic"> a frame</em>.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* 3D sequential storytelling */}
          <Reveal delay={0.1} className="relative h-[340px] sm:h-[440px]">
            <Scene
              className="absolute inset-0"
              camera={{ position: [0, 0.6, 11], fov: 42 }}
              fallback={<StaticProcess />}
            >
              <Suspense fallback={null}>
                <ProcessScene driver={driver} />
              </Suspense>
            </Scene>
          </Reveal>

          {/* Steps with connecting progress line */}
          <div className="relative">
            <div
              ref={progressRef}
              className="absolute top-2 bottom-2 left-[13px] w-px origin-top bg-gradient-to-b from-ember-500 via-ember-400 to-plum-700"
              aria-hidden="true"
            />
            <ol className="space-y-10">
              {processSteps.map((step, i) => (
                <Reveal key={step.index} delay={i * 0.08}>
                  <li className="relative flex gap-6 pl-10">
                    <span className="absolute top-1 left-0 flex h-7 w-7 items-center justify-center rounded-full border border-plum-950/20 bg-cream-100 text-[10px] font-bold text-plum-700">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-light text-plum-950">
                        {step.name}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-plum-900/70">
                        {step.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
