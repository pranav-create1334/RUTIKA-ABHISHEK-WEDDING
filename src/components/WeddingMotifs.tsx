type MotifProps = {
  className?: string;
};

/*
 * A small, single-colour motif language for the wedding.
 * Everything is inline SVG so it stays crisp, weightless and easy to tint
 * with `currentColor` on both maroon and parchment surfaces.
 */

/** Mango-leaf and marigold toran, hung across the top of a screen. */
export function MangoToran({ className = '' }: MotifProps) {
  const leaves = Array.from({ length: 13 }, (_, index) => 40 + index * 92);

  return (
    <svg
      viewBox="0 0 1200 90"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 10C180 22 380 22 600 10C820 22 1020 22 1200 10"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".55"
      />
      {leaves.map((x, index) => (
        <g key={x} transform={`translate(${x} 0)`} opacity={index % 3 === 0 ? '.95' : '.72'}>
          <path
            d="M0 12C-10 20-13 36 0 56C13 36 10 20 0 12Z"
            fill="currentColor"
            fillOpacity=".16"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d="M0 16V50" stroke="currentColor" strokeWidth=".7" opacity=".65" />
          <circle cx="0" cy="10" r="4.2" fill="currentColor" fillOpacity=".55" />
          {index % 2 === 0 && (
            <g>
              <path d="M0 56V68" stroke="currentColor" strokeWidth=".8" opacity=".6" />
              <path
                d="M-5 68H5L3 78H-3Z"
                fill="currentColor"
                fillOpacity=".3"
                stroke="currentColor"
                strokeWidth=".8"
              />
              <circle cx="0" cy="80" r="1.5" fill="currentColor" />
            </g>
          )}
        </g>
      ))}
      <path d="M0 84H1200" stroke="currentColor" strokeWidth="1" opacity=".25" />
    </svg>
  );
}

/** A long marigold string for the side margins. */
export function MarigoldString({ className = '' }: MotifProps) {
  const flowers = [42, 118, 194, 270, 346];

  return (
    <svg viewBox="0 0 80 420" className={className} fill="none" aria-hidden="true">
      <path
        d="M40 0C30 42 50 76 40 118C30 158 50 194 40 236C30 278 50 314 40 356V420"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".42"
      />
      {flowers.map((y, index) => (
        <g key={y} transform={`translate(40 ${y})`} opacity={index === 0 ? '.9' : '.76'}>
          <g>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-9"
                rx="4"
                ry="7"
                transform={`rotate(${angle})`}
                fill="currentColor"
                fillOpacity=".34"
                stroke="currentColor"
                strokeWidth=".7"
              />
            ))}
            <circle r="4.2" fill="currentColor" fillOpacity=".62" />
          </g>
          <path
            d="M0 10C-12 18-18 30-18 42C-5 38 2 28 0 10Z"
            fill="currentColor"
            fillOpacity=".16"
            stroke="currentColor"
            strokeWidth=".8"
          />
          <path d="M0 10C12 18 18 30 18 42C5 38-2 28 0 10Z" fill="currentColor" fillOpacity=".1" />
        </g>
      ))}
      <path d="M40 394V420" stroke="currentColor" strokeWidth="1" opacity=".35" />
      <path d="M33 408H47" stroke="currentColor" strokeWidth="1" opacity=".45" />
      <circle cx="40" cy="414" r="2" fill="currentColor" fillOpacity=".55" />
    </svg>
  );
}

