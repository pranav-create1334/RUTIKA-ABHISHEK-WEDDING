import { useState } from 'react';
import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { wedding } from '../data/wedding';
import { Monogram } from './Monogram';

const c = wedding.copy.brand;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 96);
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled
          ? 'border-b border-gold/25 bg-maroon-dark/95 shadow-[0_14px_40px_-24px_rgba(26,4,12,.9)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
      data-testid="site-header"
    >
      <m.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-gold/40 via-gold-light to-gold/40"
        style={reduced ? undefined : { scaleX: progress }}
        aria-hidden="true"
      />

      <div className="mx-auto flex h-[66px] w-full max-w-content items-center justify-between gap-4 px-5 sm:h-[74px] sm:px-8 lg:px-14">
        <a
          href="#top"
          aria-label={c.home}
          className="group flex min-h-[44px] items-center gap-3"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/45 bg-maroon/40 text-gold-light shadow-[inset_0_0_0_3px_rgba(246,231,200,.06)] transition-colors duration-300 group-hover:border-gold-light sm:h-11 sm:w-11">
            <Monogram className="h-7 w-8 sm:h-8 sm:w-9" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="name-script text-[22px] text-cream sm:text-[25px]">{c.names}</span>
            <span className="caps mt-1 text-[8px] font-semibold tracking-[0.24em] text-cream/70 sm:text-[9px]">
              {c.date}
            </span>
          </span>
        </a>

        <p className="hidden caps text-[10px] font-semibold tracking-[0.24em] text-cream/70 md:block">
          {c.label} · {wedding.venue.city}
        </p>
      </div>
    </header>
  );
}
