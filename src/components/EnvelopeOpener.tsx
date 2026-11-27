import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data/wedding';
import { playMusic } from '../lib/music';
import { GoldRule, TempleSkyline } from './Ornaments';
import { Petals } from './Petals';
import { KalashCoconut, MangoToran, MarigoldString, Diya } from './WeddingMotifs';

const c = wedding.copy.opener;

type Phase = 'idle' | 'seal' | 'flap' | 'card' | 'leaving';

type OpenerProps = {
  onOpen: () => void;
  /** Start loading the animated site while the envelope is opening. */
  onPrepare: () => void;
};

export function EnvelopeOpener({ onOpen, onPrepare }: OpenerProps) {
  const [reduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const open = () => {
    if (phase !== 'idle') return;
    // Start the music inside the user gesture so mobile autoplay allows it.
    playMusic();
    onPrepare();
    if (reduced) {
      onOpen();
      return;
    }
    setPhase('seal');
    timers.current.push(window.setTimeout(() => setPhase('flap'), 340));
    timers.current.push(window.setTimeout(() => setPhase('card'), 1250));
    timers.current.push(window.setTimeout(() => setPhase('leaving'), 2150));
    timers.current.push(window.setTimeout(onOpen, 2950));
  };

  const skip = () => {
    playMusic();
    timers.current.forEach(window.clearTimeout);
    onPrepare();
    onOpen();
  };

  const sealGone = phase !== 'idle';
  const flapOpen = phase !== 'idle' && phase !== 'seal';
  const cardOut = phase === 'card' || phase === 'leaving';
  const leaving = phase === 'leaving';

  return (
    <div
      className={`maroon-pattern absolute inset-0 z-50 overflow-hidden transition-opacity duration-[800ms] ease-lux ${
        leaving ? 'opacity-0' : 'opacity-100'
      }`}
      aria-label={c.altEnvelope}
    >
      <div className="pointer-events-none absolute inset-0 bg-maroon-dark/25" />
      <div className="pointer-events-none absolute inset-0 vignette opacity-60" />

      <MangoToran className="toran-sway pointer-events-none absolute inset-x-0 top-0 z-0 h-12 w-full text-gold-light opacity-50 sm:h-16" />
      <MarigoldString className="garland-sway pointer-events-none absolute -left-3 top-24 z-0 hidden w-12 text-gold-light opacity-55 md:block" />
      <MarigoldString className="garland-sway pointer-events-none absolute -right-3 top-24 z-0 hidden w-12 -scale-x-100 text-gold-light opacity-55 md:block" />
      <KalashCoconut className="pointer-events-none absolute left-1/2 top-[78px] z-10 w-14 -translate-x-1/2 text-gold-light opacity-85 sm:w-16" />
      <Diya className="pointer-events-none absolute bottom-6 left-[calc(50%-88px)] z-20 w-9 text-gold-light opacity-70" />
      <Diya className="pointer-events-none absolute bottom-6 right-[calc(50%-88px)] z-20 w-9 text-gold-light opacity-70" />

      <TempleSkyline className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full opacity-80" />

      <Petals count={10} className="z-[1]" />

      <div className="absolute inset-x-0 top-[max(40px,env(safe-area-inset-top))] z-10 flex flex-col items-center gap-3">
        <p className="caps text-center text-[11px] font-semibold text-cream/85">{c.eyebrow}</p>
        <GoldRule className="w-20" />
      </div>

      <div className="absolute inset-x-0 top-[47%] z-10 flex -translate-y-1/2 flex-col items-center gap-9 px-4">
        <div
          className="envelope-perspective relative transition-transform duration-[800ms] ease-lux"
          style={{ transform: leaving ? 'scale(1.12)' : 'scale(1)' }}
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,195,122,.16),transparent_66%)] blur-2xl" aria-hidden="true" />
          <div className="relative h-[236px] w-[360px] max-w-[86vw]">
            {/* Invitation card rises from inside the envelope. */}
            <div
              className="paper-grain parchment absolute left-1/2 top-[24px] z-20 flex h-[196px] w-[304px] max-w-[78vw] flex-col items-center justify-center gap-3 transition-[transform,opacity] duration-[900ms] ease-lux"
              style={{
                transform: `translate(-50%, ${cardOut ? -200 : 0}px)`,
                opacity: cardOut ? 1 : 0,
              }}
              data-testid="invitation-card"
            >
              <span className="caps text-[11px] font-semibold text-charcoal/90">{c.cardLine}</span>
              <span className="name-script text-[42px] leading-[1.05] text-maroon">{c.cardNames}</span>
              <span className="caps text-[11px] font-semibold text-charcoal/90">{c.cardDate}</span>
              <span className="mt-1 h-px w-16 bg-gold/70" aria-hidden="true" />
            </div>

            {/* Envelope back and embossed flap. */}
            <div className="absolute inset-0 z-0 rounded-[3px] border border-gold/45 bg-cream shadow-envelope" />

            <div
              className="flap-shape absolute inset-x-0 top-0 z-10 h-full origin-top transition-transform duration-[1100ms] ease-lux"
              style={{
                transform: `rotateX(${flapOpen ? -180 : 0}deg)`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
              }}
              data-testid="envelope-flap"
            >
              <div className="envelope-emboss flap-shape absolute inset-0 bg-[#EFDCB6]" />
              <div className="flap-shape absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-maroon-dark/10" />
            </div>

            {/* Front pocket masks the card until it slides out. */}
            <div className="pocket-shape absolute inset-0 z-30 bg-cream">
              <div className="envelope-emboss pocket-shape absolute inset-0 opacity-70" />
              <div className="pocket-shape absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-maroon-dark/[0.07]" />
              <svg
                viewBox="0 0 360 236"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 1 L180 103.4 L359 1 L359 235 L1 235 Z"
                  stroke="rgba(201,162,75,.42)"
                  strokeWidth="1.1"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M1 1 L180 103.4 L359 1"
                  stroke="rgba(255,247,222,.55)"
                  strokeWidth=".7"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            {/* Fine corner ornaments sit on the envelope pocket. */}
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 z-40 h-9 w-9 opacity-55"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 z-40 h-9 w-9 -scale-x-100 opacity-55"
            />

            {/* Wax seal and tassel. */}
            <div
              className="absolute left-1/2 top-[170px] z-40 -translate-x-1/2 transition-[transform,opacity] duration-[400ms] ease-lux"
              style={{
                transform: `translateX(-50%) scale(${sealGone ? 0.92 : 1})`,
                opacity: sealGone ? 0 : 1,
              }}
            >
              {phase === 'idle' && (
                <span
                  className="seal-ring pointer-events-none absolute inset-[-2px] rounded-full border border-gold/55"
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                onClick={open}
                disabled={sealGone}
                aria-label={c.altSeal}
                data-testid="seal"
                className="relative grid h-[74px] w-[74px] place-items-center overflow-hidden rounded-full bg-maroon shadow-[0_8px_18px_-5px_rgba(26,4,12,.8)] ring-1 ring-gold/80 ring-offset-[3px] ring-offset-cream disabled:cursor-default"
              >
                <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_32%_24%,rgba(255,247,222,.18),transparent_38%)]" />
                <span className="pointer-events-none absolute inset-[5px] rounded-full border border-gold-light/25" />
                <span className="name-script pointer-events-none relative text-[25px] leading-none text-gold-light">
                  {wedding.names.monogram}
                </span>
                <svg
                  viewBox="0 0 48 20"
                  className="pointer-events-none absolute bottom-[9px] h-4 w-10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M24 17c-7-3.4-10.4-7.1-10.4-11 3.7.5 6.4 2 8 4.5-.4-4 1.3-7.2 4.4-9.5 1.1 3.7 1.1 6.9 0 9.5 1.7-2.4 4.4-3.9 8.4-4.5 0 3.9-3.4 7.6-10.4 11Z"
                    stroke="#E2C37A"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="script hint-pulse text-[23px] leading-none text-cream/90 drop-shadow-[0_2px_8px_rgba(26,4,12,.6)]">
            {c.sealHint}
          </p>
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-gold/50" aria-hidden="true" />
            <p className="caps text-[11px] font-semibold tracking-[0.16em] text-cream/85">{c.dateLine}</p>
            <span className="h-px w-7 bg-gold/50" aria-hidden="true" />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={skip}
        data-testid="skip"
        className="caps absolute bottom-[max(30px,env(safe-area-inset-bottom))] left-6 z-20 min-h-[44px] px-2 text-[11px] font-semibold text-cream/90 underline decoration-gold/60 underline-offset-4"
      >
        {c.skip}
      </button>
    </div>
  );
}
