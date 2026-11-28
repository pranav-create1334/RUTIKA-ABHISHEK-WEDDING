import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule, MonogramSeal } from './Ornaments';
import { Diya, MangoToran, MarigoldString } from './WeddingMotifs';
import { ScrollDrop } from './ScrollDrop';

const c = wedding.copy.union;

export function Union() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '5%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['2%', '-2%']);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const garlandY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const sealRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);

  return (
    <section
      ref={ref}
      data-testid="union"
      className="maroon-pattern relative flex min-h-[110svh] flex-col justify-center overflow-hidden py-24 lg:min-h-[100svh] lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-maroon-dark/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-50" aria-hidden="true" />

      <m.div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
        style={reduced ? undefined : { y: toranY }}
      >
        <MangoToran className="toran-sway h-12 w-full text-gold-light opacity-55 sm:h-16" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -left-2 top-32 z-[2] hidden w-14 text-gold-light opacity-65 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -right-2 top-32 z-[2] hidden w-14 -scale-x-100 text-gold-light opacity-65 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>

      <div className="relative z-10 mx-auto grid w-full max-w-content items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-14">
        <m.div
          className="order-2 text-center lg:order-1 lg:text-left"
          style={reduced ? undefined : { y: contentY }}
        >
          <ScrollDrop from={-26}>
            <div className="flex items-center justify-center gap-4 lg:justify-start">
              <span className="h-px w-8 bg-gold/65" aria-hidden="true" />
              <p className="caps text-[11px] font-semibold tracking-[0.26em] text-gold-light sm:text-[12px]">
                {c.eyebrow}
              </p>
            </div>
            <h2 className="script mt-4 text-balance text-[clamp(48px,8vw,76px)] leading-[0.98] text-cream [text-shadow:0_3px_26px_rgba(26,4,12,.5)]">
              {c.title}
            </h2>
            <p className="mx-auto mt-6 max-w-[480px] font-display text-[21px] italic leading-relaxed text-cream/90 sm:text-[24px] lg:mx-0">
              “{c.quote}”
            </p>
          </ScrollDrop>

          <ScrollDrop className="mt-8 flex flex-col items-center gap-5 lg:items-start" from={-32}>
            <GoldRule className="w-32 lg:w-40" />
            <div className="rounded-[4px] border border-gold/35 bg-maroon-dark/35 px-5 py-4 backdrop-blur-[2px]">
              <p className="caps text-[11px] font-semibold leading-relaxed text-cream sm:text-[12px]">
                {c.when}
              </p>
              <span className="mx-auto my-2 block h-px w-10 bg-gold/45 lg:mx-0" aria-hidden="true" />
              <p className="caps text-[10px] font-semibold leading-relaxed text-cream/85 sm:text-[11px]">
                {c.where}
              </p>
            </div>
            <div className="flex items-center gap-3 text-gold-light">
              <Diya className="flame-flicker h-10 w-10 opacity-90" />
              <span className="caps text-[10px] font-semibold tracking-[0.2em] text-cream/80">
                {c.caption}
              </span>
            </div>
          </ScrollDrop>
        </m.div>

        <ScrollDrop
          className="order-1 mx-auto w-full max-w-[390px] lg:order-2 lg:max-w-[430px]"
          from={34}
          offset={['start 0.98', 'start 0.4']}
        >
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-7 rounded-[50%] bg-[radial-gradient(ellipse_at_50%_45%,rgba(226,195,122,.18),rgba(231,183,176,.05)_48%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />
            <m.div
              className="relative z-10 rounded-t-[999px] border border-gold/55 bg-gradient-to-b from-gold-light/80 via-gold/45 to-gold/20 p-[2px] shadow-[0_40px_90px_-40px_rgba(26,4,12,.95)]"
              style={reduced ? undefined : { y: imageY }}
            >
              <div className="relative overflow-hidden rounded-t-[999px] border border-cream/25 bg-maroon-dark">
                <img
                  src={wedding.images.ceremonialFeet}
                  alt={c.alt}
                  width="1500"
                  height="1500"
                  loading="lazy"
                  decoding="async"
                  className="ken-burns aspect-[4/5] h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-maroon-dark/10" aria-hidden="true" />
              </div>
            </m.div>

            <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2">
              <m.div style={reduced ? undefined : { rotate: sealRotate }}>
                <MonogramSeal />
              </m.div>
            </div>
          </div>
        </ScrollDrop>
      </div>
    </section>
  );
}
