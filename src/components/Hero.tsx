import { useRef } from 'react';
import { m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule, LotusWatermark, MonogramSeal } from './Ornaments';
import { Petals } from './Petals';
import { Diya, HomeTree, MangoToran, MarigoldString } from './WeddingMotifs';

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
  const y = useTransform(scrollYProgress, [0, 1], ['-3%', '5%']);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const garlandY = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const treeY = useTransform(scrollYProgress, [0, 1], [18, -26]);
  const diyaY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  return (
    <section
      ref={ref}
      data-testid="hero"
      className="maroon-pattern relative min-h-[100svh] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-maroon-dark/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 hero-veil" aria-hidden="true" />
      <m.div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
        style={reduced ? undefined : { y: toranY }}
      >
        <MangoToran className="toran-sway h-12 w-full text-gold-light opacity-60 sm:h-16" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -left-2 top-24 z-[2] hidden w-14 text-gold-light opacity-70 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -right-2 top-24 z-[2] hidden w-14 -scale-x-100 text-gold-light opacity-70 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>
      <img
        src={wedding.images.templeSkyline}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden w-full opacity-25 sm:block"
      />
      <LotusWatermark className="absolute -bottom-32 -left-32 hidden w-[520px] opacity-[0.055] lg:block" />
      <m.div
        className="pointer-events-none absolute -bottom-6 -right-10 z-[2] hidden w-52 text-gold-light opacity-30 lg:block"
        style={reduced ? undefined : { y: treeY }}
      >
        <HomeTree className="tree-sway h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute bottom-4 left-4 z-[2] block w-10 text-gold-light opacity-80 sm:bottom-5 sm:left-5 sm:w-12"
        style={reduced ? undefined : { y: diyaY }}
      >
        <Diya className="h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute bottom-4 right-4 z-[2] block w-10 text-gold-light opacity-80 sm:bottom-5 sm:right-5 sm:w-12"
        style={reduced ? undefined : { y: diyaY }}
      >
        <Diya className="h-auto w-full" />
      </m.div>
      <Petals count={6} active={inView} className="z-[1]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-content flex-col px-6 pb-20 pt-[max(44px,env(safe-area-inset-top))] lg:grid lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-14 lg:px-14 lg:py-20">
        <div className="order-2 mt-9 text-center lg:order-1 lg:mt-0 lg:text-left">
          <m.div
            initial={reduced ? undefined : { opacity: 0, scaleX: 0.55 }}
            animate={reduced ? undefined : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
            className="flex justify-center lg:justify-start"
          >
            <GoldRule className="w-24" />
          </m.div>

          <m.p
            className="caps mt-4 text-[12px] font-semibold leading-relaxed text-cream/90"
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          >
            {c.eyebrow}
          </m.p>

          <h1 className="name-script mt-4 text-balance text-[clamp(68px,20vw,132px)] leading-[0.82] text-cream drop-shadow-[0_3px_24px_rgba(26,4,12,.22)] lg:mt-6 lg:text-[clamp(100px,8.6vw,140px)]">
            {c.nameLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-2">
                <m.span
                  className="block"
                  initial={reduced ? undefined : { y: '112%' }}
                  animate={reduced ? undefined : { y: '0%' }}
                  transition={{ duration: 1.05, ease: EASE, delay: 0.35 + index * 0.12 }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>

          <m.div
            className="mt-7 flex items-center justify-center gap-3 lg:justify-start lg:gap-4"
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
          >
            <span className="h-px w-7 bg-gold/80 lg:w-9" aria-hidden="true" />
            <p className="caps whitespace-nowrap text-[13px] font-semibold leading-relaxed text-cream">
              {c.date}
            </p>
            <span className="h-px w-7 bg-gold/80 lg:w-9" aria-hidden="true" />
          </m.div>

          <div
            className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
            aria-hidden="true"
          >
            <span className="scroll-cue block h-9 w-px bg-gradient-to-b from-gold to-transparent" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold/80" />
            <span className="caps text-[11px] font-semibold text-cream/85">{c.scroll}</span>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[322px] sm:max-w-[360px] lg:order-2 lg:max-w-[452px]">
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-8 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_45%,rgba(226,195,122,.2),rgba(231,183,176,.06)_48%,transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <m.div
              style={reduced ? undefined : { y }}
              initial={reduced ? undefined : { clipPath: 'inset(100% 0 0 0)' }}
              animate={reduced ? undefined : { clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
              className="relative z-10"
            >
              <img
                src={wedding.images.heroArch}
                alt={c.alt}
                data-testid="hero-arch"
                width="680"
                height="850"
                fetchPriority="high"
                decoding="async"
                className="ken-burns h-auto w-full"
              />
            </m.div>

            {/* Centred A & R emblem, styled like the closing SEE YOU THERE seal. */}
            <m.div
              className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-center gap-4"
              initial={reduced ? undefined : { opacity: 0, scale: 0.82 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}
            >
              <span className="h-px w-8 bg-gold/60 sm:w-12" aria-hidden="true" />
              <MonogramSeal />
              <span className="h-px w-8 bg-gold/60 sm:w-12" aria-hidden="true" />
            </m.div>
          </div>
        </div>

      </div>
    </section>
  );
}
