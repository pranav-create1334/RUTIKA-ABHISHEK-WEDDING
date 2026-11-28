import { useEffect, useState } from 'react';
import { domAnimation, LazyMotion, m, useReducedMotion } from 'framer-motion';
import { wedding, type WeddingEvent } from './data/wedding';
import { AddToCalendarSheet } from './components/AddToCalendarSheet';
import { AudioToggle } from './components/AudioToggle';
import { Celebrations } from './components/Celebrations';
import { FlowerField } from './components/FlowerField';
import { Hero } from './components/Hero';
import { Invitation } from './components/Invitation';
import { SiteHeader } from './components/SiteHeader';
import { Union } from './components/Union';
import { VenueClose } from './components/VenueClose';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Site() {
  const [activeEvent, setActiveEvent] = useState<WeddingEvent | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = activeEvent ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeEvent]);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ duration: 1, ease: EASE }}
      >
        <SiteHeader />
        <FlowerField />
        <div id="top" />
        <Hero />
        <Invitation />
        <Union />
        <Celebrations onAddToCalendar={setActiveEvent} />
        <VenueClose />
        {wedding.audio.src && <AudioToggle />}
        <AddToCalendarSheet event={activeEvent} onClose={() => setActiveEvent(null)} />
      </m.div>
    </LazyMotion>
  );
}
