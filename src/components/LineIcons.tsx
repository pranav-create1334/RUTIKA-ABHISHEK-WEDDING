import type { JSX } from 'react';
import type { EventIcon } from '../data/wedding';

type IconProps = { className?: string };

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.15,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function Turmeric({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...stroke}>
      <path d="M8 25h32c-1.2 9-6.4 14-16 14S9.2 34 8 25Z" />
      <path d="M6.5 25h35" />
      <path d="M16 24c1.5-6 4.4-9 8-9s6.5 3 8 9" />
      <path d="M24 15V8m0 2c-3.4-2.4-5-4.6-5-7 3.2.4 5 2 5 7Zm0 0c3.4-2.4 5-4.6 5-7-3.2.4-5 2-5 7Z" />
    </svg>
  );
}

function Kalash({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...stroke}>
      <path d="M14 24h20l-2.2 13a4 4 0 0 1-4 3.4h-7.6a4 4 0 0 1-4-3.4L14 24Z" />
      <path d="M12.5 23.5h23M19 24v-4h10v4" />
      <path d="M24 20c-3.4-1.6-5-4-5-7.4 2.8.2 4.6 1.8 5 4.4.4-2.6 2.2-4.2 5-4.4 0 3.4-1.6 5.8-5 7.4Z" />
      <path d="M10 12c2.5-1.6 4.6-1.6 6.4 0M31.6 12c1.8-1.6 3.9-1.6 6.4 0" />
      <path d="M6 9V5m36 4V5" />
      <path d="M24 12V4" />
    </svg>
  );
}

function Thali({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...stroke}>
      <circle cx="24" cy="25" r="17" />
      <circle cx="24" cy="25" r="12.5" />
      <circle cx="24" cy="25" r="4.6" />
      <circle cx="24" cy="13.5" r="2.6" />
      <circle cx="35" cy="25" r="2.6" />
      <circle cx="24" cy="36.5" r="2.6" />
      <circle cx="13" cy="25" r="2.6" />
    </svg>
  );
}

const icons: Record<EventIcon, (props: IconProps) => JSX.Element> = {
  turmeric: Turmeric,
  kalash: Kalash,
  thali: Thali,
};

export function LineIcon({ name, className }: { name: EventIcon; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} />;
}

export function VenuePin({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" {...stroke}>
      <path d="M24 42c8.2-9.8 12.2-16.2 12.2-20.5a12.2 12.2 0 1 0-24.4 0C11.8 25.8 15.8 32.2 24 42Z" />
      <circle cx="24" cy="21" r="4.4" />
      <path d="M24 25.4V31" opacity=".45" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
