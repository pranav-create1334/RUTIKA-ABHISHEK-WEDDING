import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { downloadIcs, googleCalendarUrl } from '../lib/calendar';
import { PaperPanel } from './PaperPanel';

const c = wedding.copy.calendar;
const EASE = [0.22, 1, 0.36, 1] as const;

type SheetProps = {
  event: WeddingEvent | null;
  onClose: () => void;
};

export function AddToCalendarSheet({ event, onClose }: SheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!event) return;

    const first = sheetRef.current?.querySelector<HTMLElement>('a, button');
    first?.focus();

    const onKeyDown = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === 'Escape') {
        onClose();
        return;
      }
      if (keyEvent.key !== 'Tab' || !sheetRef.current) return;

      const focusable = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const firstItem = focusable[0];
      const lastItem = focusable[focusable.length - 1];
      if (keyEvent.shiftKey && document.activeElement === firstItem) {
        keyEvent.preventDefault();
        lastItem.focus();
      } else if (!keyEvent.shiftKey && document.activeElement === lastItem) {
        keyEvent.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <m.div
          className="absolute inset-0 z-[60] flex items-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <button
            type="button"
            aria-label={c.close}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/45"
            data-testid="calendar-backdrop"
          />

          <m.div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label={c.title}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative w-full"
            data-testid="calendar-sheet"
          >
            <PaperPanel className="rounded-t-[20px] rounded-b-none border-b-0 px-7 pb-[max(28px,env(safe-area-inset-bottom))] pt-8">
              <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-gold/50" aria-hidden="true" />
              <div className="text-center">
                <p className="caps text-[12px] font-semibold text-charcoal/90">{c.title}</p>
                <h3 className="script mt-2 text-[40px] leading-none text-maroon">{event.name}</h3>
                <p className="caps mt-3 text-[12px] font-semibold text-charcoal/90">
                  {event.when} · {event.time}
                </p>
              </div>

              <div className="mt-7 space-y-3">
                <a
                  href={googleCalendarUrl(event)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="calendar-google"
                  className="flex min-h-[48px] items-center justify-center border border-maroon/70 bg-maroon text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:bg-maroon/90"
                >
                  {c.google}
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcs(event)}
                  data-testid="calendar-ics"
                  className="flex min-h-[48px] w-full items-center justify-center border border-gold/70 text-[11px] uppercase tracking-[0.22em] text-maroon transition-colors duration-300 hover:bg-cream"
                >
                  {c.apple}
                </button>
              </div>

              <p className="mt-5 text-center text-[13px] font-medium italic text-charcoal/90">{c.note}</p>

              <button
                type="button"
                onClick={onClose}
                data-testid="calendar-close"
                className="caps mt-3 flex min-h-[44px] w-full items-center justify-center text-[12px] font-semibold text-charcoal/90"
              >
                {c.close}
              </button>
            </PaperPanel>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
