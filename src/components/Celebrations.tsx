import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { EventCard } from './EventCard';
import { GoldRule } from './Ornaments';
import { Dancer, Dhol, MangoToran, SacredFire } from './WeddingMotifs';

const c = wedding.copy.celebrations;
const EASE = [0.22, 1, 0.36, 1] as const;

function FairyLights() {
  return (
    <svg
      viewBox="0 0 1200 170"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full opacity-90 sm:h-36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 92C150 38 300 34 420 76c120 42 230 44 340 4 110-40 250-44 440 18"
        stroke="rgba(226,195,122,.35)"
        strokeWidth="1.1"
      />
      {Array.from({ length: 22 }, (_, index) => {
        const x = 24 + index * 55;
        const y = 76 + Math.sin(index * 0.62) * 34;
        return (
          <g key={index} className="fairy-bulb" style={{ animationDelay: `${(index % 7) * 0.42}s` }}>
            <circle cx={x} cy={y} r="9" fill="rgba(246,231,200,.08)" />
            <circle cx={x} cy={y} r="2.6" fill="#F6E7C8" />
            <circle cx={x} cy={y} r="5.2" fill="rgba(226,195,122,.25)" />
          </g>
        );
      })}
    </svg>
  );
}

export function Celebrations({
  onAddToCalendar,
}: {
  onAddToCalendar: (event: WeddingEvent) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['3%', '-2%']);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <section
      ref={ref}
      data-testid="celebrations"
      className="relative flex min-h-[172svh] flex-col justify-center overflow-hidden bg-maroon-dark px-5 py-24 lg:min-h-[150svh] lg:px-14 lg:py-32"
    >
      <m.div
        className="absolute -top-[7%] left-0 h-[114%] w-full will-change-transform"
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={wedding.images.receptionStage}
          alt={c.altArt}
          width="1500"
          height="1500"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[62%_45%] sm:object-center"
        />
      </m.div>
      <div className="pointer-events-none absolute inset-0 celebration-veil" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-35" aria-hidden="true" />
      {!reduced && <FairyLights />}

      <m.div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
        style={reduced ? undefined : { y: toranY }}
      >
        <MangoToran className="toran-sway h-14 w-full text-gold-light opacity-55 sm:h-20" />
      </m.div>

      <div className="relative z-10 mx-auto w-full max-w-content">
        <m.div
          className="text-center"
          style={reduced ? undefined : { y: contentY }}
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p className="caps text-[11px] font-semibold tracking-[0.26em] text-gold-light sm:text-[12px]">
            {c.eyebrow}
          </p>
          <h2 className="script mt-2 text-balance text-[clamp(52px,9vw,78px)] leading-none text-cream [text-shadow:0_3px_30px_rgba(26,4,12,.8)]">
            {c.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[420px] font-display text-[19px] italic leading-relaxed text-cream/85 sm:text-[21px]">
            {c.intro}
          </p>

          <m.div
            className="mt-6 flex justify-center text-gold-light"
            initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
            whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.15 }}
          >
            <div className="pointer-events-none inline-flex items-center justify-center gap-3 rounded-full border border-gold-light/30 bg-maroon-dark/55 px-4 py-2 shadow-[0_14px_40px_-20px_rgba(26,4,12,.95)] backdrop-blur-[3px] sm:gap-5 sm:px-6 sm:py-3">
              <Dhol className="h-9 w-11 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-12 sm:w-14" />
              <GoldRule className="w-6 sm:w-12" shimmer={false} />
              <SacredFire className="h-10 w-10 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-14 sm:w-14" />
              <GoldRule className="w-6 sm:w-12" shimmer={false} />
              <Dancer className="h-10 w-7 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-14 sm:w-10" />
            </div>
          </m.div>
        </m.div>

        <div className="mt-11 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {wedding.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} onAdd={onAddToCalendar} />
          ))}
        </div>
      </div>
    </section>
  );
}
