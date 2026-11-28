import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { wedding } from '../data/wedding';
import { whatsappUrl } from '../lib/calendar';
import { ArrowRight, VenuePin } from './LineIcons';
import { GoldRule, LotusWatermark, MonogramSeal } from './Ornaments';
import { PaperPanel } from './PaperPanel';
import { Monogram } from './Monogram';
import { Diya, KalashCoconut, MangoToran } from './WeddingMotifs';

const v = wedding.copy.venue;
const closing = wedding.copy.closing;
const credit = wedding.copy.credit;
const EASE = [0.22, 1, 0.36, 1] as const;

const STAGGER: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const RISE: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function VenueClose() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const venueY = useTransform(scrollYProgress, [0, 0.5], ['-4%', '4%']);
  const closingY = useTransform(scrollYProgress, [0.45, 1], ['-4%', '4%']);
  const toranY = useTransform(scrollYProgress, [0, 0.45], [0, -18]);
  const diyaY = useTransform(scrollYProgress, [0.5, 1], [0, 12]);

  return (
    <section ref={ref} data-testid="venue" className="relative bg-cream">
      {/* ------------------------------------------------------------ VENUE */}
      <div className="relative flex min-h-[108svh] flex-col justify-center overflow-hidden px-5 pb-16 pt-[96px] lg:min-h-[100svh] lg:px-14 lg:py-28">
        <m.div
          className="absolute inset-x-0 -top-[5%] h-[110%] will-change-transform"
          style={reduced ? undefined : { y: venueY }}
        >
          <img
            src={wedding.images.jasmineLamp}
            alt={v.altLamp}
            width="1500"
            height="1500"
            loading="lazy"
            decoding="async"
            data-testid="venue-photo"
            className="h-full w-full object-cover object-[72%_55%] lg:object-center"
          />
        </m.div>
        <div className="pointer-events-none absolute inset-0 venue-veil" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 vignette opacity-35" aria-hidden="true" />

        <m.div
          className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
          style={reduced ? undefined : { y: toranY }}
        >
          <MangoToran className="toran-sway h-14 w-full text-gold-light opacity-50 sm:h-20" />
        </m.div>
        <LotusWatermark className="absolute -left-28 bottom-0 hidden w-[440px] opacity-[0.06] lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-content">
          <div className="mb-5 flex flex-col items-center gap-3 lg:hidden">
            <Monogram className="h-14 w-16 text-gold-light drop-shadow-[0_2px_10px_rgba(26,4,12,.5)]" />
            <p className="caps text-[10px] font-semibold tracking-[0.26em] text-cream/95">
              {v.eyebrow}
            </p>
            <GoldRule className="w-20" />
          </div>

          <div className="relative mx-auto mb-5 w-full max-w-[350px] overflow-hidden rounded-t-[999px] border border-gold/55 bg-maroon-dark/30 p-[2px] shadow-[0_24px_60px_-30px_rgba(26,4,12,.9)] lg:hidden">
            <img
              src={wedding.images.jasmineLamp}
              alt=""
              aria-hidden="true"
              width="1500"
              height="1500"
              loading="lazy"
              decoding="async"
              className="h-[27svh] w-full rounded-t-[999px] object-cover object-[70%_62%]"
            />
          </div>

          <m.div
            className="mx-auto mb-5 flex w-12 justify-center text-gold-light/90 sm:mb-6 sm:w-14"
            initial={reduced ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <KalashCoconut className="h-auto w-full" />
          </m.div>

          <m.div
            initial={reduced ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="mx-auto max-w-[540px] lg:mx-0"
          >
            <PaperPanel className="relative overflow-hidden px-7 py-10 text-center shadow-[0_40px_100px_-42px_rgba(26,4,12,.95)] sm:px-12 sm:py-14 lg:text-left">
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <img
                src={wedding.images.cornerFlourish}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-12 w-12 opacity-65 sm:h-16 sm:w-16"
              />
              <img
                src={wedding.images.cornerFlourish}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-12 w-12 -scale-100 opacity-65 sm:h-16 sm:w-16"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-3 lg:justify-start">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-ivory/65 text-maroon shadow-[inset_0_0_0_4px_rgba(251,243,226,.55)]">
                    <VenuePin className="h-5 w-5" />
                  </span>
                  <p className="caps text-[11px] font-semibold tracking-[0.24em] text-charcoal/85">
                    {v.eyebrow}
                  </p>
                </div>

                <img
                  src={wedding.images.lotusDivider}
                  alt=""
                  aria-hidden="true"
                  className="mx-auto mt-4 w-40 opacity-90 lg:mx-0"
                />
                <h2 className="mt-4 text-balance font-display text-[31px] italic leading-tight text-maroon sm:text-[44px]">
                  {v.name}
                </h2>
                <p className="caps mt-2 text-[11px] font-semibold text-charcoal/85 sm:text-[12px]">
                  {v.region}
                </p>
                <p className="mx-auto mt-4 max-w-[360px] text-[14px] font-medium leading-relaxed text-charcoal/90 lg:mx-0 sm:text-[15px]">
                  {v.invite}
                </p>
                <GoldRule className="mx-auto mt-6 w-24 lg:mx-0" />
                <a
                  href={wedding.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="view-location"
                  className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream shadow-[0_16px_30px_-16px_rgba(74,10,32,.9)] ring-1 ring-gold/0 transition-[transform,box-shadow,ring-color] duration-300 hover:scale-[1.02] hover:ring-gold/50"
                >
                  {v.button}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </PaperPanel>
          </m.div>

          <m.p
            className="mx-auto mt-8 max-w-[430px] text-center text-[12px] font-medium italic leading-relaxed text-cream/90 lg:mx-0 lg:text-left"
            initial={reduced ? undefined : { opacity: 0 }}
            whileInView={reduced ? undefined : { opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {closing.note}
          </m.p>
        </div>
      </div>

      {/* ---------------------------------------------------------- CLOSING */}
      <div
        data-testid="closing"
        className="relative flex min-h-[105svh] flex-col items-center justify-center overflow-hidden px-5 py-24 lg:min-h-[100svh] lg:px-14 lg:py-28"
      >
        <m.div
          className="absolute inset-x-0 -top-[5%] h-[110%] will-change-transform"
          style={reduced ? undefined : { y: closingY }}
        >
          <img
            src={wedding.images.rosePetals}
            alt={closing.alt}
            width="1500"
            height="1500"
            loading="lazy"
            decoding="async"
            data-testid="closing-photo"
            className="h-full w-full object-cover object-center"
          />
        </m.div>
        <div className="pointer-events-none absolute inset-0 closing-veil" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 closing-glow" aria-hidden="true" />

        <m.div
          className="pointer-events-none absolute bottom-4 left-6 w-10 text-gold/80 sm:bottom-6 sm:left-10 sm:w-12"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="flame-flicker h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute bottom-4 right-6 w-10 -scale-x-100 text-gold/80 sm:bottom-6 sm:right-10 sm:w-12"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="flame-flicker h-auto w-full" />
        </m.div>

        <m.div
          variants={STAGGER}
          initial={reduced ? undefined : 'hidden'}
          whileInView={reduced ? undefined : 'show'}
          viewport={{ once: true, amount: 0.25 }}
          className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center text-center"
        >
          <m.div variants={RISE} className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-maroon/35 sm:w-12" aria-hidden="true" />
            <MonogramSeal className="scale-90 sm:scale-100" />
            <span className="h-px w-8 bg-maroon/35 sm:w-12" aria-hidden="true" />
          </m.div>

          <m.p
            variants={RISE}
            className="caps text-[12px] font-semibold tracking-[0.28em] text-maroon sm:text-[14px]"
          >
            {closing.eyebrow}
          </m.p>

          <m.p
            variants={RISE}
            className="mt-4 text-balance font-display text-[30px] font-medium italic leading-snug text-charcoal sm:text-[42px]"
          >
            {closing.line}
          </m.p>

          <m.div variants={RISE} className="mt-5 w-full">
            <GoldRule className="mx-auto w-24" shimmer={false} />
            <p className="name-script mt-3 text-[clamp(58px,12vw,90px)] leading-[0.92] text-maroon drop-shadow-[0_2px_18px_rgba(246,231,200,.5)]">
              {v.names}
            </p>
            <p className="caps mt-4 text-[11px] font-semibold tracking-[0.2em] text-charcoal/85 sm:text-[12px]">
              {wedding.date.display} · {wedding.venue.city}
            </p>
          </m.div>

          <m.p
            variants={RISE}
            className="mt-5 max-w-[430px] text-[14px] font-medium leading-relaxed text-charcoal/85 sm:text-[15px]"
          >
            {closing.note}
          </m.p>

          {wedding.rsvp.number && (
            <m.a
              variants={RISE}
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="rsvp"
              className="caps mt-7 inline-flex min-h-[44px] items-center border-b border-gold/70 px-1 text-[12px] font-semibold text-maroon"
            >
              {wedding.copy.rsvp.label}
            </m.a>
          )}

          <m.div variants={RISE} className="mt-9 flex flex-col items-center">
            <Monogram className="h-14 w-16 text-maroon/80" />
            <div className="mt-3 h-px w-20 bg-gold/60" aria-hidden="true" />
            <p className="caps mt-5 text-[11px] font-semibold leading-relaxed text-charcoal/90 sm:text-[12px]">
              {v.footer}
            </p>
          </m.div>
        </m.div>
      </div>

      {/* ----------------------------------------------------------- FOOTER */}
      <footer className="maroon-pattern relative overflow-hidden border-t border-gold/50 px-6 py-8 sm:py-10">
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
          aria-hidden="true"
        />
        <m.div
          className="pointer-events-none absolute bottom-1 left-6 w-9 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute bottom-1 right-6 w-9 -scale-x-100 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <div className="relative z-10 mx-auto flex max-w-content flex-col items-center text-center">
          <Monogram className="h-11 w-12 text-gold-light" />
          <span className="mx-auto my-2 block h-1 w-1 rotate-45 border border-gold/60" aria-hidden="true" />
          <p className="caps text-[10px] font-semibold tracking-[0.22em] text-cream/90 sm:text-[11px]">
            {wedding.date.display} · {wedding.venue.city}
          </p>
          <span className="mt-4 h-px w-20 bg-gold/35" aria-hidden="true" />
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11px] font-medium tracking-[0.03em] text-cream/70 sm:text-[12px]">
            <span>{credit.prefix}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-red-500">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{credit.suffix}</span>
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-light underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              {credit.label}
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
