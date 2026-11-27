import { useRef, type ReactNode } from 'react';
import {
  m,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule, LotusWatermark } from './Ornaments';
import { GaneshMark, KalashCoconut, MangoToran, MarigoldString } from './WeddingMotifs';

const c = wedding.copy.invitation;
const EASE = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <m.div
      initial={reduced ? undefined : { opacity: 0, y: 20 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function Invitation() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const reveal = useTransform(scrollYProgress, [0.08, 0.62], [0, 1]);
  const clipPath = useTransform(
    scrollYProgress,
    [0.08, 0.62],
    ['inset(0 0 100% 0)', 'inset(0 0 0% 0)'],
  );
  const rollerTop = useMotionTemplate`calc(${reveal} * 100% - 26px)`;
  const rollerOpacity = useTransform(scrollYProgress, [0.04, 0.14], [0, 1]);
  const garlandY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const kalashY = useTransform(scrollYProgress, [0, 1], [8, -8]);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -14]);

  return (
    <section
      ref={ref}
      data-testid="invitation"
      className="maroon-pattern relative flex min-h-[128svh] flex-col justify-center overflow-hidden py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-maroon-dark/15" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-40" aria-hidden="true" />
      <m.div
        className="pointer-events-none absolute inset-x-0 top-0 z-0"
        style={reduced ? undefined : { y: toranY }}
      >
        <MangoToran className="toran-sway h-12 w-full text-gold-light opacity-45 sm:h-16" />
      </m.div>

      <div className="relative z-10 mx-auto w-full max-w-[940px] px-4 sm:px-8">
        <p className="caps mb-10 text-center text-[12px] font-semibold text-cream/85">{c.sectionEyebrow}</p>

        <div className="relative">
          {/* Top roller */}
          <div className="relative z-30 mx-auto flex h-[22px] w-[calc(100%+10px)] items-center">
            <span className="roll-finial absolute -left-2 h-7 w-7 rounded-full" aria-hidden="true" />
            <span className="roll-bar h-[18px] w-full rounded-full" aria-hidden="true" />
            <span className="roll-finial absolute -right-2 h-7 w-7 rounded-full" aria-hidden="true" />
          </div>

          {/* Parchment unrolls with scroll */}
          <m.div
            style={reduced ? undefined : { clipPath }}
            className="parchment paper-grain parchment-top relative z-20 mx-auto -mt-1 w-[calc(100%-12px)] px-6 pb-12 pt-14 sm:px-10 lg:px-16 lg:pb-16 lg:pt-16"
          >
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-14 w-14 opacity-70 sm:h-20 sm:w-20"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-14 w-14 -scale-x-100 opacity-70 sm:h-20 sm:w-20"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-14 w-14 -scale-y-100 opacity-70 sm:h-20 sm:w-20"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-14 w-14 -scale-100 opacity-70 sm:h-20 sm:w-20"
            />

            <LotusWatermark className="absolute bottom-6 left-1/2 w-[360px] max-w-[86%] -translate-x-1/2 opacity-[0.055]" />

            <m.div
              className="pointer-events-none absolute left-1 top-28 z-0 hidden w-12 text-gold/65 lg:block"
              style={reduced ? undefined : { y: garlandY }}
            >
              <MarigoldString className="garland-sway h-auto w-full" />
            </m.div>
            <m.div
              className="pointer-events-none absolute right-1 top-28 z-0 hidden w-12 -scale-x-100 text-gold/65 lg:block"
              style={reduced ? undefined : { y: garlandY }}
            >
              <MarigoldString className="garland-sway h-auto w-full" />
            </m.div>

            <div className="relative z-10 text-center">
              <Reveal>
                <m.div
                  className="mx-auto mb-1 h-11 w-11 text-gold/90 sm:h-14 sm:w-14"
                  style={reduced ? undefined : { y: kalashY }}
                >
                  <GaneshMark className="h-full w-full" />
                </m.div>

                {wedding.copy.showDecorativeLine && (
                  <p className="script text-[34px] leading-none text-maroon/90">
                    {wedding.copy.decorativeLine}
                  </p>
                )}

                <img
                  src={wedding.images.lotusDivider}
                  alt=""
                  aria-hidden="true"
                  className="mx-auto mt-3 w-44 opacity-90 sm:w-52"
                />
              </Reveal>

              <Reveal delay={0.08}>
                <p className="shimmer-text script mt-1 text-[clamp(44px,9vw,62px)] leading-[1.05] text-maroon">
                  {c.welcome}
                </p>
                <p className="caps mt-2 text-[12px] font-semibold tracking-[0.2em] text-charcoal/85">
                  {c.eyebrow}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-8 font-display text-[22px] font-semibold italic leading-snug text-maroon/90 sm:text-[26px]">
                  {c.salutation}
                </p>
                <p className="caps mt-4 text-[12px] font-semibold leading-relaxed text-charcoal/90">
                  {c.blessing}
                </p>

                <p className="mt-4 text-balance font-display text-[32px] font-semibold italic leading-tight text-maroon sm:text-[40px]">
                  {c.hosts}
                </p>

                <p className="mx-auto mt-5 max-w-[430px] text-[16px] font-medium leading-relaxed text-charcoal/95 sm:text-[17px]">
                  {c.request}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8">
                  <p className="name-script text-[68px] leading-[0.9] text-maroon sm:text-[80px]">
                    {c.bride}
                  </p>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-charcoal/95">
                    {c.brideParents}
                  </p>
                </div>

                <div className="my-6 flex items-center justify-center gap-3">
                  <span className="h-px w-7 bg-gold/60" aria-hidden="true" />
                  <p className="caps text-[12px] font-semibold text-charcoal/85">{c.with}</p>
                  <span className="h-px w-7 bg-gold/60" aria-hidden="true" />
                </div>

                <div>
                  <p className="name-script text-[68px] leading-[0.9] text-maroon sm:text-[80px]">
                    {c.groom}
                  </p>
                  <p className="mt-2 text-[15px] font-medium leading-relaxed text-charcoal/95">
                    {c.groomParents}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mx-auto mt-10 grid max-w-[420px] grid-cols-3 gap-2 sm:gap-3">
                  {(['day', 'month', 'year'] as const).map((key, index) => (
                    <m.div
                      key={key}
                      initial={reduced ? undefined : { opacity: 0, y: 10 }}
                      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.55, ease: EASE, delay: 0.08 * index }}
                      className="relative overflow-hidden rounded-[5px] border border-gold/75 bg-maroon px-2 pb-2.5 pt-2 shadow-[inset_0_0_0_3px_rgba(246,231,200,.08),0_10px_20px_-16px_rgba(74,10,32,.8)]"
                    >
                      <span className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-light/60 to-transparent" />
                      <p className="caps text-[10px] font-semibold tracking-[0.16em] text-cream/90">
                        {c.dateLabels[key]}
                      </p>
                      <p className="mt-1 font-display text-[30px] font-semibold leading-none text-cream sm:text-[34px]">
                        {c.dateValues[key]}
                      </p>
                    </m.div>
                  ))}
                </div>

                <m.div
                  className="mx-auto mt-8 w-12 text-gold/85 sm:w-14"
                  style={reduced ? undefined : { y: kalashY }}
                >
                  <KalashCoconut className="h-auto w-full" />
                </m.div>

                <GoldRule className="mx-auto mt-7 w-28" />
              </Reveal>
            </div>
          </m.div>

          {/* Bottom roller follows the unroll */}
          <m.div
            className="pointer-events-none absolute left-0 right-0 z-30 mx-auto flex h-[22px] w-[calc(100%+10px)] items-center"
            style={reduced ? { bottom: 0 } : { top: rollerTop, opacity: rollerOpacity }}
            aria-hidden="true"
          >
            <span className="roll-finial absolute -left-2 h-7 w-7 rounded-full" />
            <span className="roll-bar h-[18px] w-full rounded-full" />
            <span className="roll-finial absolute -right-2 h-7 w-7 rounded-full" />
          </m.div>
        </div>
      </div>
    </section>
  );
}
