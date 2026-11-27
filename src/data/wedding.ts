/**
 * Single source of truth for the invitation.
 * Every visible string, date, link and image path lives here.
 * UI components contain no copy of their own.
 */

/** Change this one value to move the Pritibhoj (Dinner) to another day. */
const pritibhojDate = '2026-12-27';

const names = {
  groom: 'Abhishek Chaudhari',
  bride: 'Rutika Patil',
  groomFirst: 'Abhishek',
  brideFirst: 'Rutika',
  couple: 'Abhishek & Rutika',
  monogram: 'A & R',
} as const;

const family = {
  /** The invitation is extended by the bride's parents. */
  invitedBy: 'Ashok Patil & Vijaya Patil',
  brideParents: 'Ashok & Vijaya Patil',
  /** Editable groom's-parent placeholder. */
  groomParents: 'Rajendra & Priti Chaudhari',
  closingFamilies: 'Patil & Chaudhari',
} as const;

const venue = {
  name: 'Star Lawns, Bhusawal',
  city: 'Bhusawal',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Star%20Lawns%2C%20Bhusawal',
} as const;

const date = {
  display: '27 · 12 · 2026',
  day: '27',
  month: 'DEC',
  year: '2026',
  line: '27 · 12 · 2026 · Bhusawal',
} as const;

/** Formats a date-only value as e.g. "Sunday, 27 December 2026". */
function longDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}

export type EventIcon = 'turmeric' | 'kalash' | 'thali';

export type WeddingEvent = {
  id: 'haldi' | 'wedding' | 'pritibhoj';
  name: string;
  when: string;
  time: string;
  /** ISO local date-time with Asia/Kolkata offset. */
  start: string;
  end: string;
  icon: EventIcon;
};

const events: WeddingEvent[] = [
  {
    id: 'haldi',
    name: 'Haldi',
    when: 'Saturday, 26 December 2026',
    time: '4:00 PM',
    start: '2026-12-26T16:00:00+05:30',
    end: '2026-12-26T18:00:00+05:30',
    icon: 'turmeric',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    when: 'Sunday, 27 December 2026',
    time: '6:45 PM',
    start: '2026-12-27T18:45:00+05:30',
    end: '2026-12-27T20:45:00+05:30',
    icon: 'kalash',
  },
  {
    id: 'pritibhoj',
    name: 'Pritibhoj (Dinner)',
    when: longDate(pritibhojDate),
    time: '6:00 PM to 11:00 PM',
    start: `${pritibhojDate}T18:00:00+05:30`,
    end: `${pritibhojDate}T23:00:00+05:30`,
    icon: 'thali',
  },
];

const copy = {
  decorativeLine: 'Shree Ganesh',
  showDecorativeLine: true,
  opener: {
    eyebrow: 'A WEDDING INVITATION',
    sealHint: 'tap to reveal',
    skip: 'Skip',
    cardLine: 'Together with our families',
    cardNames: names.couple,
    cardDate: date.display,
    dateLine: date.line,
    altEnvelope: 'Cream embossed envelope with a maroon wax seal',
    altSeal: 'Open the wax seal',
  },
  hero: {
    eyebrow: 'TOGETHER · A BEAUTIFUL BEGINNING',
    names: names.couple,
    nameLines: [names.groomFirst, `& ${names.brideFirst}`],
    date: date.line,
    scroll: 'Scroll',
    alt: 'The groom’s feet in white churidar beside the bride’s feet in a red brocade saree',
  },
  invitation: {
    sectionEyebrow: 'THE INVITATION',
    eyebrow: 'CORDIAL INVITATION',
    welcome: 'Padharo Sa',
    salutation: 'Dear Beloved Guest,',
    blessing: 'With the blessings of our families',
    hosts: family.invitedBy,
    request: 'invite you to grace our royal wedding celebrations',
    bride: names.brideFirst,
    brideParents: `daughter of ${family.brideParents}`,
    with: 'with',
    groom: names.groomFirst,
    groomParents: `son of ${family.groomParents}`,
    dateLabels: { day: 'DATE', month: 'MONTH', year: 'YEAR' },
    dateValues: { day: date.day, month: date.month, year: date.year },
    altArch: 'Gold arch frame with the couple’s feet and rose petals',
  },
  celebrations: {
    eyebrow: 'THE CELEBRATIONS',
    title: 'The Celebrations',
    addToCalendar: 'Add to Calendar',
    altArt: 'Wedding aisle with peach drapes, flowers and warm light',
    iconAlt: {
      turmeric: 'Turmeric bowl illustration',
      kalash: 'Mandap and kalash illustration',
      thali: 'Thali illustration',
    } satisfies Record<EventIcon, string>,
  },
  calendar: {
    title: 'Add to calendar',
    close: 'Close',
    google: 'Google Calendar',
    apple: 'Apple / Outlook (.ics)',
    note: 'A reminder is set for one day before.',
    summarySuffix: `— ${names.couple}`,
    details: `${venue.name}. Reminder one day before.`,
    alarm: 'Tomorrow',
  },
  venue: {
    eyebrow: 'THE VENUE',
    name: venue.name,
    region: 'Bhusawal · Maharashtra',
    button: 'View Location',
    closingEyebrow: 'SEE YOU THERE',
    closing: "We can't wait to celebrate with you.",
    names: names.couple,
    footer: `With love, the ${family.closingFamilies} families`,
    altHands: 'The groom’s hand holding the bride’s mehendi hand beside a red and white rose garland',
    altAisle: 'Wedding aisle with peach drapes, flowers and warm light',
  },
  rsvp: {
    label: 'RSVP on WhatsApp',
    message: `Hello! We're delighted to celebrate the wedding of ${names.bride} and ${names.groom} on 27 December 2026 at ${venue.name}. Looking forward to it!`,
  },
  audio: {
    title: 'Kudmayi',
    on: 'Pause Kudmayi',
    off: 'Play Kudmayi',
    onState: 'On',
    offState: 'Off',
  },
} as const;

export const wedding = {
  language: 'en',
  timezone: 'Asia/Kolkata',
  pritibhojDate,
  names,
  family,
  venue,
  date,
  events,
  copy,
  images: {
    heroArch: '/images/hero-arch.webp',
    aisleDrapes: '/images/aisle-drapes.webp',
    handsGarland: '/images/hands-garland.webp',
    maroonPattern: '/images/maroon-pattern.webp',
    templeSkyline: '/images/temple-skyline.webp',
    cornerFlourish: '/images/corner-flourish.svg',
    lotusDivider: '/images/lotus-divider.svg',
    lotusWatermark: '/images/lotus-watermark.svg',
    ogCover: '/images/og-cover.webp',
  },
  /** Leave empty to hide the optional RSVP button. */
  rsvp: {
    number: '',
    message: copy.rsvp.message,
  },
  /** Kudmayi track supplied in public/audio; change the path to swap the song. */
  audio: {
    src: '/audio/kudmayi.mp3',
  },
};

export type WeddingConfig = typeof wedding;
