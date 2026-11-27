import { DEFAULT_ORDER } from "./sections";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the bride first: "Cath & Gener"
  groom: "Gener",
  bride: "Cath",
  groomFull: "Gener", // TODO: full names for the invitation card
  brideFull: "Cath",
  monogram: ["C", "G"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  hashtag: "#CATHchuredbyGENER",

  // ISO date with Philippine timezone offset (+08:00) — ceremony start
  dateISO: "2027-01-17T12:30:00+08:00",
  dateLabel: "January 17, 2027",

  meta: {
    title: "Cath & Gener · January 17, 2027",
    description: "You are cordially invited to celebrate the wedding of Cath & Gener on January 17, 2027 at St. Therese of the Child Jesus Parish, Lipa City.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200×630) — made from public/monogram/LinkPreview.png
    image: "/og/link-preview.jpg",
  },

  // Background music. TikTok links can't be played directly — save the song as an mp3
  // in /public/music and set e.g. "/music/song.mp3". Source: https://vt.tiktok.com/ZSpDoaxwU/
  music: "/audio/WALONG%20BILYON%20-%20TJ%20Monterde%20(Wedding%20Version)%20(1)%20(mp3cut.net).mp3", // "Walong Bilyon (Wedding Version)" — TJ Monterde; loops after the envelope opens

  ceremony: {
    label: "Ceremony",
    name: "St. Therese of the Child Jesus Parish",
    address: "Santo Tomas-Lipa Rd, Talisay, Lipa City, 4217 Batangas, Philippines",
    time: "12:30 PM",
    image: "ceremony",
    images: ["/images/details/ceremony.jpg", "/images/details/ceremony2.jpg", "/images/details/ceremony3.png"] as string[],
    mapUrl: "https://maps.app.goo.gl/YEJnsqiBcKgKbgqx8",
  },
  reception: {
    label: "Reception",
    name: "RML Garden Resort and Pavilion",
    address: "Lipa City, Batangas, Philippines",
    time: "Immediately follows the ceremony",
    image: "reception",
    images: ["/images/details/reception.png", "/images/details/reception2.png", "/images/details/reception3.jpg"] as string[],
    mapUrl: "https://maps.app.goo.gl/Mps1cFuqhrH9KUAj8",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "https://youtu.be/nH8F-T9XVC4?si=H54xaErzBrUi-nN7",
    thumbnail: "/images/landscape/couples%20(14).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "How it all began",
    title: "Our Love Story",
    intro: "Every love story is beautiful, but ours is our favorite. Here are a few of the chapters that led us to forever.",
    chapters: [
      { when: "Once upon a time", title: "The Day We Met", image: "/images/portrait/couples%20(17).webp",
        text: "It began on an ordinary day that turned out to be anything but. A simple hello, a shared laugh, and a conversation that neither of us wanted to end." },
      { when: "Not long after", title: "Our First Date", image: "/images/portrait/couples%20(19).webp",
        text: "Nervous smiles, good food and hours that felt like minutes. By the end of the night we both knew this was the start of something special." },
      { when: "Through the years", title: "Growing Together", image: "/images/portrait/couples%20(20).webp",
        text: "Adventures and quiet days, challenges and celebrations — through every season we learned that home is wherever we are together." },
      { when: "One unforgettable day", title: "The Question", image: "/images/portrait/couples%20(25).webp",
        text: "With a full heart and a little trembling, one question was asked — and the answer was the easiest “yes” ever spoken." },
      { when: "January 17, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(27).webp",
        text: "Now we begin our greatest chapter yet, and we would love for you to be there as we say “I do.”" },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "12:30 PM", label: "Wedding Ceremony", note: "Parish of St. Therese of the Child Jesus" },
    { time: "2:00 PM", label: "Photo Session" },
    { time: "3:00 PM", label: "Cocktail Hour", note: "RML Garden Resort and Pavilion" },
    { time: "5:30 PM", label: "Dinner Reception" },
    { time: "7:00 PM", label: "End of Program" },
  ] as { time: string; label: string; note?: string }[],

  // Color motif
  motif: [
    { name: "Olive Green", hex: "#9DA261" },
    { name: "Blush Pink", hex: "#E7B0AA" },
    { name: "Dusty Rose", hex: "#C37A80" },
    { name: "Wine", hex: "#5A1D2A" },
  ],

  dressCode: {
    intro:
      "Attire: Semi Formal / Formal. To our guests, while we truly appreciate your personal style, we kindly request for you to wear semi formal/formal attire in these color shades. We can’t wait to see you!",
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Ninongs — Black suit and pants",
        ladies: "Ninangs — Neutral color gown",
        colors: ["#181818", "#D8C7B5", "#B9A38E"],
      },
      {
        title: "Guests",
        gentlemen: "Semi formal / formal attire in our color shades",
        ladies: "Semi formal / formal attire in our color shades",
        colors: ["#9DA261", "#E7B0AA", "#C37A80", "#5A1D2A"],
        note: "Please do not wear white.",
      },
    ],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames
  entourageFamilies: "Padre – Doce",
  // No names in the code: every invite (and so the whole Entourage) comes from the "Invites" tab
  // of the Google Sheet, loaded through the Apps Script web app (see lib/content.ts).
  invites: [] as Invite[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "December 17, 2026", // TODO: confirm RSVP deadline with the couple
    // "A note on guests"
    message:
      "We can’t wait to celebrate with you! Please note that we are unable to extend invitations beyond those listed due to limited seating. Thank you for understanding!",
    maxGuests: 2,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  reminders: {
    dos: [
      "Please arrive early and be seated before the ceremony begins.",
      "Kindly observe the solemnity of the ceremony.",
      "Keep your phones on silent mode.",
      "Be present and enjoy this special moment with us.",
      "Feel free to take photos from your seat without blocking the view.",
    ],
    donts: [
      "Please do not stand in the aisles or block the photographers.",
      "Please refrain from using flash photography during the ceremony.",
      "Kindly do not bring uninvited plus-ones — our seats are limited.",
      "Please do not leave before the newlyweds' grand exit.",
    ],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "With all that we have, we’ve been truly blessed.\nYour presence and prayers are all that we request.\nBut if you desire to give nonetheless,\na monetary gift would help us build our future together.",
    // TODO: replace with the couple's real accounts and QR images
    accounts: [
      { bank: "Bank", accountName: "To follow", accountNumber: "To follow", qr: "" },
      { bank: "GCash", accountName: "To follow", accountNumber: "To follow", qr: "" },
    ],
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  snap: {
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    uploads: true,
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: [] as string[],
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(24).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(15).webp",
      "/images/portrait/couples%20(14).webp",
      "/images/portrait/couples%20(30).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/portrait/couples%20(11).webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(16).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}
