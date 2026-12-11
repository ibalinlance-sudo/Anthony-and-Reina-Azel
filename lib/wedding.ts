import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The site shows the groom first, as the couple's lettering reads: "Anthony and Reina Azel"
  groom: "Anthony",
  bride: "Reina",
  groomFull: "Anthony M. Ganal",
  brideFull: "Reina Azel T. Alibuyog",
  monogram: ["A", "R"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // transparent PNG, dark shapes (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from CoupleName.png, recoloured eucalyptus)
  nameImage: "/monogram/couple-name.webp",
  hashtag: "#ANTHONYthingForREINA", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — guests arrive at 2:00 PM (ceremony at 2:30 PM, reception at 5:00 PM)
  dateISO: "2027-01-29T14:00:00+08:00",
  dateLabel: "January 29, 2027",
  endISO: "2027-01-29T22:00:00+08:00", // end of the reception (for search engines' event listing)

  meta: {
    title: "Anthony & Reina · January 29, 2027 · Wedding Invitation",
    description: "Together with their families, Anthony M. Ganal & Reina Azel T. Alibuyog joyfully invite you to celebrate their wedding on Friday, January 29, 2027 — ceremony at 2:30 PM at Diocesan Shrine & Parish of Our Lady of Lourdes, Laoag City, and reception at 5:00 PM at Paoay Lake JLP Resort, Paoay, Ilocos Norte. Open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (1200 × 630 JPEG made from og/LinkPreview.png)
    image: "/og/anthony-reina-preview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Tahanan%20-%20Wedding%20Version%20(c)%20El%20Manu%20%26%20Jessy%20Kang%20%5BOfficial%20Audio%5D.mp3", // "Tahanan" (Wedding Version)

  // Ceremony at the church, reception at the resort (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "Diocesan Shrine & Parish of Our Lady of Lourdes",
    address: "Laoag City, Ilocos Norte, Philippines",
    time: "2:30 PM",
    image: "ceremony",
    images: ["/images/details/ceremony-2.webp", "/images/details/ceremony-1.webp", "/images/details/ceremony-3.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/sruZ1xKrG17Zuu6Z9",
  },
  reception: {
    label: "Reception",
    name: "Paoay Lake JLP Resort",
    address: "Brgy. 15, Paoay, Ilocos Norte, Philippines",
    time: "5:00 PM",
    image: "reception",
    images: ["/images/details/reception-1.webp", "/images/details/reception-2.webp", "/images/details/reception-3.webp", "/images/details/reception-4.webp"] as string[],
    mapUrl: "https://maps.app.goo.gl/bTo8FFkPL3jp5Qgw7",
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
    eyebrow: "From “Kuya” to Forever ❤️",
    title: "Our Love Story",
    intro: "Who would have thought that a simple “Kuya” would turn into a beautiful love story?",
    chapters: [
      { when: "Where it all started", title: "Red Cross Bloodletting", image: "/images/portrait/couples%20(2).webp",
        text: "It all started with simple conversations, shared moments, and countless times spent together during Red Cross bloodletting activities." },
      { when: "At first", title: "Just Friends", image: "/images/portrait/couples%20(4).webp",
        text: "At first, it was nothing more than friendship and a bond built through our shared passion for helping others. We never expected that somewhere along the way, those little moments would turn into something more meaningful." },
      { when: "As time passed", title: "Falling in Love", image: "/images/portrait/couples%20(5).webp",
        text: "As time passed, the simple greetings became sweeter conversations, the usual companionship turned into something special, and without even realizing it, we slowly fell in love." },
      { when: "A few months in", title: "Choosing Each Other", image: "/images/portrait/couples%20(8).webp",
        text: "It may have only been a few months since our story began, but sometimes, love isn’t measured by how long two people have been together. It’s measured by how genuine their feelings are, how they choose each other every day, and how willing they are to face the future together." },
      { when: "Unexpectedly", title: "An Answered Prayer", image: "/images/portrait/couples%20(9).webp",
        text: "From a simple “Kuya” to becoming each other’s answered prayer, our story reminds us that love can bloom in the most unexpected places." },
      { when: "Our dream", title: "A Lifetime of Memories", image: "/images/portrait/couples%20(6).webp",
        text: "Our beginning may have been simple, but our dream is beautiful: to turn these little moments into a lifetime of memories." },
      { when: "January 29, 2027", title: "Forever Begins", image: "/images/portrait/couples%20(7).webp",
        text: "A few months of love, a lifetime of commitment, and a forever that we both hope to share. And this is just the beginning of our forever. ❤️" },
    ] as StoryChapter[],
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "2:00 PM", label: "Guest Arrival", place: "Diocesan Shrine & Parish of Our Lady of Lourdes, Laoag City", note: "Kindly be seated before the entourage begins" },
    { time: "2:15 PM", label: "Entourage Call Time", place: "Diocesan Shrine & Parish of Our Lady of Lourdes, Laoag City", note: "Entourage lines up at the church entrance" },
    { time: "2:30 PM", label: "Wedding Ceremony", place: "Diocesan Shrine & Parish of Our Lady of Lourdes, Laoag City", note: "Holy Mass and the exchange of vows" },
    { time: "3:30 PM", label: "Family & Entourage Photos", place: "Diocesan Shrine & Parish of Our Lady of Lourdes, Laoag City", icon: "photos" },
    { time: "4:30 PM", label: "Cocktails & Guest Registration", place: "Paoay Lake JLP Resort, Paoay", note: "Drinks and light bites while we make our way over" },
    { time: "5:00 PM", label: "Grand Entrance", place: "Paoay Lake JLP Resort, Paoay", note: "Welcoming the newlyweds and the entourage", icon: "entrance" },
    { time: "5:30 PM", label: "Dinner Is Served", place: "Paoay Lake JLP Resort, Paoay", icon: "feast" },
    { time: "6:30 PM", label: "Cake Cutting & Toasts", place: "Paoay Lake JLP Resort, Paoay", note: "Messages from family and friends", icon: "cake" },
    { time: "7:15 PM", label: "First Dance & Party", place: "Paoay Lake JLP Resort, Paoay", icon: "dance" },
    { time: "9:00 PM", label: "Send-off", place: "Paoay Lake JLP Resort, Paoay", note: "Thank you for celebrating with us!", icon: "sendoff" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well. These are the places we would happily send our own family to — all within an easy drive of the church in Laoag and the reception in Paoay.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [
      {
        name: "Plaza del Norte Hotel & Convention Center",
        address: "Laoag–Paoay Road, Brgy. 41 Balacad, Laoag City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+del+Norte+Hotel+and+Convention+Center+Laoag",
        note: "Our top pick for the wedding weekend. It sits right on the road between Laoag and Paoay, so both the church and the reception are an easy drive away, and its gardens and pool make it a lovely place to unwind after the party.",
        images: ["/images/stay/paoay-church.webp"],
        credit: "Paoay Church, a short drive away · Luzviminda7641, CC0", creditUrl: "https://commons.wikimedia.org/wiki/File:Paoay_Church_and_Bell_Tower.jpg",
        hidden: false,
      },
      {
        name: "Fort Ilocandia Resort Hotel",
        address: "Brgy. 37 Calayab, Laoag City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Fort+Ilocandia+Resort+Hotel+Laoag",
        note: "The grand dame of Ilocos Norte: a sprawling beachfront resort beside the La Paz sand dunes. Perfect if you want to turn the trip into a little holiday, with sunsets over the sea and the dunes just next door.",
        images: ["/images/stay/fort-ilocandia.webp"],
        credit: "FroyAgta, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Fort_Ilocandia.jpg",
        hidden: false,
      },
      {
        name: "Java Hotel",
        address: "Gen. Segundo Avenue, Brgy. 55-B Salet, Laoag City",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Java+Hotel+Laoag",
        note: "A cosy, Balinese-inspired hotel in the city with a pool and a well-loved restaurant. Close to the church and to Laoag’s cafés and shops — a comfortable base for families.",
        images: ["/images/stay/laoag-welcome.webp"],
        credit: "Laoag City · Ralff Nestor Nacor, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Welcome_to_Laoag_City,_Ilocos_Norte,_Apr_2025.jpg",
        hidden: false,
      },
      {
        name: "Bellagio Hills Hotel & Restaurant",
        address: "Paoay, Ilocos Norte",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Bellagio+Hills+Hotel+and+Restaurant+Paoay",
        note: "For guests who would rather stay in Paoay itself: a quiet hillside hotel near Paoay Lake, only minutes from the reception — no long drive home after the last dance.",
        images: ["/images/explore/malacanang-2.webp"],
        credit: "Paoay Lake shore · John Lenard Cadungog, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:The_rear_view_of_Malaca%C3%B1ang_of_the_north.jpg",
        hidden: false,
      },
    ] as Hotel[],
  },

  // "Explore Ilocos Norte": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Ilocos Norte",
    intro: "Staying a little longer? Ilocos Norte is so close to our hearts, and we would love for you to fall for it too. Here are the places we always bring our friends.",
    spots: [
      {
        name: "Paoay Church", kind: "UNESCO World Heritage Site", distance: "About 5 minutes from the reception",
        address: "Saint Augustine Church, Paoay, Ilocos Norte",
        note: "If you see only one thing in Ilocos, make it this. The 300-year-old coral-stone church with its massive “earthquake baroque” buttresses takes our breath away every single time. Go late in the afternoon, when the stone glows gold.",
        images: ["/images/explore/paoay-church-1.webp", "/images/explore/paoay-church-2.webp"],
        credit: "Philip Nalangan, CC BY 4.0 · Bernard Spragg, public domain", creditUrl: "https://commons.wikimedia.org/wiki/File:Paoay_Church_Ilocos_Norte_Philippines.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Paoay+Church+Saint+Augustine+Paoay+Ilocos+Norte",
      },
      {
        name: "Malacañang of the North", kind: "Museum by the lake", distance: "Minutes from the reception, on Paoay Lake",
        address: "Brgy. Suba, Paoay, Ilocos Norte",
        note: "A stately mansion on the shore of Paoay Lake — the very lake our reception overlooks. Wander through its wide capiz-windowed halls, then step out to the garden for the most peaceful view of the water.",
        images: ["/images/explore/malacanang-1.webp"],
        credit: "Herbertkikoy, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Malaca%C3%B1ang_of_the_North_-_Paoay.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Malaca%C3%B1ang+of+the+North+Paoay",
      },
      {
        name: "La Paz Sand Dunes", kind: "Adventure", distance: "About 15 minutes from Laoag City",
        address: "Brgy. La Paz, Laoag City",
        note: "Hop on a 4×4 and race over rolling dunes that end at the sea, or try sandboarding if you’re feeling brave. Our tip: book a late-afternoon ride and stay for the sunset — it is pure magic.",
        images: ["/images/explore/sand-dunes-1.webp", "/images/explore/sand-dunes-2.webp"],
        credit: "Emman Asuncion Foronda, CC BY-SA 4.0 · Luzviminda7641, CC0", creditUrl: "https://commons.wikimedia.org/wiki/File:La_Paz_Sand_Dunes_Scenery.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=La+Paz+Sand+Dunes+Laoag",
      },
      {
        name: "Sinking Bell Tower", kind: "City landmark", distance: "In downtown Laoag",
        address: "Beside St. William’s Cathedral, Laoag City",
        note: "Laoag’s charming leaning landmark, slowly settling into the soft ground for centuries. It’s right in the heart of the city, so pair it with a stroll around the cathedral and a stop for empanada and Ilocano coffee nearby.",
        images: ["/images/explore/bell-tower-2.webp"],
        credit: "Ralff Nestor Nacor, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Sinking_Bell_Tower,_Laoag,_Ilocos_Norte,_Apr_2025.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Sinking+Bell+Tower+Laoag",
      },
      {
        name: "Kapurpurawan Rock Formation", kind: "Day trip", distance: "About 1 hour north, in Burgos",
        address: "Brgy. Saoit, Burgos, Ilocos Norte",
        note: "Worth the drive for a day of coastal wonder: snow-white limestone sculpted by wind and waves into shapes that look almost unreal. Continue a little further north to see the Bangui windmills along the shore.",
        images: ["/images/explore/kapurpurawan-1.webp", "/images/explore/kapurpurawan-2.webp"],
        credit: "Luzviminda7641, CC0 · Gelomaics photography, CC BY-SA 4.0", creditUrl: "https://commons.wikimedia.org/wiki/File:Kapurpurawan_Rock_Formation,_Burgos,_Ilocos_Norte.jpg",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Kapurpurawan+Rock+Formation+Burgos",
      },
    ] as Spot[],
  },

  // "Blush Pink & Sage" palette
  motif: [
    { name: "Blush Pink", hex: "#EBC4C1" },
    { name: "Dusty Rose", hex: "#D9A7A3" },
    { name: "Sage Green", hex: "#A8B5A1" },
    { name: "Eucalyptus", hex: "#7E8F7F" },
    { name: "Champagne", hex: "#EAD9C6" },
    { name: "Ivory", hex: "#F7F3EE" },
  ],

  dressCode: {
    subtitle: "Blush Pink & Sage", // under the title (the motif's name); "" = none
    guideImage: "/images/details/attire.webp", // attire illustration under the banner; "" = none (made from guestAttire.png)
    showGuide: true,
    kind: "Semi-Formal to Formal Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "Our palette: Blush Pink, Dusty Rose, Sage Green, Eucalyptus, Champagne and Ivory.", // "" = none
    showGroups: true, // the Attire Guide dropdown (the first one starts open)
    groups: [
      {
        title: "Guests",
        gentlemen: "Semi-formal or formal attire in our motif palette",
        ladies: "Semi-formal or formal attire in our motif palette",
        colors: ["#EBC4C1", "#D9A7A3", "#A8B5A1", "#7E8F7F", "#EAD9C6", "#F7F3EE"],
        note: "Please no white, as it is reserved for the bride only. Kindly avoid ripped pants, slippers and shorts.",
        image: "",
        hidden: false,
      },
      {
        title: "Principal Sponsors",
        gentlemen: "Barong in Cream or Champagne",
        ladies: "Formal dress in deeper Champagne or Dusty Mauve",
        colors: ["#F3E9D2", "#D8BE9C", "#B68A93"],
        image: "",
        hidden: false,
      },
      {
        title: "Groomsmen & Bridesmaids",
        gentlemen: "Groomsmen: long-sleeve Barong with black pants",
        ladies: "Bridesmaids: dress in Dusty Rose or Blush Pink",
        colors: ["#D9A7A3", "#EBC4C1", "#F7F3EE", "#1F1F1F"],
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
  entourageFamilies: "Ganal – Alibuyog",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row as a couple, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Mr. Alvaro B. Ganal (+)", nickname: "", role: "Father of the Groom", status: "approved" },
    { name: "Mrs. Alicia M. Ganal", nickname: "", role: "Mother of the Groom", status: "approved" },
    { name: "Mr. Alfredo B. Alibuyog", nickname: "", role: "Father of the Bride", status: "approved" },
    { name: "Mrs. Remedios T. Alibuyog", nickname: "", role: "Mother of the Bride", status: "approved" },
    { name: "Judge Myra Sheila M. Nalupta", nickname: "", role: "Ninang", status: "approved" },
    { name: "City Prosecutor Gifford L. Tumaneng", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Marita C. Tumaneng", nickname: "", role: "Ninang", status: "approved" },
    { name: "Assistant Provincial Prosecutor Virgie Ines Lumontad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Atty. Juan Conrado A. Respicio II", nickname: "", role: "Ninong", status: "approved" },
    { name: "Atty. Edito Alberto G. Balintona", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Imelda Balintona", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Mariano B. Ganal", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Asuncion Ganal", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Michael Salapare", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Maribel Salapare", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rodel Callueng", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Delia Callueng", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Rosita Ganal", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Flordeliza Mateo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Dennis Gaoanos", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mr. Jonathan M. Manuel", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Maria Victoria O. Manuel", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Amor Galat", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Marilyn Galat", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Elmer R. Lagmay", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rosario T. Lagmay", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Frenie Trinidad", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Madeline A. Trinidad", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Robert L. Alibuyog", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Linda P. Alibuyog", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Francisco B. Tolentino", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Venus G. Tolentino", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Norma Pablo", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jhon Paguirigan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Josie Paguirigan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Johan C. Orcino", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Edna L. Orcino", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Romeo V. Nicolas", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Anita Nicolas", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Cecilia L. Rivac", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mrs. Justina Rosqueta", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Arthur Sangalang", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Evelyn Sangalang", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Michael Maust", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Violeta Maust", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Kevin Patrick Finn", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Amparo Finn", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Felipe Miguel, Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Avelina B. Miguel", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Nestor Marcos", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Thelma Marcos", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. James B. Juan", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Glenda P. Juan", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Sadiri Baluran", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Marie Baluran", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Maximo Morales", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Concepcion A. Morales", nickname: "", role: "Ninang", status: "approved" },
    { name: "Jacquelyn Cristobal", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Gener Ganal", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Rica Mae B. Daenos", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Ervin Ralph Lagmay", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Maricel C. Julian", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Raymark Agudong", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Adonis M. Ganal", nickname: "", role: "Best Man", status: "approved" },
    { name: "Rose Jane Rosacia", nickname: "", role: "Matron of Honor", status: "approved" },
    { name: "Crisanto Alejandre", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Mart Rodney Ganal", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Christine Quiamas", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Ma. Chriserma R. Justo", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "King Russel G. Cabading", nickname: "", role: "Bible Bearer", status: "approved" },
    { name: "Rey Axel T. Alibuyog", nickname: "", role: "Ring Bearer", status: "approved" },
    { name: "Mckenzie Andrei Ganal", nickname: "", role: "Coin Bearer", status: "approved" },
    { name: "Reign Anjelo A. Ganal", nickname: "", role: "Banner Bearer", status: "approved" },
    { name: "Abigail Kristel Ganal", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Lyanna Agatha F. Siazon", nickname: "", role: "Flower Girl", status: "approved" },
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
      { title: "Dress Code", text: "Kindly dress in semi-formal or formal attire in our wedding palette — you’ll find the details in the Dress Code section above. Please no white, as it is reserved for the bride, and no ripped pants, slippers or shorts." },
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
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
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
    cardNote: "Reception to follow at", // the church is named above it on the card; the resort below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 29 · 27"] as string[],
    bouquet: "/decoration/bottom-left-deco.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/new-seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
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
      card: { d: "/images/landscape/couples%20(1).webp" },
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
      // sunsets by the sea and indoor moments
      "/images/portrait/couples%20(16).webp", "/images/landscape/couples%20(16).webp", "/images/landscape/couples%20(13).webp",
      "/images/portrait/couples%20(14).webp", "/images/portrait/couples%20(15).webp", "/images/landscape/couples%20(17).webp",
      "/images/landscape/couples%20(11).webp", "/images/portrait/couples%20(8).webp", "/images/landscape/couples%20(12).webp",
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
