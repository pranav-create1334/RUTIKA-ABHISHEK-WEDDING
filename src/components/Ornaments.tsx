import { wedding } from '../data/wedding';
import { Monogram } from './Monogram';

type GoldRuleProps = {
  className?: string;
  shimmer?: boolean;
};

/** A fine gold hairline with a hand-set diamond at its centre. */
export function GoldRule({ className = '', shimmer = true }: GoldRuleProps) {
  return (
    <span
      className={`gold-rule ${shimmer ? 'gold-rule--shimmer' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className="gold-rule__diamond" />
    </span>
  );
}

/** A small wax-style seal carrying the AR monogram. */
export function MonogramSeal({ className = '' }: { className?: string }) {
  return (
    <span className={`monogram-seal ${className}`} aria-hidden="true">
      <span className="monogram-seal__inner" />
      <Monogram className="monogram-seal__mark" />
      <span className="monogram-seal__spark" />
    </span>
  );
}

/** The monogram used as a quiet signature on cream or maroon. */
export function MonogramSignature({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center gap-1 ${className}`}>
      <Monogram className="h-10 w-12" />
      <span className="caps text-[9px] font-semibold tracking-[0.3em] opacity-70">
        {wedding.date.display}
      </span>
    </span>
  );
}

/** Decorative lotus used at very low opacity to fill large quiet areas. */
export function LotusWatermark({ className = '' }: { className?: string }) {
  return (
    <img
      src={wedding.images.lotusWatermark}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

function Pavilion({ x, scale, opacity }: { x: number; scale: number; opacity: number }) {
  return (
    <g transform={`translate(${x} 300) scale(${scale})`} opacity={opacity}>
      <path d="M-150 0 H150 V-8 H-150Z" fill="#4A0A20" />
      <path d="M-132 -8 H132 V-44 H-132Z" fill="#4A0A20" />
      <path d="M-132 -44 H132 L112 -58 H-112Z" fill="#4A0A20" />
      <path d="M-112 -58 H112 L86 -76 H-86Z" fill="#4A0A20" />
      <path d="M-86 -76 H86 L58 -96 H-58Z" fill="#4A0A20" />
      <path d="M-58 -96 H58 L30 -118 H-30Z" fill="#4A0A20" />
      <path d="M-30 -118 H30 L0 -146Z" fill="#4A0A20" />
      <path d="M0 -146 V-170" stroke="#C9A24B" strokeWidth="2" opacity=".55" />
      <circle cx="0" cy="-174" r="4" fill="#C9A24B" opacity=".65" />
      <path
        d="M-98 -8 V-44 M-66 -8 V-44 M66 -8 V-44 M98 -8 V-44"
        stroke="#C9A24B"
        strokeWidth="1.4"
        opacity=".3"
      />
      <path
        d="M-22 -8 V-64 Q0 -82 22 -64 V-8"
        stroke="#C9A24B"
        strokeWidth="1.6"
        opacity=".38"
      />
      <path d="M-150 0 H150" stroke="#C9A24B" strokeWidth="1.2" opacity=".4" />
    </g>
  );
}

/** Inline opener skyline: keeps the silhouette without making it the LCP image. */
export function TempleSkyline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 300"
      className={className}
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <Pavilion x={140} scale={0.62} opacity={0.5} />
      <Pavilion x={1050} scale={0.55} opacity={0.42} />
      <Pavilion x={600} scale={1.05} opacity={0.9} />
      <path d="M0 292 H1200" stroke="#C9A24B" strokeWidth="1" opacity=".25" />
      <path d="M0 300 H1200" stroke="#4A0A20" strokeWidth="10" opacity=".7" />
    </svg>
  );
}
