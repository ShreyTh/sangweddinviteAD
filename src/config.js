/*
  ✏️  Edit all wedding details here.
  Dates use ISO format with India's time offset, e.g. "2027-01-26T10:30:00+05:30".
*/
const details = {
  bride: "Anjali",
  groom: "Dipen",
  blessing: "॥ Jay Shree Swaminarayan ॥",
  doorBlessings: ["॥ Shreeji Bapa ॥", "॥ Swami Bapa ॥"],

  // Shown under the murti image. Words between *asterisks* are highlighted.
  invocation:
    "With the divine blessings of *Lord Shree Swaminarayan* and *Jeevanpran Swamibapa*, we joyfully invite you to celebrate the wedding of",

  families: [
    {
      side: "The Bride",
      name: "Anjali",
      relation: "Daughter of",
      // placeholder — replace with real names
      parents: "Mrs. & Mr. Rajesh Thakkar",
      grandRelation: "Granddaughter of",
      grandparents: "Smt. & Shri Ramanlal Thakkar",
    },
    {
      side: "The Groom",
      name: "Dipen",
      relation: "Son of",
      // placeholder — replace with real names
      parents: "Mrs. & Mr. Mahesh Shah",
      grandRelation: "Grandson of",
      grandparents: "Smt. & Shri Kantilal Shah",
    },
  ],
  message: "Your presence and blessings will make this celebration complete.",

  city: "Ahmedabad, Gujarat",
  // Venues shown in "The Venue" section; events point at one with `venue: "<key>"`.
  // `mapQuery` is what Google Maps searches for.
  venues: {
    viva: {
      name: "Viva Farm",
      address: "Sardar Patel Ring Road, Hathijan, Ahmedabad, Gujarat 382445",
      mapQuery: "Viva Farm, Hathijan, Sardar Patel Ring Road, Vinzol, Ahmedabad, Gujarat 382445",
    },
    gandhi: {
      name: "Gandhi Farm",
      address: "Ring Road, near Gamdi Gam, Ahmedabad, Gujarat 382435",
      mapQuery: "Gandhi Farm, Gamdi, Daskroi, Ahmedabad, Gujarat 382435",
    },
  },

  // `main: true` marks the wedding itself (used for the countdown and the hero date).
  // `icon`: mehendi | haldi | sangeet | wedding | reception | puja
  // `venue`: key from `venues` above, or `place` for anywhere else
  // `swatches`: dress-code colour dots
  // All times, and the 25 Jan date for Janoi / Haldi & Mehendi, are placeholders — confirm before sharing.
  events: [
    { name: "Janoi", icon: "puja", start: "2027-01-25T08:00:00+05:30", hours: 3, venue: "gandhi", note: "Yagnopavit sanskar of Shrey, the bride's brother" },
    { name: "Haldi & Mehendi", icon: "haldi", start: "2027-01-25T12:00:00+05:30", hours: 4, venue: "gandhi", note: "" },
    { name: "Sangeet & Garba", icon: "sangeet", start: "2027-01-25T19:00:00+05:30", hours: 4, venue: "gandhi", note: "" },
    { name: "Wedding", icon: "wedding", start: "2027-01-26T19:00:00+05:30", hours: 5, venue: "viva", note: "", main: true },
  ],

  // How guests reveal the wedding date: "curtain" | "lotus" | "knot" | "mehendi"
  // (preview any with ?reveal=lotus in the URL)
  dateReveal: "curtain",

  // Guests' blessings open in WhatsApp addressed to this number
  // (country code + number, digits only, e.g. "919876543210"). Leave empty to let them pick a chat.
  blessingsWhatsApp: "",

  signoff: "The Thakkar Family",

  music: {
    // Put your MP3 in /public/music/ and set e.g. "/music/song.mp3".
    // While null, the site has no music and no music button.
    src: "/music/sajna.mp3",
  },
};

// Which site is being built: "full" (every event) or "wedding" (the wedding ceremony only).
// `npm run dev:wedding` / `npm run build:wedding` set it through .env.wedding.
export const edition = import.meta.env.VITE_EDITION === "wedding" ? "wedding" : "full";

const events = edition === "wedding" ? details.events.filter((e) => e.main) : details.events;
const usedVenues = new Set(events.map((e) => e.venue));

export const wedding = {
  ...details,
  events,
  venues: Object.fromEntries(Object.entries(details.venues).filter(([key]) => usedVenues.has(key))),
};
