import { useRef, type ReactNode } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule } from './Ornaments';
import { GaneshMark, KalashCoconut } from './WeddingMotifs';
import { Monogram } from './Monogram';
import { ScrollDrop } from './ScrollDrop';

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
  return (
    <ScrollDrop className={className} from={-30 - delay * 26}>
      {children}
    </ScrollDrop>
  );
}

export function Invitation() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '7%']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['3%', '-2%']);

  return (
    <section
      ref={ref}
      data-testid="invitation"
      className="relative overflow-hidden bg-maroon-dark px-4 pb-24 pt-[34svh] sm:px-8 sm:pb-28 lg:px-14 lg:pb-32 lg:pt-28"
    >
      <m.div
        className="absolute inset-x-0 -top-[6%] h-[112%] will-change-transform"
        style={reduced ? undefined : { y: imageY }}
      >
        <img
          src={wedding.images.kalashDecor}
          alt={c.altKalash}
          width="1500"
          height="1500"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[72%_62%] lg:object-center"
        />
      </m.div>
      <div className="pointer-events-none absolute inset-0 invitation-veil" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-45" aria-hidden="true" />

      {/* Mobile image band label */}
      <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center gap-3 px-6 pt-[86px] lg:hidden">
        <p className="caps text-[10px] font-semibold tracking-[0.26em] text-cream/95">
          {c.sectionEyebrow}
        </p>
        <GoldRule className="w-20" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-content items-center gap-10 lg:grid-cols-[minmax(0,620px)_1fr] lg:gap-16">
        <m.div style={reduced ? undefined : { y: cardY }} className="relative mx-auto w-full max-w-[640px]">
          <ScrollDrop
            from={52}
            offset={['start 0.98', 'start 0.35']}
            className="parchment paper-grain relative overflow-hidden px-6 pb-10 pt-14 shadow-[0_40px_100px_-42px_rgba(26,4,12,.95)] sm:px-10 sm:pb-12 sm:pt-16 lg:px-12"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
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

            <div className="relative z-10 text-center">
              <Reveal>
                <div className="mx-auto mb-1 h-10 w-10 text-gold/90 sm:h-12 sm:w-12">
                  <GaneshMark className="h-full w-full" />
                </div>
                {wedding.copy.showDecorativeLine && (
                  <p className="script text-[32px] leading-none text-maroon/90 sm:text-[36px]">
                    {wedding.copy.decorativeLine}
                  </p>
                )}
                <img
                  src={wedding.images.lotusDivider}
                  alt=""
                  aria-hidden="true"
                  className="mx-auto mt-2 w-40 opacity-90 sm:w-48"
                />
              </Reveal>

              <Reveal delay={0.08}>
                <p className="shimmer-text script mt-1 text-[clamp(42px,10vw,58px)] leading-[1.05] text-maroon">
                  {c.welcome}
                </p>
                <p className="caps mt-2 text-[11px] font-semibold tracking-[0.2em] text-charcoal/85 sm:text-[12px]">
                  {c.eyebrow}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-7 font-display text-[21px] font-semibold italic leading-snug text-maroon/90 sm:text-[24px]">
                  {c.salutation}
                </p>
                <p className="caps mt-3 text-[11px] font-semibold leading-relaxed text-charcoal/90 sm:text-[12px]">
                  {c.blessing}
                </p>
                <p className="mt-3 text-balance font-display text-[27px] font-semibold italic leading-tight text-maroon sm:text-[34px]">
                  {c.hosts}
                </p>
                <p className="mx-auto mt-4 max-w-[420px] text-[15px] font-medium leading-relaxed text-charcoal/95 sm:text-[16px]">
                  {c.request}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-7 grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
                  <div>
                    <p className="name-script text-[58px] leading-[0.88] text-maroon sm:text-[68px]">
                      {c.bride}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-relaxed text-charcoal/95 sm:text-[14px]">
                      {c.brideParents}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2 sm:flex-col">
                    <span className="h-px w-8 bg-gold/60 sm:h-8 sm:w-px" aria-hidden="true" />
                    <p className="caps text-[10px] font-semibold text-charcoal/85">{c.with}</p>
                    <span className="h-px w-8 bg-gold/60 sm:h-8 sm:w-px" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="name-script text-[58px] leading-[0.88] text-maroon sm:text-[68px]">
                      {c.groom}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-relaxed text-charcoal/95 sm:text-[14px]">
                      {c.groomParents}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mx-auto mt-8 grid max-w-[400px] grid-cols-3 gap-2 sm:gap-3">
                  {(['day', 'month', 'year'] as const).map((key, index) => (
                    <ScrollDrop
                      key={key}
                      from={-20 - index * 6}
                      className="relative overflow-hidden rounded-[5px] border border-gold/75 bg-maroon px-2 pb-2.5 pt-2 shadow-[inset_0_0_0_3px_rgba(246,231,200,.08),0_10px_20px_-16px_rgba(74,10,32,.8)]"
                    >
                      <span className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-gold-light/60 to-transparent" />
                      <p className="caps text-[9px] font-semibold tracking-[0.16em] text-cream/90 sm:text-[10px]">
                        {c.dateLabels[key]}
                      </p>
                      <p className="mt-1 font-display text-[28px] font-semibold leading-none text-cream sm:text-[32px]">
                        {c.dateValues[key]}
                      </p>
                    </ScrollDrop>
                  ))}
                </div>

                <ScrollDrop className="mx-auto mt-6 w-10 text-gold/85 sm:w-12" from={-18}>
                  <m.div
                    animate={reduced ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <KalashCoconut className="h-auto w-full" />
                  </m.div>
                </ScrollDrop>

                <GoldRule className="mx-auto mt-5 w-24" />
                <p className="mt-4 text-[12px] font-medium italic text-charcoal/80">{c.note}</p>
              </Reveal>
            </div>
          </ScrollDrop>
        </m.div>

        {/* Quiet desktop caption over the kalash side. */}
        <m.div
          className="relative hidden justify-end lg:flex"
          initial={reduced ? undefined : { opacity: 0, x: 28 }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        >
          <div className="mb-8 mr-20 max-w-[260px] border-r border-gold/45 pr-6 text-right">
            <Monogram className="ml-auto h-16 w-20 text-gold-light" />
            <p className="caps mt-4 text-[10px] font-semibold leading-relaxed tracking-[0.22em] text-cream/85">
              {c.sectionEyebrow}
            </p>
            <p className="script mt-2 text-[30px] leading-tight text-cream">
              {c.sideTitle}
            </p>
            <span className="mt-4 ml-auto block h-px w-16 bg-gold/55" aria-hidden="true" />
          </div>
        </m.div>
      </div>
    </section>
  );
}
