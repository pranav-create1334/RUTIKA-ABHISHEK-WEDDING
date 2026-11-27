import { useEffect, useState, type CSSProperties } from 'react';

type PetalsProps = {
  count?: number;
  active?: boolean;
  className?: string;
};

const petals = [
  ['4%', '0.4s', '13s', '38px', '210deg', 'rose'],
  ['12%', '4.2s', '16s', '-26px', '-170deg', 'gold'],
  ['20%', '8.1s', '11s', '52px', '300deg', 'cream'],
  ['29%', '2.3s', '15s', '-40px', '-240deg', 'rose'],
  ['38%', '10.4s', '12s', '28px', '190deg', 'gold'],
  ['46%', '6.7s', '17s', '-52px', '-310deg', 'rose'],
  ['54%', '1.1s', '14s', '44px', '260deg', 'cream'],
  ['62%', '9.3s', '12.5s', '-32px', '-220deg', 'rose'],
  ['70%', '3.8s', '15.5s', '31px', '230deg', 'gold'],
  ['78%', '7.4s', '11.5s', '-46px', '-280deg', 'cream'],
  ['86%', '0.8s', '16.5s', '24px', '180deg', 'rose'],
  ['93%', '5.6s', '13.5s', '-36px', '-250deg', 'gold'],
  ['33%', '12.7s', '14.5s', '-22px', '-200deg', 'cream'],
  ['57%', '11.2s', '10.5s', '18px', '160deg', 'rose'],
  ['8%', '13.5s', '12.8s', '34px', '250deg', 'gold'],
  ['73%', '14.2s', '11.8s', '-30px', '-190deg', 'cream'],
] as const;

const fills: Record<string, string> = {
  rose: '#E7B7B0',
  gold: '#C9A24B',
  cream: '#F6E7C8',
};

export function Petals({ count = 10, active = true, className = '' }: PetalsProps) {
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const update = () => setTabVisible(document.visibilityState === 'visible');
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  const paused = !active || !tabVisible;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.slice(0, count).map(([left, delay, duration, driftX, spin, tone], index) => (
        <span
          key={index}
          className={`petal h-[18px] w-[12px] ${paused ? 'is-paused' : ''}`}
          style={
            {
              left,
              '--delay': delay,
              '--duration': duration,
              '--drift-x': driftX,
              '--spin': spin,
              opacity: 0.75,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 20 30" className="h-full w-full" fill="none">
            <path
              d="M10 1C4.8 6.6 1.6 12.2 1.6 17.4 1.6 23.6 5.4 29 10 29s8.4-5.4 8.4-11.6C18.4 12.2 15.2 6.6 10 1Z"
              fill={fills[tone]}
              stroke="rgba(201,162,75,.4)"
              strokeWidth="0.6"
            />
            <path d="M10 4v21" stroke="rgba(74,10,32,.22)" strokeWidth="0.7" />
          </svg>
        </span>
      ))}
    </div>
  );
}
