import { useRef } from 'react';
import {
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule } from './Ornaments';
import { Petals } from './Petals';
import { Monogram } from './Monogram';

const c = wedding.copy.hero;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.12 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-2%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.25]);

  return (
    <section
      ref={ref}
      data-testid="hero"
      className="relative flex min-h-[100svh] overflow-hidden bg-maroon-dark"
    >
      <m.div
        className="absolute inset-x-0 -top-[4%] h-[108%] will-change-transform"
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={wedding.images.sunsetMandap}
          alt={c.alt}
          data-testid="hero-arch"
          width="508"
          height="508"
          fetchPriority="high"
          decoding="async"
          className="ken-burns h-full w-full object-cover object-[58%_54%] sm:object-center"
        />
      </m.div>

      <div className="pointer-events-none absolute inset-0 hero-cinematic" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-grain" aria-hidden="true" />

      {/* Fine gold frame, like the invitation card. */}
      <m.div
        className="pointer-events-none absolute inset-3 z-10 border border-gold/45 sm:inset-5 lg:inset-7"
        style={reduced ? undefined : { opacity: frameOpacity }}
        aria-hidden="true"
      >
        <span className="absolute -left-px -top-px h-8 w-8 border-l border-t border-gold-light/80 sm:h-12 sm:w-12" />
        <span className="absolute -right-px -top-px h-8 w-8 border-r border-t border-gold-light/80 sm:h-12 sm:w-12" />
        <span className="absolute -bottom-px -left-px h-8 w-8 border-b border-l border-gold-light/80 sm:h-12 sm:w-12" />
        <span className="absolute -bottom-px -right-px h-8 w-8 border-b border-r border-gold-light/80 sm:h-12 sm:w-12" />
      </m.div>

      <Petals count={6} active={inView} className="z-[2]" />

      <m.div
        className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-content flex-col justify-end px-7 pb-24 pr-16 pt-28 sm:px-10 sm:pr-16 lg:justify-center lg:px-14 lg:pb-24 lg:pt-24"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-[660px] text-center lg:text-left">
          <m.div
            className="mb-5 flex items-center justify-center gap-4 lg:justify-start"
            initial={reduced ? undefined : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-light/55 bg-maroon-dark/35 text-gold-light shadow-[0_0_0_4px_rgba(246,231,200,.08)] backdrop-blur-sm sm:h-14 sm:w-14">
              <Monogram className="h-8 w-9 sm:h-9 sm:w-10" />
            </span>
            <span className="h-px w-10 bg-gold/65 sm:w-14" aria-hidden="true" />
            <p className="caps text-[10px] font-semibold tracking-[0.26em] text-cream/90 sm:text-[11px]">
              {c.kicker}
            </p>
          </m.div>

          <m.p
            className="caps text-[11px] font-semibold leading-relaxed tracking-[0.22em] text-gold-light sm:text-[12px]"
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          >
            {c.eyebrow}
          </m.p>

          <h1 className="name-script mt-3 text-balance text-[clamp(66px,18vw,120px)] leading-[0.8] text-cream drop-shadow-[0_4px_30px_rgba(26,4,12,.55)] sm:mt-4 lg:text-[clamp(96px,8.6vw,142px)]">
            {c.nameLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-2">
                <m.span
                  className="block"
                  initial={reduced ? undefined : { y: '115%' }}
                  animate={reduced ? undefined : { y: '0%' }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.38 + index * 0.13 }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>

          <m.div
            className="mt-5 flex flex-col items-center gap-3 lg:items-start"
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.78 }}
          >
            <GoldRule className="w-28 lg:w-36" />
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:justify-start">
              <p className="caps text-[12px] font-semibold leading-relaxed text-cream sm:text-[13px]">
                {c.date}
              </p>
              <span className="h-1 w-1 rotate-45 border border-gold-light/80" aria-hidden="true" />
              <p className="caps text-[11px] font-semibold leading-relaxed text-cream/85 sm:text-[12px]">
                {c.venue}
              </p>
            </div>
          </m.div>

          <m.a
            href="#invitation"
            className="group mt-8 inline-flex min-h-[46px] items-center gap-3 rounded-full border border-gold-light/55 bg-maroon-dark/30 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cream backdrop-blur-sm transition-colors duration-300 hover:border-gold-light hover:bg-maroon/55 sm:px-6 sm:text-[11px]"
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.92 }}
          >
            <span>{c.scroll}</span>
            <span className="relative block h-5 w-px overflow-hidden bg-gold-light/30" aria-hidden="true">
              <span className="scroll-cue absolute inset-x-0 top-0 block h-5 bg-gold-light" />
            </span>
          </m.a>
        </div>
      </m.div>

      {/* Vertical date rail, desktop only. */}
      <div className="pointer-events-none absolute bottom-28 right-24 z-10 hidden flex-col items-center gap-4 text-cream/80 lg:flex">
        <span className="h-16 w-px bg-gradient-to-b from-transparent to-gold/70" aria-hidden="true" />
        <span className="caps [writing-mode:vertical-rl] text-[10px] font-semibold tracking-[0.32em]">
          {wedding.date.display}
        </span>
        <span className="h-16 w-px bg-gradient-to-t from-transparent to-gold/70" aria-hidden="true" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-28 bg-gradient-to-t from-maroon-dark to-transparent" aria-hidden="true" />
    </section>
  );
}
