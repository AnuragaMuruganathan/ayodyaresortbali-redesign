export const SITE = "https://ayodyaresortbali.com";
export const BOOK = "https://booking.ayodyaresortbali.com/en/offers_promo?hotel=AYDY&adults=2&children=0";

export const NAV = [
  ["story", "Story"],
  ["rooms", "Rooms"],
  ["palace", "Palace"],
  ["dining", "Dining"],
  ["experiences", "Experiences"],
  ["pools", "Pools"],
  ["spa", "Spa"],
  ["weddings", "Weddings"],
  ["offers", "Offers"],
  ["visit", "Contact"],
] as const;

export const RELIEFS = [
  { id: "deer", title: "The Golden Deer", text: "A golden deer enchants Shinta in the forest. It is a trap set by Ravana." },
  { id: "deceptive", title: "The Deceptive Golden Deer", text: "Rama draws his bow, and the deer turns back into Ravana’s commander." },
  { id: "hanuman", title: "Hanuman’s Proof", text: "Hanuman finds Shinta captive and shows her Rama’s ring." },
  { id: "joyous", title: "A Joyous Reunion", text: "Rama defeats Ravana and finds Shinta again." },
  { id: "triumphant", title: "Triumphant Reunion", text: "They set out for home: Ayodhya, the kingdom we are named after." },
];

export const ROOMS = [
  { name: "Classic Deluxe", img: "room-deluxe", size: "48 sqm", bed: "2 twins or 1 king", view: "Garden or lagoon", text: "Balinese art and a private balcony.", href: "/rooms/deluxe/" },
  { name: "Classic Family", img: "room-family", size: "48 sqm", bed: "1 king and 1 sofa bed", view: "Garden or lagoon", text: "A marble bathroom and space for children.", href: "/rooms/classic-family-room/" },
  { name: "Classic Grande", img: "room-grande", size: "56 sqm", bed: "2 twins or 1 king", view: "Pool, garden or lagoon", text: "Teak floors, a sofa and a private balcony.", href: "/rooms/grande/" },
  { name: "Family Interconnecting", img: "room-inter", size: "48 sqm per room", bed: "1 king, 2 twins and sofa beds", view: "Garden or lagoon", text: "Two connected rooms, with mini tents and toys.", href: "/rooms/family-interconnecting-room/" },
];

export const PALACE = [
  { name: "Kausalya Villa", sqm: 225, text: "Pool, steps from the sea" },
  { name: "Mandavi Villa", sqm: 160, text: "Pool and bale" },
  { name: "Suites", sqm: 115, text: "Living area and balcony" },
  { name: "Palace Room", sqm: 56, text: "Garden view" },
];

/* Hours use a 24h clock that runs past midnight: 26 = 2 am. */
export const OUTLETS: { name: string; kind: string; img: string; hours: [number, number][]; open?: boolean; href: string }[] = [
  { name: "Waterfall", kind: "Indonesian & Balinese", img: "waterfall", hours: [[7, 11], [12, 17.5], [18, 23]], href: "/dining/waterfall/" },
  { name: "Ganesha Ek Sanskriti", kind: "Indian", img: "ganesha", hours: [[7, 22.5]], href: "/dining/ganesha-ek-sanskriti/" },
  { name: "Java Hut", kind: "Coffee & lounge", img: "javahut", hours: [[9, 23]], href: "/dining/java-hut/" },
  { name: "Ayodya Beach Club & Grill", kind: "Beachfront bar & grill", img: "beachclub", hours: [[11, 23]], href: "/dining/ayodya-beach-club-grill/" },
  { name: "Surfer’s Corner", kind: "Poolside cafe & bar", img: "surfers", hours: [[11, 22]], href: "/dining/surfers-corner/" },
  { name: "Genji", kind: "Teppanyaki & Japanese", img: "genji", hours: [[17, 22]], href: "/dining/genji/" },
  { name: "Soora", kind: "Speakeasy bar", img: "soora", hours: [[18, 26]], href: "/dining/soora/" },
  { name: "Balinese Theater", kind: "Dinner with Balinese dance", img: "theatre", hours: [[19, 22]], open: true, href: "/dining/balinese-theater/" },
];

export const EXPERIENCES = [
  { name: "Melukat", img: "melukat", text: "A sacred purification ceremony." },
  { name: "Megambel", img: "megambel", text: "Play the gamelan." },
  { name: "Balinese dance", img: "dance", text: "Poses, hands and eyes." },
  { name: "Canang sari", img: "canang", text: "Fold the daily flower offerings." },
  { name: "Leaf weaving", img: "weave", text: "Turn coconut leaves into hats." },
  { name: "Barong", img: "barong", text: "Dinner and dance after dark." },
  { name: "Koi feeding", img: "koi", text: "By the ponds, with the children." },
];

export const WATER = [
  { name: "Family pool", img: "pool-family", text: "70 metres, winding between the palms.", pos: "50% 50%" },
  { name: "Infinity pool", img: "pool-infinity", text: "1.6 metres deep, facing the horizon.", pos: "50% 50%" },
  { name: "Water slides", img: "slides", text: "With a splash pad, made for children.", pos: "50% 58%" },
  { name: "Mengiat Beach", img: "surf", text: "300 metres of white sand, and watersports.", pos: "50% 30%" },
];

export const VENUES = [
  { name: "Beach area", sqm: 4482 },
  { name: "Bali Garden", sqm: 600 },
  { name: "Balinese Theater", sqm: 582 },
  { name: "Samudra Room", sqm: 500 },
  { name: "Grand Ballroom", sqm: 481 },
];

export const OFFERS = [
  { name: "Long stay", text: "7 nights or more, airport transfers included", href: "/deals/long-stay-offers-min-7-nights/" },
  { name: "Advance purchase", text: "Lower rates when you book 60 days ahead", href: "/deals/advance-purchase/" },
  { name: "All inclusive", text: "All meals and drinks", href: "/deals/all-inclusive-package/" },
  { name: "Day pass", text: "Pools and beach for the day", href: "/deals/day-pass/" },
  { name: "Lobster lover", text: "Fresh from the Java Sea", href: "/deals/lobster-lover/" },
];
