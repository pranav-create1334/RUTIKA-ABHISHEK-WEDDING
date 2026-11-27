import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { EventCard } from './EventCard';
import { GoldRule } from './Ornaments';
import { Dancer, Dhol, Diya, MangoToran, MarigoldString, SacredFire } from './WeddingMotifs';

const c = wedding.copy.celebrations;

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
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const garlandY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const bandY = useTransform(scrollYProgress, [0, 1], [10, -8]);
  const diyaY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  return (
    <section
      ref={ref}
      data-testid="celebrations"
      className="relative flex min-h-[172svh] flex-col justify-center overflow-hidden bg-maroon-dark px-5 py-24 lg:px-14 lg:py-32"
    >
      <m.div
        className="absolute -top-[8%] left-0 h-[116%] w-full"
        style={reduced ? undefined : { y }}
      >
        <img
          src={wedding.images.aisleDrapes}
          alt={c.altArt}
          width="1200"
          height="1755"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </m.div>
      <div className="pointer-events-none absolute inset-0 aisle-overlay" aria-hidden="true" />

      <m.div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
        style={reduced ? undefined : { y: toranY }}
      >
        <MangoToran className="toran-sway h-16 w-full text-gold-light opacity-60 sm:h-20" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -left-2 top-36 z-[2] hidden w-14 text-gold-light opacity-55 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute -right-2 top-36 z-[2] hidden w-14 -scale-x-100 text-gold-light opacity-55 lg:block"
        style={reduced ? undefined : { y: garlandY }}
      >
        <MarigoldString className="garland-sway h-auto w-full" />
      </m.div>

      <div className="relative z-10 mx-auto w-full max-w-content">
        <m.div
          className="text-center"
          initial={reduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="caps text-[12px] font-semibold text-cream/90">{c.eyebrow}</p>
          <h2 className="script mt-2 text-balance text-[54px] leading-none text-cream [text-shadow:0_2px_24px_rgba(26,4,12,.65)] sm:text-[64px]">
            {c.title}
          </h2>
          <m.div
            className="mt-5 flex justify-center text-gold-light"
            style={reduced ? undefined : { y: bandY }}
          >
            <div className="pointer-events-none inline-flex items-center justify-center gap-3 rounded-full border border-gold-light/30 bg-maroon-dark/55 px-4 py-2 shadow-[0_10px_30px_-18px_rgba(26,4,12,.8)] backdrop-blur-[2px] sm:gap-5 sm:px-6 sm:py-3">
              <Dhol className="h-10 w-12 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-14 sm:w-16" />
              <GoldRule className="w-7 sm:w-14" shimmer={false} />
              <SacredFire className="h-12 w-12 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-16 sm:w-16" />
              <GoldRule className="w-7 sm:w-14" shimmer={false} />
              <Dancer className="h-12 w-8 opacity-100 drop-shadow-[0_1px_8px_rgba(26,4,12,.7)] sm:h-16 sm:w-11" />
            </div>
          </m.div>
        </m.div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          {wedding.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} onAdd={onAddToCalendar} />
          ))}
        </div>
      </div>

      <m.div
        className="pointer-events-none absolute bottom-7 left-5 z-[2] hidden w-12 text-gold-light opacity-75 sm:block"
        style={reduced ? undefined : { y: diyaY }}
      >
        <Diya className="h-auto w-full" />
      </m.div>
      <m.div
        className="pointer-events-none absolute bottom-7 right-5 z-[2] hidden w-12 text-gold-light opacity-75 sm:block"
        style={reduced ? undefined : { y: diyaY }}
      >
        <Diya className="h-auto w-full" />
      </m.div>
    </section>
  );
}
