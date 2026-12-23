import { Suspense, lazy, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Scene from '../three/Scene.jsx';
import Reveal from '../ui/Reveal.jsx';
import { heroSlides } from '../../data/content.js';
import { artworkDataURL } from '../three/textures.js';

const HeroSculpture = lazy(() => import('../three/scenes/HeroSculpture.jsx'));

const SLIDE_MS = 5200;

function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  const slide = heroSlides[index];

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.img
          key={slide.id}
          src={artworkDataURL(slide.seed)}
          alt=""
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* Cinematic grade */}
      <div className="absolute inset-0 bg-gradient-to-r from-plum-950 via-plum-950/55 to-plum-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-plum-950 via-transparent to-plum-950/60" />
      <div className="absolute inset-0 bg-plum-950/20 mix-blend-multiply" />

      {/* Slide caption */}
      <div className="absolute right-6 bottom-24 hidden text-right sm:right-10 lg:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] font-semibold tracking-[0.35em] text-ember-300 uppercase">
              {slide.category}
            </p>
            <p className="font-display mt-1 text-lg text-cream-50/90 italic">{slide.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function StaticFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(60% 50% at 70% 40%, rgba(139,111,216,0.25), transparent 70%), radial-gradient(45% 40% at 80% 65%, rgba(255,122,61,0.2), transparent 70%), radial-gradient(40% 40% at 55% 20%, rgba(59,29,94,0.6), transparent 70%)',
      }}
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <Slideshow />

      {/* Glass sculpture — complements the photography without obscuring it */}
      <Scene
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] md:block"
        camera={{ position: [0, 0.4, 7.5], fov: 42 }}
        fallback={<StaticFallback />}
      >
        <Suspense fallback={null}>
          <HeroSculpture transparent />
        </Suspense>
      </Scene>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-24 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-ember-400">
            <span className="inline-block h-px w-10 bg-ember-500" />
            F8 Media &amp; Events
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display max-w-4xl text-[11vw] leading-[0.98] font-light tracking-tight text-cream-50 sm:text-7xl lg:text-[84px]">
            Stories Worth{' '}
            <em className="font-normal text-iris-300 italic">Seeing</em>.
            <br />
            Moments Worth{' '}
            <em className="font-normal text-ember-400 italic">Keeping</em>.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-cream-200/85 sm:text-lg">
            F8 Media &amp; Events brings photography, visual art, and creative
            experiences together through thoughtful storytelling and
            exceptional imagery.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="rounded-full bg-ember-500 px-8 py-3.5 text-[13px] font-bold tracking-[0.15em] text-plum-950 uppercase transition-all hover:bg-ember-400 hover:shadow-[0_0_40px_rgba(255,122,61,0.35)]"
            >
              Explore Our Work
            </a>
            <a
              href="#about"
              className="rounded-full border border-cream-50/25 px-8 py-3.5 text-[13px] font-semibold tracking-[0.15em] text-cream-50 uppercase transition-colors hover:border-cream-50/60 hover:bg-cream-50/5"
            >
              Discover F8
            </a>
          </div>
        </Reveal>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown size={20} className="text-cream-200/70" />
      </motion.div>
    </section>
  );
}
