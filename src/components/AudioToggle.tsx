import { useSyncExternalStore } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { wedding } from '../data/wedding';
import { getPlaying, subscribeMusic, toggleMusic } from '../lib/music';

const c = wedding.copy.audio;
const EASE = [0.22, 1, 0.36, 1] as const;

function MusicNote({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M10 16.5V5.2l9-1.8v11.3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="7.6" cy="17.1" rx="2.6" ry="2.1" fill="currentColor" />
      <ellipse cx="16.6" cy="15.3" rx="2.6" ry="2.1" fill="currentColor" />
      <path
        d="M10 8.3l9-1.8"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}

/** Fixed music control on the right edge. Music itself starts with the envelope. */
export function AudioToggle() {
  const playing = useSyncExternalStore(subscribeMusic, getPlaying);
  const reduced = useReducedMotion();

  return (
    <m.button
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? c.off : c.on}
      aria-pressed={playing}
      title={`${c.title} · ${playing ? c.onState : c.offState}`}
      data-testid="audio-toggle"
      initial={reduced ? undefined : { opacity: 0, x: 28 }}
      animate={reduced ? undefined : { opacity: 1, x: 0 }}
      transition={{ duration: 0.75, ease: EASE, delay: 0.85 }}
      whileHover={reduced ? undefined : { scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="group fixed right-3 top-1/2 z-50 flex min-h-[64px] w-[52px] -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-full border border-gold/65 bg-maroon/90 px-1 py-2.5 text-cream shadow-[0_12px_34px_-14px_rgba(26,4,12,.9),inset_0_0_0_3px_rgba(246,231,200,.08)] backdrop-blur-sm transition-colors duration-300 hover:border-gold-light hover:bg-maroon sm:right-5 sm:w-[58px]"
    >
      <span className={`relative grid h-9 w-9 place-items-center rounded-full bg-gold/15 transition-colors duration-300 group-hover:bg-gold/25 ${playing ? 'text-gold-light' : 'text-cream/85'}`}>
        {playing && !reduced && (
          <span className="music-halo pointer-events-none absolute inset-0 rounded-full border border-gold-light/70" aria-hidden="true" />
        )}
        <MusicNote className="relative h-[22px] w-[22px]" />
      </span>

      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`music-bar ${playing && !reduced ? 'is-playing' : ''}`}
            style={{ animationDelay: `${bar * 0.16}s`, height: playing ? '100%' : '30%' }}
          />
        ))}
      </span>

      <span className="caps text-[10px] font-semibold leading-none tracking-[0.12em] text-cream/90">
        {playing ? c.onState : c.offState}
      </span>
    </m.button>
  );
}
