import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data/wedding';

const c = wedding.copy.audio;

/** Rendered only when `wedding.audio.src` is set. Off by default. */
export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.volume = 0.35;
      void audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
      audio.currentTime = 0;
    }
  }, [playing]);

  return (
    <>
      <audio ref={audioRef} src={wedding.audio.src} loop preload="none" />
      <button
        type="button"
        aria-label={playing ? c.off : c.on}
        aria-pressed={playing}
        onClick={() => setPlaying((value) => !value)}
        data-testid="audio-toggle"
        className="absolute bottom-[max(18px,env(safe-area-inset-bottom))] left-5 z-50 grid h-9 w-9 place-items-center rounded-full border border-gold/60 bg-ivory/90 text-maroon"
      >
        <span className="caps text-[10px] leading-none">
          {playing ? c.onState : c.offState}
        </span>
      </button>
    </>
  );
}
