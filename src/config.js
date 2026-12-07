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

  // `grandparents` (with `grandRelation`) and `city` are optional lines under the parents.
  families: [
    {
      side: "The Bride",
      name: "Anjali",
      relation: "Daughter of",
      parents: "Shri Hardik Vadilal Thakkar & Smt. Rekhaben Thakkar",
      city: "Ahmedabad",
    },
    {
      side: "The Groom",
      name: "Dipen",
      relation: "Son of",
      parents: "Late Shri Bhaveshbhai Lalchandbhai Raithatha & Smt. Aartiben Raithatha",
      city: "Rajkot",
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
  // `art`: watercolour illustration — mandvo | haldi | sangeet | wedding (src/assets/events)
  // `swatches`: dress-code colour dots
  // All times, and the 25 Jan date for Janoi / Haldi & Mehendi, are placeholders — confirm before sharing.
  events: [
    { name: "Janoi", icon: "puja", art: "mandvo", start: "2027-01-25T08:00:00+05:30", hours: 3, venue: "gandhi", note: "Yagnopavit sanskar of Shrey, the bride's brother" },
    { name: "Haldi & Mehendi", icon: "haldi", art: "haldi", start: "2027-01-25T12:00:00+05:30", hours: 4, venue: "gandhi", note: "" },
    { name: "Sangeet & Garba", icon: "sangeet", art: "sangeet", start: "2027-01-25T19:00:00+05:30", hours: 4, venue: "gandhi", note: "" },
    { name: "Wedding", icon: "wedding", art: "wedding", start: "2027-01-26T19:00:00+05:30", hours: 5, venue: "viva", note: "", main: true },
  ],

  // How guests reveal the wedding date: "scratch" | "curtain" | "lotus" | "knot" | "mehendi"
  // (preview any with ?reveal=lotus in the URL)
  dateReveal: "scratch",

  // Guests' blessings open in WhatsApp addressed to the number in the WISHES_WHATSAPP env variable
  // (.env.local locally, Project Settings on Vercel). Kept out of the code on purpose.

  signoff: "The Thakkar Family",

  music: {
    // Put your MP3 in /public/music/ and set e.g. "/music/song.mp3".
    // While null, the site has no music and no music button.
    src: "/music/vela-milan-ni.m4a",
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
