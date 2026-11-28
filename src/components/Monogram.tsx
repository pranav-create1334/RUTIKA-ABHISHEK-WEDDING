type MonogramProps = {
  className?: string;
};

/**
 * The house monogram: a high-contrast serif A and R threaded with a gold
 * botanical sprig and a small butterfly, echoing the client's invitation card.
 * Inline SVG keeps it crisp at every size and lets it inherit the page palette.
 * Decorative by default; the surrounding link or heading carries the label.
 */
export function Monogram({ className = '' }: MonogramProps) {
  const botanical = 'currentColor';

  return (
    <svg
      viewBox="0 0 140 122"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g
        fill="currentColor"
        fontFamily="'Cormorant Garamond', 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="600"
        textAnchor="middle"
      >
        <text x="49" y="87" fontSize="63" transform="rotate(-2 49 87)">
          A
        </text>
        <text x="93" y="91" fontSize="63" transform="rotate(1 93 91)">
          R
        </text>
      </g>

      {/* Botanical sprig winding through the letters. */}
      <g stroke={botanical} strokeLinecap="round" opacity="0.82">
        <path
          d="M18 108C27 82 42 56 64 40c16-12 34-19 58-22"
          strokeWidth="1.15"
        />
        <path d="M29 87c-7-5-13-4-17 1 5 4 11 4 17-1Z" fill={botanical} strokeWidth="0.8" />
        <path d="M38 70c-8-4-14-2-17 4 6 3 12 2 17-4Z" fill={botanical} strokeWidth="0.8" />
        <path d="M50 54c-8-3-14 0-16 6 6 2 12 0 16-6Z" fill={botanical} strokeWidth="0.8" />
        <path d="M66 40c-7-1-12 3-13 9 6 1 11-2 13-9Z" fill={botanical} strokeWidth="0.8" />
        <path d="M85 31c-6 0-10 5-10 11 6 0 10-4 10-11Z" fill={botanical} strokeWidth="0.8" />
        <path d="M104 25c-6 1-9 6-8 12 6-1 9-6 8-12Z" fill={botanical} strokeWidth="0.8" />
        <path d="M66 40c2-8 7-12 14-12 0 7-5 11-14 12Z" fill={botanical} strokeWidth="0.8" />
        <path d="M85 31c4-6 10-8 16-5-2 6-8 8-16 5Z" fill={botanical} strokeWidth="0.8" />
      </g>

      {/* Butterfly resting on the top sprig. */}
      <g fill={botanical} opacity="0.9">
        <path d="M112 18c-6-7-13-6-14 0 1 5 8 6 14 0Z" />
        <path d="M114 18c5-7 12-6 13 0-1 5-8 6-13 0Z" opacity="0.75" />
        <path d="M113 18v7" stroke={botanical} strokeWidth="1" strokeLinecap="round" />
      </g>

      <path d="M70 111h.01" stroke={botanical} strokeWidth="4" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}
