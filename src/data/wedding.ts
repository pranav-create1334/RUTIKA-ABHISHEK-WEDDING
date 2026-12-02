/**
 * Single source of truth for the invitation.
 * Every visible string, date, link and image path lives here.
 * UI components contain no copy of their own.
 */

/** Change this one value to move the Pritibhoj (Dinner) to another day. */
const pritibhojDate = '2027-01-03';

const names = {
  groom: 'Aatharva Thadi',
  bride: 'Radhika Mishra',
  groomFirst: 'Aatharva',
  brideFirst: 'Radhika',
  couple: 'Aatharva & Radhika',
  monogram: 'AR',
} as const;

const family = {
  /** The invitation is extended by the bride's parents. */
  invitedBy: 'Mishra & Thadi',
  brideParents: 'Krushna & Kajal Mishra',
  /** Editable groom's-parent placeholder. */
  groomParents: 'Sangharsh & Priti Thadi',
  closingFamilies: 'Mishra & Thadi',
} as const;

const venue = {
  name: 'Adhav Patil Lawns, Ahilyanagar',
  city: 'Ahilyanagar',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Adhav%20Patil%20Lawns%2C%20Ahilyanagar',
} as const;

const date = {
  display: '03 · 01 · 2027',
  day: '03',
  month: 'JAN',
  year: '2027',
  line: '03 · 01 · 2027 · Ahilyanagar',
} as const;

/** Formats a date-only value as e.g. "Sunday, 3 January 2027". */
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
    when: 'Saturday, 2 January 2027',
    time: '4:00 PM',
    start: '2027-01-02T16:00:00+05:30',
    end: '2027-01-02T18:00:00+05:30',
    icon: 'turmeric',
  },
  {
    id: 'wedding',
    name: 'Wedding',
    when: 'Sunday, 3 January 2027',
    time: '6:45 PM',
    start: '2027-01-03T18:45:00+05:30',
    end: '2027-01-03T20:45:00+05:30',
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
  brand: {
    mark: names.monogram,
    names: names.couple,
    date: date.display,
    label: 'The wedding of',
    home: 'Back to the beginning',
  },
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
    kicker: 'THE WEDDING OF',
    names: names.couple,
    nameLines: [names.groomFirst, `& ${names.brideFirst}`],
    date: date.line,
    venue: venue.name,
    scroll: 'Scroll to unfold',
    alt: 'A flower-laden sunset mandap beside the sea, with a petal-strewn aisle',
  },
  union: {
    eyebrow: 'THE SACRED UNION',
    title: 'With every step, a promise',
    quote:
      'As two families become one, we invite you to witness the vows that begin forever.',
    when: `${events[1].when} · ${events[1].time}`,
    where: venue.name,
    caption: 'The mandap · Adhav Patil Lawns, Ahilyanagar',
    imageLabel: 'THE MANDAP',
    imageIndex: '01',
    alt: 'The bride’s jewelled feet and the groom’s bare feet beside a brass lamp and a rangoli',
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
    altKalash: 'A brass kalash overflowing with wheat, flowers and banana leaves',
    note: 'A celebration of love, family and tradition',
    sideTitle: 'Shubh Vivah',
  },
  celebrations: {
    eyebrow: 'THE CELEBRATIONS',
    title: 'The Celebrations',
    intro: 'Three moments, one unforgettable beginning.',
    addToCalendar: 'Add to Calendar',
    altArt: 'A warm wedding reception stage with fairy lights, plants and a guitar',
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
    region: 'Ahilyanagar · Maharashtra',
    button: 'View Location',
    closingEyebrow: 'SEE YOU THERE',
    closing: "We can't wait to celebrate with you.",
    names: names.couple,
    footer: `With love, the ${family.closingFamilies} families`,
    altHands: 'The groom’s hand holding the bride’s mehendi hand beside a red and white rose garland',
    altAisle: 'Wedding aisle with peach drapes, flowers and warm light',
    altLamp: 'A tall brass lamp and jasmine garlands against a warm peach wall',
    invite: 'Join us beneath the warm glow of lamps, jasmine and fairy lights.',
  },
  closing: {
    eyebrow: 'SEE YOU THERE',
    line: "We can't wait to celebrate with you.",
    note: 'Your presence is the blessing we cherish most.',
    alt: 'Rose petals and glowing brass diyas on a soft pink backdrop',
  },
  rsvp: {
    label: 'RSVP on WhatsApp',
    message: `Hello! We're delighted to celebrate the wedding of ${names.bride} and ${names.groom} on 3 January 2027 at ${venue.name}. Looking forward to it!`,
  },
  credit: {
    prefix: 'Designed with',
    suffix: 'by',
    label: 'aaiyeji.in',
    href: 'https://aaiyeji.in',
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
    sunsetMandap: '/images/sunset-mandap.jpg',
    kalashDecor: '/images/kalash-decor.jpg',
    receptionStage: '/images/reception-stage.jpg',
    ceremonialFeet: '/images/ceremonial-feet.jpg',
    jasmineLamp: '/images/jasmine-lamp.jpg',
    rosePetals: '/images/rose-petals.jpg',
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
