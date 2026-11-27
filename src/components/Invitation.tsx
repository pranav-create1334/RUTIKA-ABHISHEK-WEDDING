import { useRef } from 'react';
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
        <p className="caps mb-10 text-center text-[11px] text-cream/75">{c.eyebrow}</p>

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

            <m.div
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="relative z-10 text-center"
            >
              <m.div
                className="mx-auto mb-1 h-11 w-11 text-gold/90 sm:h-14 sm:w-14"
                style={reduced ? undefined : { y: kalashY }}
              >
                <GaneshMark className="h-full w-full" />
              </m.div>

              {wedding.copy.showDecorativeLine && (
                <p className="script text-[31px] leading-none text-maroon/85">
                  {wedding.copy.decorativeLine}
                </p>
              )}

              <img
                src={wedding.images.lotusDivider}
                alt=""
                aria-hidden="true"
                className="mx-auto mt-3 w-44 opacity-90 sm:w-52"
              />

              <p className="caps mt-8 text-[11px] leading-relaxed text-charcoal/80">
                {c.blessing}
              </p>

              <p className="mt-5 text-balance font-display text-[30px] italic leading-tight text-maroon sm:text-[38px]">
                {c.hosts}
              </p>

              <p className="mx-auto mt-6 max-w-[310px] text-[15px] leading-relaxed text-charcoal/85">
                {c.request}
              </p>

              <div className="mt-8">
                <p className="name-script text-[68px] leading-[0.9] text-maroon sm:text-[80px]">
                  {c.bride}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-charcoal/85">
                  {c.brideParents}
                </p>
              </div>

              <div className="my-6 flex items-center justify-center gap-3">
                <span className="h-px w-7 bg-gold/45" aria-hidden="true" />
                <p className="caps text-[11px] text-charcoal/80">{c.with}</p>
                <span className="h-px w-7 bg-gold/45" aria-hidden="true" />
              </div>

              <div>
                <p className="name-script text-[68px] leading-[0.9] text-maroon sm:text-[80px]">
                  {c.groom}
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-charcoal/85">
                  {c.groomParents}
                </p>
              </div>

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
                    <p className="caps text-[9px] tracking-[0.18em] text-cream/80">
                      {c.dateLabels[key]}
                    </p>
                    <p className="mt-1 font-display text-[28px] leading-none text-cream sm:text-[32px]">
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
            </m.div>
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