/** Kalash, coconut and mango leaves. */
export function KalashCoconut({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 140 190" className={className} fill="none" aria-hidden="true">
      <g className="kalash-float">
        <g transform="translate(70 72)" opacity=".8">
          {[-58, -29, 0, 29, 58].map((angle) => (
            <path
              key={angle}
              d="M0 0C-8-20-10-34 0-48C10-34 8-20 0 0Z"
              transform={`rotate(${angle})`}
              fill="currentColor"
              fillOpacity=".14"
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </g>
        <ellipse
          cx="70"
          cy="61"
          rx="18"
          ry="21"
          fill="currentColor"
          fillOpacity=".2"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M58 55C62 51 66 50 70 50C74 50 78 51 82 55" stroke="currentColor" strokeWidth="1" opacity=".55" />
        <path d="M62 63C65 60 68 59 70 59C72 59 75 60 78 63" stroke="currentColor" strokeWidth="1" opacity=".45" />
        <path d="M64 70H76" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <path
          d="M48 94H92L86 80H54L48 94Z"
          fill="currentColor"
          fillOpacity=".12"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M44 94H96" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M38 100C26 122 34 152 70 158C106 152 114 122 102 100Z"
          fill="currentColor"
          fillOpacity=".12"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path d="M46 114H94M49 126H91" stroke="currentColor" strokeWidth="1" opacity=".55" />
        <path d="M56 102C58 112 62 118 70 120C78 118 82 112 84 102" stroke="currentColor" strokeWidth="1" opacity=".6" />
        <path d="M50 158H90" stroke="currentColor" strokeWidth="1.4" />
        <path d="M42 164H98" stroke="currentColor" strokeWidth="1" opacity=".65" />
        <circle cx="70" cy="137" r="3.2" fill="currentColor" fillOpacity=".55" />
        <path d="M70 132V142M65 137H75" stroke="currentColor" strokeWidth=".8" opacity=".55" />
      </g>
    </svg>
  );
}

/** A small brass diya with a living flame. */
export function Diya({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <ellipse cx="40" cy="62" rx="28" ry="4" fill="currentColor" fillOpacity=".08" />
      <path
        d="M14 44C20 62 60 62 66 44Z"
        fill="currentColor"
        fillOpacity=".14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M12 44H68" stroke="currentColor" strokeWidth="1.3" />
      <path d="M20 49C28 55 52 55 60 49" stroke="currentColor" strokeWidth=".8" opacity=".5" />
      <g className="flame-flicker">
        <path
          d="M40 42C32 32 34 20 40 10C46 20 48 32 40 42Z"
          fill="currentColor"
          fillOpacity=".28"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M40 37C36 32 37 25 40 20C43 25 44 32 40 37Z" fill="currentColor" fillOpacity=".62" />
      </g>
      <circle cx="40" cy="38" r="15" fill="currentColor" fillOpacity=".04" />
    </svg>
  );
}

/** Dhol and sticks for the celebration band. */
export function Dhol({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 140 120" className={className} fill="none" aria-hidden="true">
      <g className="dhol-bob">
        <path
          d="M38 28C24 44 24 76 38 92H102C116 76 116 44 102 28H38Z"
          fill="currentColor"
          fillOpacity=".12"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <ellipse cx="38" cy="60" rx="12" ry="32" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="102" cy="60" rx="12" ry="32" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M38 28L50 40L38 52L50 64L38 76L50 88L38 92" stroke="currentColor" strokeWidth=".8" opacity=".55" />
        <path d="M102 28L90 40L102 52L90 64L102 76L90 88L102 92" stroke="currentColor" strokeWidth=".8" opacity=".55" />
        <path d="M50 32H90M50 88H90" stroke="currentColor" strokeWidth="1" opacity=".5" />
        <path d="M26 22L10 8M114 22L130 8" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="9" cy="7" r="4" fill="currentColor" fillOpacity=".4" stroke="currentColor" strokeWidth=".9" />
        <circle cx="131" cy="7" r="4" fill="currentColor" fillOpacity=".4" stroke="currentColor" strokeWidth=".9" />
        <circle cx="70" cy="60" r="3" fill="currentColor" fillOpacity=".55" />
      </g>
    </svg>
  );
}

/** A stylised Bharatanatyam dancer, drawn as a single gold line. */
export function Dancer({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 100 180" className={className} fill="none" aria-hidden="true">
      <g className="dancer-sway">
        <circle cx="50" cy="28" r="10" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="50" cy="14" r="5" stroke="currentColor" strokeWidth="1" />
        <path d="M50 18C52 20 54 22 54 25" stroke="currentColor" strokeWidth=".8" opacity=".6" />
        <path d="M50 38C44 52 42 72 46 92" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 50C36 40 26 30 18 16" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 50C64 40 74 30 82 16" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="16" cy="14" r="4" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1" />
        <circle cx="84" cy="14" r="4" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="1" />
        <path
          d="M46 92C32 118 24 142 22 162C38 154 62 154 78 162C76 142 68 118 54 92Z"
          fill="currentColor"
          fillOpacity=".14"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M50 92V160M36 100L28 150M64 100L72 150" stroke="currentColor" strokeWidth=".8" opacity=".38" />
        <path d="M30 108C40 116 60 116 70 108" stroke="currentColor" strokeWidth="1" opacity=".55" />
        <path d="M42 40C48 46 52 46 58 40" stroke="currentColor" strokeWidth=".9" opacity=".65" />
        <path d="M44 160L38 176M56 160L62 176" stroke="currentColor" strokeWidth="1.2" />
        <path d="M35 176H41M59 176H65" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="50" cy="27" r="2" fill="currentColor" fillOpacity=".55" />
      </g>
    </svg>
  );
}

/** Havan fire for the pheras. */
export function SacredFire({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 120 150" className={className} fill="none" aria-hidden="true">
      <path
        d="M28 120H92L84 138H36L28 120Z"
        fill="currentColor"
        fillOpacity=".12"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M24 120H96" stroke="currentColor" strokeWidth="1.3" />
      <path d="M34 128H86M38 134H82" stroke="currentColor" strokeWidth=".8" opacity=".5" />
      <path d="M34 120L44 112M86 120L76 112" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <g className="fire-flicker">
        <path
          d="M60 118C46 98 52 74 60 52C68 74 74 98 60 118Z"
          fill="currentColor"
          fillOpacity=".16"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M60 108C52 94 56 80 60 70C64 80 68 94 60 108Z" fill="currentColor" fillOpacity=".42" />
        <path d="M42 118C36 106 40 94 46 86C48 96 50 106 42 118Z" fill="currentColor" fillOpacity=".2" />
        <path d="M78 118C84 106 80 94 74 86C72 96 70 106 78 118Z" fill="currentColor" fillOpacity=".2" />
      </g>
      <path d="M48 42C42 32 46 22 52 16M72 42C78 32 74 22 68 16" stroke="currentColor" strokeWidth=".8" opacity=".22" />
    </svg>
  );
}

/** The sacred knot, a symbol of the couple's union. */
export function WeddingKnot({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 140 90" className={className} fill="none" aria-hidden="true">
      <g className="knot-breathe">
        <path
          d="M70 45C45 10 10 18 14 45C18 72 50 76 70 45C90 14 122 18 126 45C130 72 98 76 70 45Z"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity=".85"
        />
        <path
          d="M70 45C52 22 32 30 32 45C32 60 52 68 70 45C88 22 108 30 108 45C108 60 88 68 70 45Z"
          stroke="currentColor"
          strokeWidth="1"
          opacity=".55"
        />
        <circle cx="70" cy="45" r="3.4" fill="currentColor" fillOpacity=".55" />
        <path d="M62 55C58 65 56 72 58 80M78 55C82 65 84 72 82 80" stroke="currentColor" strokeWidth=".9" opacity=".7" />
        <circle cx="58" cy="82" r="2" fill="currentColor" fillOpacity=".5" />
        <circle cx="82" cy="82" r="2" fill="currentColor" fillOpacity=".5" />
      </g>
    </svg>
  );
}

/** A quiet home tree with hanging temple bells. */
export function HomeTree({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 180 240" className={className} fill="none" aria-hidden="true">
      <g className="tree-sway">
        <path d="M90 232C86 198 84 166 92 138C98 118 110 104 122 92" stroke="currentColor" strokeWidth="1.3" opacity=".7" />
        <path d="M88 190C72 176 58 170 44 168M94 158C110 148 124 142 138 140M86 208C70 200 58 198 46 198" stroke="currentColor" strokeWidth="1" opacity=".55" />
        <path d="M90 232C86 220 78 214 68 210M90 232C94 220 102 214 112 210" stroke="currentColor" strokeWidth=".9" opacity=".5" />
        <path d="M122 92C110 70 118 52 134 44C138 62 134 80 122 92Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth=".9" />
        <path d="M122 92C136 78 150 78 160 88C150 100 136 102 122 92Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth=".9" />
        <path d="M94 126C80 108 84 88 96 78C106 92 106 110 94 126Z" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth=".9" />
        <path d="M94 126C80 122 70 128 66 140C80 142 90 136 94 126Z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth=".9" />
        <path d="M138 140C128 124 134 108 146 102C152 116 148 130 138 140Z" fill="currentColor" fillOpacity=".1" stroke="currentColor" strokeWidth=".9" />
        <g opacity=".7">
          <path d="M44 168V184M44 184H40L38 192H50L48 184H44Z" stroke="currentColor" strokeWidth=".9" />
          <circle cx="44" cy="194" r="1.4" fill="currentColor" />
          <path d="M138 140V156M138 156H134L132 164H144L142 156H138Z" stroke="currentColor" strokeWidth=".9" />
          <circle cx="138" cy="166" r="1.4" fill="currentColor" />
          <path d="M86 208V220M86 220H82L80 227H92L90 220H86Z" stroke="currentColor" strokeWidth=".8" />
        </g>
        <path d="M30 232H150" stroke="currentColor" strokeWidth="1" opacity=".45" />
        <path d="M54 232C62 226 78 224 90 224C102 224 118 226 126 232" stroke="currentColor" strokeWidth=".8" opacity=".4" />
      </g>
    </svg>
  );
}

/** Minimal Ganesh mark for the top of the invitation. */
export function GaneshMark({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 82C34 82 24 70 24 54C24 40 34 30 50 30C66 30 76 40 76 54C76 70 66 82 50 82Z" opacity=".9" />
        <path d="M24 50C12 42 8 54 16 64C20 68 24 66 26 62" />
        <path d="M76 50C88 42 92 54 84 64C80 68 76 66 74 62" />
        <path d="M50 78C50 88 44 94 36 94C32 94 30 90 32 86C36 90 42 86 42 78" />
        <path d="M42 74C38 80 40 86 44 88M58 74C62 80 60 86 56 88" opacity=".65" />
        <path d="M40 30L44 20L50 26L56 20L60 30" />
        <path d="M46 62C48 64 52 64 54 62" opacity=".7" />
        <path d="M30 86C38 82 62 82 70 86" opacity=".5" />
        <circle cx="42" cy="52" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="58" cy="52" r="1.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
