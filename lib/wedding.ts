import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the groom first, as the couple's lettering reads: "Ben and Tere"
  groom: "Ben",
  bride: "Tere",
  groomFull: "Ben Ezer Bonza",
  brideFull: "Tere Mil Jordan",
  monogram: ["B", "T"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png, recoloured burgundy)
  nameImage: "/monogram/couple-name.webp",
  hashtag: "", // TODO: the couple's wedding hashtag, if they have one ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — guests are invited for 3:00 PM (ceremony at 4:00 PM)
  dateISO: "2027-02-11T15:00:00+08:00",
  dateLabel: "February 11, 2027",
  endISO: "2027-02-11T21:00:00+08:00", // after the send-off (for search engines' event listing)

  meta: {
    title: "Ben & Tere · February 11, 2027 · Wedding Invitation",
    description: "Together with their families, Ben Ezer Bonza & Tere Mil Jordan joyfully invite you to celebrate their wedding on Thursday, February 11, 2027 at 3:00 PM, at May’s Garden, Bacolod City. Open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200 × 630 JPEG made from og/LinkPreview.png)
    image: "/og/ben-tere-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Truly%20Madly%20Deeply.mp3", // "Truly Madly Deeply"

  // Ceremony and reception are both at May's Garden: the same venue is shown once, as "Ceremony & Reception"
  // (components/Venues.tsx combines them whenever the two names match).
  ceremony: {
    label: "Ceremony",
    name: "May’s Garden",
    address: "Araneta Ave, Bacolod, 6100 Negros Occidental, Philippines",
    time: "3:00 PM",
    image: "ceremony",
    images: ["/images/details/venue-1.webp", "/images/details/venue-2.webp", "/images/details/venue-3.webp", "/images/details/venue-4.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/4yHng5ovhaqZTYLMA",
  },
  reception: {
    label: "Reception",
    name: "May’s Garden",
    address: "Araneta Ave, Bacolod, 6100 Negros Occidental, Philippines",
    time: "6:00 PM",
    image: "reception",
    images: ["/images/details/venue-1.webp", "/images/details/venue-2.webp", "/images/details/venue-3.webp", "/images/details/venue-4.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/4yHng5ovhaqZTYLMA",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // the section hides itself until a YouTube link is added
    thumbnail: "/images/landscape/couples%20(4).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "How it all began",
    title: "Our Love Story",
    intro: "Every love story is beautiful, but ours is our favorite. Here are a few of the chapters that led us to forever.",
    chapters: [
      { when: "Once upon a time", title: "The Day We Met", image: "/images/portrait/couples%20(2).webp",
        text: "It began on an ordinary day that turned out to be anything but. A simple hello, a shared laugh, and a conversation that neither of us wanted to end." },
      { when: "Not long after", title: "Our First Date", image: "/images/portrait/couples%20(4).webp",
        text: "Nervous smiles, good food and hours that felt like minutes. By the end of the night we both knew this was the start of something special." },
      { when: "Through the years", title: "Growing Together", image: "/images/portrait/couples%20(5).webp",
        text: "Adventures and quiet days, challenges and celebrations — through every season we learned that home is wherever we are together." },
      { when: "One unforgettable day", title: "The Question", image: "/images/portrait/couples%20(6).webp",
        text: "With a full heart and a little trembling, one question was asked — and the answer was the easiest “yes” ever spoken." },
      { when: "February 11, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(7).webp",
        text: "Now we begin our greatest chapter yet, and we would love for you to be there as we say “I do.”" },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "3:00 PM", label: "Guest Arrival", note: "May’s Garden" },
    { time: "4:00 PM", label: "Ceremony" },
    { time: "5:00 PM", label: "Photo Session" },
    { time: "5:30 PM", label: "Cocktail Hour" },
    { time: "6:00 PM", label: "Start of Program" },
    { time: "6:15 PM", label: "Newlyweds’ Entrance" },
    { time: "6:30 PM", label: "Wedding Feast" },
    { time: "6:45 PM", label: "Cake Cutting" },
    { time: "7:00 PM", label: "First Dance" },
    { time: "7:30 PM", label: "Speeches" },
    { time: "8:30 PM", label: "After Party & Send Off" },
  ] as { time: string; label: string; note?: string; icon?: string }[], // icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well. Here are a few places in Bacolod City we recommend, all a short drive from May’s Garden.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    // Photos: Wikimedia Commons, CC BY-SA (credit is shown on each card, as the licence requires).
    hotels: [
      {
        name: "Seda Capitol Central",
        address: "Lacson Street corner North Capitol Road, Bacolod City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Seda+Capitol+Central+Bacolod",
        note: "A modern hotel beside Ayala Malls Capitol Central, steps from the Provincial Capitol lagoon, with plenty of places to eat nearby.",
        images: ["/images/stay/seda-lacson.webp"],
        credit: "Patrickroque01, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Bacolod_downtown,_Lacson_Street,_capitol_area_(Bacolod,_Negros_Occidental;_11-01-2022).jpg",
        hidden: false,
      },
      {
        name: "L’Fisher Hotel",
        address: "14th Lacson Street, Bacolod City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=L%27Fisher+Hotel+Bacolod",
        note: "A long-time Bacolod favourite on Lacson Street, close to the city’s restaurants and cafés.",
        images: ["/images/stay/lfisher-1.webp", "/images/stay/lfisher-2.webp"],
        credit: "Choi2451, CC BY-SA 3.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Swimming_pool_in_the_L%27_Fisher_Hotel_at_daytime.jpg",
        hidden: false,
      },
    ] as Hotel[],
  },

  // "Explore Bacolod": sights near the ceremony and reception, for guests staying a day or two.
  // Photos: Wikimedia Commons, CC BY-SA (credit is shown on each card, as the licence requires).
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Bacolod",
    intro: "Staying a little longer? These are some of our favourite spots in and around the City of Smiles, most of them a short drive from May’s Garden.",
    spots: [
      {
        name: "San Sebastian Cathedral", kind: "Heritage church", distance: "In downtown Bacolod",
        address: "Rizal Street, Bacolod City",
        note: "Bacolod’s 19th-century coral-stone cathedral, facing the public plaza. Free to visit outside of Mass.",
        images: ["/images/explore/cathedral.webp"],
        credit: "Patrickroque01, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:San_Sebastian_Cathedral_Bacolod_(Rizal_Street,_Bacolod,_Negros_Occidental;_10-31-2022).jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=San+Sebastian+Cathedral+Bacolod",
      },
      {
        name: "Bacolod Public Plaza", kind: "City landmark", distance: "Across from the cathedral",
        address: "Downtown Bacolod City",
        note: "The heart of the city and of the MassKara Festival, with its white bandstand and shady benches.",
        images: ["/images/explore/plaza.webp"],
        credit: "Patrickroque01, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Bacolod_Public_Plaza_with_cathedral_(Bacolod,_Negros_Occidental;_10-21-2023).jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Bacolod+Public+Plaza",
      },
      {
        name: "Provincial Capitol Park & Lagoon", kind: "Park", distance: "About 10–15 minutes from the venues",
        address: "Lacson Street, Bacolod City",
        note: "A neoclassical capitol mirrored in a long lagoon. Lovely for an evening walk, when the building is lit up.",
        images: ["/images/explore/capitol.webp", "/images/explore/capitol2.webp"],
        credit: "Austin Rex Lobaton; Mark Daniel Lecciones, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Negros_Occidental_Provincial_Capitol_and_Lagoon.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Negros+Occidental+Provincial+Capitol+Lagoon",
      },
      {
        name: "Capitol Central", kind: "Food & shopping", distance: "Beside the Capitol Lagoon",
        address: "Gatuslao Street, Bacolod City",
        note: "Ayala Malls and the surrounding strip: an easy stop for coffee, pasalubong and a good meal.",
        images: ["/images/explore/capitolcentral.webp"],
        credit: "Ralff Nestor Nacor, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Ayala_Malls_Capitol_Central,_Bacolod_City,_Sep_2026.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Ayala+Malls+Capitol+Central+Bacolod",
      },
      {
        name: "Manokan Country", kind: "Must-eat", distance: "In the city",
        address: "Bacolod City",
        note: "Row after row of grills serving Bacolod’s famous chicken inasal. Come hungry and order extra rice.",
        images: ["/images/explore/inasal.webp"],
        credit: "Ralff Nestor Nacor, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Bacolod%27s_Chicken_Inasal_Meal,_Sep_2026.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Manokan+Country+Bacolod",
      },
      {
        name: "The Ruins", kind: "Day trip", distance: "About 30 minutes north, in Talisay City",
        address: "Talisay City, Negros Occidental",
        note: "The “Taj Mahal of Negros”: the shell of a 1900s mansion built out of love. Best at sunset.",
        images: ["/images/explore/ruins2.webp", "/images/explore/ruins.webp"],
        credit: "Ninya Regalado (CC BY-SA 3.0); Ralff Nestor Nacor (CC BY-SA 4.0)", creditUrl: "https://commons.wikimedia.org/wiki/File:The_Ruins_in_Talisay,_Negros_Occidental.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Ruins+Talisay+Negros+Occidental",
      },
      {
        name: "Balay Negrense", kind: "Day trip", distance: "About 45 minutes north, in Silay City",
        address: "Cinco de Noviembre Street, Silay City",
        note: "A restored sugar baron’s ancestral house turned museum, in the heritage town of Silay.",
        images: ["/images/explore/balay.webp"],
        credit: "Ralff Nestor Nacor, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Balay_Negrense,_Silay,_Negros_Occidental,_Sep_2026_(1).jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Balay+Negrense+Silay",
      },
    ] as Spot[],
  },

  // "Martini Rogue" palette
  motif: [
    { name: "Deep Burgundy", hex: "#5B0F1F" },
    { name: "Deep Crimson", hex: "#8A1C2B" },
    { name: "Deep Emerald", hex: "#0F4A32" },
    { name: "Sage Green", hex: "#9CAF88" },
    { name: "Ivory White", hex: "#F6F1E4" },
  ],

  dressCode: {
    subtitle: "Martini Rogue", // under the title (the motif's name); "" = none
    guideImage: "/images/details/attire.webp", // attire illustration under the banner; "" = none (made from Attire.png)
    showGuide: true,
    kind: "Formal Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "Our palette: Deep Burgundy / Crimson, Deep Emerald, Sage Green and Ivory White.", // "" = none
    showGroups: true, // the Attire Guide dropdown (the first one starts open)
    groups: [
      {
        title: "Attire Guide",
        gentlemen: "Barong",
        ladies: "Formal attire in Deep Crimson, Deep Emerald, Sage Green or Ivory White",
        colors: ["#8A1C2B", "#0F4A32", "#9CAF88", "#F6F1E4"],
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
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
  entourageFamilies: "Bonza – Jordan",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors are listed as couples (they pair up across the two columns).
  invites: [
    { name: "Benito Bonza Jr.", nickname: "", role: "Father of the Groom", status: "approved" },
    { name: "Mark Anthony Jordan", nickname: "", role: "Father of the Bride", status: "approved" },
    { name: "Gemma Jordan", nickname: "", role: "Mother of the Bride", status: "approved" },
    { name: "Hector Regalado", nickname: "", role: "Ninong", status: "approved" },
    { name: "Charito Regalado", nickname: "", role: "Ninang", status: "approved" },
    { name: "Marlon Rivera", nickname: "", role: "Ninong", status: "approved" },
    { name: "Katrina Rivera", nickname: "", role: "Ninang", status: "approved" },
    { name: "Rey Tilos", nickname: "", role: "Ninong", status: "approved" },
    { name: "Rizalie Tilos", nickname: "", role: "Ninang", status: "approved" },
    { name: "Rujene Lapastora", nickname: "", role: "Ninong", status: "approved" },
    { name: "Dolores Lapastora", nickname: "", role: "Ninang", status: "approved" },
    { name: "Ike Treyes", nickname: "", role: "Ninong", status: "approved" },
    { name: "Teresita Treyes", nickname: "", role: "Ninang", status: "approved" },
    { name: "Hensley Cecile", nickname: "", role: "Ninong", status: "approved" },
    { name: "Jhing Mombay", nickname: "", role: "Ninang", status: "approved" },
    { name: "Don Janapon", nickname: "", role: "Ninong", status: "approved" },
    { name: "Karen Janapon", nickname: "", role: "Ninang", status: "approved" },
    { name: "Chester Elias", nickname: "", role: "Ninong", status: "approved" },
    { name: "Irene Elias", nickname: "", role: "Ninang", status: "approved" },
    { name: "Gene Senining", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Cha Senining", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Noel Claveraz", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Nadine Claveraz", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Melocent Tamisens", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Zendy Evans Tamisens", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Mel Pillora", nickname: "", role: "Best Man", status: "approved" },
    { name: "Clouie Bonza", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "Anton Leo Jordan", nickname: "", role: "Groomsman", status: "approved" },
    { name: "John Frankie Villaret", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Jazztine Malcolm Suarez", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Lance Laurence Lladoc", nickname: "", role: "Groomsman", status: "approved" },
    { name: "John Harvey Mugatar", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Mark Nolido", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Ben Rommel Tanista", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Mark Laurence Cevallos", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Nick Ryan Bonza", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Bianca Nikola Lastima", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Johanne Ruth Geronca", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Erika Cosio", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Thessa Demapendan", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Patti Valencia", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Isha Arcolas", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Mae Marie Gabriela Tapada", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jhing Balboa", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jessel Villarias", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Jopherson Bagan", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Marlon Rivera III", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Margaux Evans Tamisen", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Maxene Evans Tamisen", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Theanna Nili Claveraz", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],

  invitation:
    "We invite you to join us as we receive the blessing of God on our marriage and share the joy of this beautiful beginning of our life together.",

  rsvp: {
    deadline: "January 11, 2027", // TODO: confirm RSVP deadline with the couple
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

  // "Gentle Reminders": a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Gentle Reminders",
    intro: "A few thoughtful notes to help everyone enjoy our celebration.",
    photos: [
      "/images/portrait/couples%20(1).webp", "/images/portrait/couples%20(3).webp",
      "/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(7).webp",
    ] as string[],
    items: [
      { title: "Arrival", text: "Please arrive at least 30 minutes early so you can find your seat and settle in before the ceremony begins. Thank you for being on time." },
      { title: "Dress Code", text: "Kindly dress in our wedding palette — you’ll find the details in the Dress Code section above." },
      { title: "Unplugged Ceremony", text: "Please keep your phones on silent and enjoy the moment with us. Our photographers will capture everything — kindly don’t step into the aisle or use flash." },
      { title: "Seating", text: "Our seats are limited and reserved for the guests named on your invitation. We kindly ask that you don’t bring additional guests." },
      { title: "Stay for the Celebration", text: "We’d love for you to stay until the newlyweds’ grand exit — the best moments are still to come." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "With all that we have, we’ve been truly blessed.\nYour presence and prayers are all that we request.\nBut if you desire to give nonetheless,\na monetary gift would help us build our future together.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
      { bank: "MariBank", accountName: "Ben Ezer Bonza", accountNumber: "****7060", qr: "/QR/MariBank.png" },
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
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: [] as string[],
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Ceremony & Reception", // the venue is already named above it on the card
    showReception: false, // same venue as the ceremony (shown above)
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "02 · 11 · 27"] as string[],
    bouquet: "/decoration/rose-corner.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/landscape/couples%20(6).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(2).webp" },
      envRight: { m: "/images/portrait/couples%20(4).webp" },
      envCenter: { m: "/images/portrait/couples%20(6).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(5).webp",
      "/images/portrait/couples%20(7).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/g1-m.webp", d: "/images/g2-d.webp" },
      { m: "/images/g3-m.webp", d: "/images/g4-d.webp" },
      { m: "/images/portrait/couples%20(4).webp", d: "/images/g6-d.webp" },
      { m: "/images/g7-m.webp", d: "/images/g8-d.webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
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
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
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
