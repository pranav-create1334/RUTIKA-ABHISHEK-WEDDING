import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../data/wedding';
import { whatsappUrl } from '../lib/calendar';
import { ArrowRight, VenuePin } from './LineIcons';
import { GoldRule, LotusWatermark } from './Ornaments';
import { PaperPanel } from './PaperPanel';
import {
  Diya,
  HomeTree,
  KalashCoconut,
  MangoToran,
  MarigoldString,
  SacredFire,
  WeddingKnot,
} from './WeddingMotifs';

const c = wedding.copy.venue;
const EASE = [0.22, 1, 0.36, 1] as const;

export function VenueClose() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const toranY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const garlandY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const treeY = useTransform(scrollYProgress, [0, 1], [16, -22]);
  const fireY = useTransform(scrollYProgress, [0, 1], [8, -6]);
  const diyaY = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section
      ref={ref}
      data-testid="venue"
      className="relative flex min-h-[205svh] flex-col bg-cream"
    >
      <div className="maroon-pattern relative flex min-h-[80svh] items-center px-5 py-20 lg:px-14 lg:py-28">
        <div className="pointer-events-none absolute inset-0 bg-maroon-dark/15" aria-hidden="true" />
        <m.div
          className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
          style={reduced ? undefined : { y: toranY }}
        >
          <MangoToran className="toran-sway h-16 w-full text-gold-light opacity-55 sm:h-20" />
        </m.div>
        <m.div
          className="pointer-events-none absolute -left-2 top-28 z-[2] hidden w-14 text-gold-light opacity-55 lg:block"
          style={reduced ? undefined : { y: garlandY }}
        >
          <MarigoldString className="garland-sway h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute -right-2 top-28 z-[2] hidden w-14 -scale-x-100 text-gold-light opacity-55 lg:block"
          style={reduced ? undefined : { y: garlandY }}
        >
          <MarigoldString className="garland-sway h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute -bottom-2 -left-6 z-[2] block w-28 text-gold-light opacity-20 sm:w-36 sm:opacity-25 lg:-bottom-4 lg:-left-10 lg:w-48 lg:opacity-30"
          style={reduced ? undefined : { y: treeY }}
        >
          <HomeTree className="tree-sway h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute -bottom-2 -right-6 z-[2] block w-28 -scale-x-100 text-gold-light opacity-20 sm:w-36 sm:opacity-25 lg:-bottom-4 lg:-right-10 lg:w-48 lg:opacity-30"
          style={reduced ? undefined : { y: treeY }}
        >
          <HomeTree className="tree-sway h-auto w-full" />
        </m.div>
        <img
          src={wedding.images.templeSkyline}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-35"
        />
        <LotusWatermark className="absolute -left-28 bottom-0 hidden w-[440px] opacity-[0.05] lg:block" />
        <div className="relative z-10 mx-auto w-full max-w-content">
          <m.div
            className="mx-auto mb-4 block w-12 text-gold-light/85 sm:mb-5 sm:w-16"
            style={reduced ? undefined : { y: fireY }}
          >
            <KalashCoconut className="h-auto w-full" />
          </m.div>
          <PaperPanel className="relative mx-auto max-w-[880px] px-8 py-14 text-center sm:px-14 lg:py-16">
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-12 w-12 opacity-70 sm:h-16 sm:w-16"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-12 w-12 -scale-x-100 opacity-70 sm:h-16 sm:w-16"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-12 w-12 -scale-y-100 opacity-55 sm:h-16 sm:w-16"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-12 w-12 -scale-100 opacity-55 sm:h-16 sm:w-16"
            />

            <m.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-ivory/55 text-maroon shadow-[inset_0_0_0_4px_rgba(251,243,226,.55)]">
                <VenuePin className="h-6 w-6" />
              </span>
              <p className="caps mt-4 text-[10px] text-charcoal/75">{c.eyebrow}</p>
              <img
                src={wedding.images.lotusDivider}
                alt=""
                aria-hidden="true"
                className="mx-auto mt-4 w-40 opacity-90 sm:w-48"
              />
              <h2 className="mt-5 text-balance font-display text-[30px] italic leading-tight text-maroon sm:text-[46px]">
                {c.name}
              </h2>
              <p className="caps mt-3 text-[10px] text-charcoal/70">{c.region}</p>
              <a
                href={wedding.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="view-location"
                className="group mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-8 text-[10px] uppercase tracking-[0.22em] text-cream shadow-[0_16px_30px_-16px_rgba(74,10,32,.9)] ring-1 ring-gold/0 transition-[transform,box-shadow,ring-color] duration-300 hover:scale-[1.02] hover:ring-gold/50"
              >
                {c.button}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </m.div>
          </PaperPanel>
        </div>
      </div>

      <div className="relative">
        <div className="photo-grain relative h-[68svh] min-h-[420px] overflow-hidden">
          <m.div
            className="absolute inset-x-0 -top-[3%] h-[106%]"
            style={reduced ? undefined : { y: photoY }}
          >
            <img
              src={wedding.images.handsGarland}
              alt={c.altHands}
              width="900"
              height="1355"
              loading="lazy"
              decoding="async"
              className="ken-burns h-full w-full object-cover object-center"
            />
          </m.div>
          <div className="pointer-events-none absolute inset-0 bg-maroon-dark/10" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/45" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 hands-fade" aria-hidden="true" />
        </div>

        <div className="relative z-10 mx-auto -mt-24 flex min-h-[70svh] w-full max-w-content flex-col justify-center px-5 pb-20 text-center lg:-mt-32 lg:pb-24">
          <m.div
            initial={reduced ? undefined : { opacity: 0, y: 22 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <m.div
              className="mb-2 flex items-center justify-center gap-4"
              style={reduced ? undefined : { y: fireY }}
            >
              <SacredFire className="h-12 w-12 text-maroon" />
              <WeddingKnot className="h-8 w-12 text-gold" />
            </m.div>
            <p className="caps text-[10px] text-charcoal/80">{c.closingEyebrow}</p>
            <p className="mt-4 text-balance font-display text-[26px] italic leading-snug text-charcoal sm:text-[31px]">
              {c.closing}
            </p>
            <GoldRule className="mx-auto mt-4 w-20" shimmer={false} />
            <p className="name-script mt-3 text-[58px] leading-[0.95] text-maroon sm:text-[68px]">
              {c.names}
            </p>

            {wedding.rsvp.number && (
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="rsvp"
                className="caps mt-7 inline-flex min-h-[44px] items-center border-b border-gold/70 px-1 text-[10px] text-maroon"
              >
                {wedding.copy.rsvp.label}
              </a>
            )}

            <div className="mx-auto mt-9 h-px w-20 bg-gold/60" aria-hidden="true" />
            <p className="caps mt-6 text-[10px] leading-relaxed text-charcoal/80">{c.footer}</p>
          </m.div>
        </div>
      </div>

      <div className="maroon-pattern relative flex h-24 items-center justify-center border-t border-gold/50">
        <m.div
          className="pointer-events-none absolute bottom-1 left-6 w-9 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute bottom-1 right-6 w-9 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <div className="text-center">
          <p className="name-script text-[31px] leading-none text-cream">{wedding.names.monogram}</p>
          <span className="mx-auto my-2 block h-1 w-1 rotate-45 border border-gold/60" aria-hidden="true" />
          <p className="caps text-[9px] text-cream/75">{wedding.date.display}</p>
        </div>
      </div>
    </section>
  );
}
