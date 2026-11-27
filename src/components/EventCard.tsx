import { m, useReducedMotion } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { LineIcon } from './LineIcons';
import { GoldRule } from './Ornaments';
import { PaperPanel } from './PaperPanel';

const c = wedding.copy.celebrations;
const EASE = [0.22, 1, 0.36, 1] as const;

type EventCardProps = {
  event: WeddingEvent;
  index: number;
  onAdd: (event: WeddingEvent) => void;
};

export function EventCard({ event, index, onAdd }: EventCardProps) {
  const reduced = useReducedMotion();

  return (
    <m.article
      initial={reduced ? undefined : { opacity: 0, y: 26 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.1 }}
      data-testid={`event-${event.id}`}
      className="group h-full"
    >
      <PaperPanel className="flex h-full flex-col items-center px-6 py-8 text-center transition-[transform,box-shadow] duration-500 ease-lux group-hover:-translate-y-1.5 group-hover:shadow-[0_34px_70px_-38px_rgba(26,4,12,.85)] sm:px-7">
        <span className="caps text-[11px] font-semibold tracking-[0.26em] text-gold">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="mt-2 h-px w-6 bg-gold/45" aria-hidden="true" />

        <span className="mt-4 grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-ivory/45">
          <LineIcon
            name={event.icon}
            className="h-9 w-9 text-maroon transition-transform duration-500 ease-lux group-hover:scale-105"
          />
        </span>
        <span className="sr-only">{c.iconAlt[event.icon]}</span>

        <h3 className="script mt-3 text-balance text-[43px] leading-none text-maroon sm:text-[46px]">
          {event.name}
        </h3>
        <GoldRule className="mx-auto mt-5 w-16" shimmer={false} />
        <p className="caps mt-5 text-[12px] font-semibold leading-relaxed text-charcoal/95">
          {event.when}
        </p>
        <p className="mt-2 font-display text-[22px] font-semibold leading-tight text-maroon sm:text-[23px]">
          {event.time}
        </p>
        <button
          type="button"
          onClick={() => onAdd(event)}
          data-testid={`add-${event.id}`}
          className="mt-auto flex min-h-[44px] items-center border-b border-gold/70 px-1 pt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-maroon transition-colors duration-300 hover:border-charcoal hover:text-charcoal"
        >
          {c.addToCalendar}
        </button>
      </PaperPanel>
    </m.article>
  );
}
