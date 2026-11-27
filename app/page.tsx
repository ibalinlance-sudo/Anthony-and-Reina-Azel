import { Fragment } from "react";
import Opening from "@/components/Opening";
import Hero from "@/components/Hero";
import PersonalLetter from "@/components/PersonalLetter";
import SaveTheDate from "@/components/SaveTheDate";
import SaveTheDateVideo from "@/components/SaveTheDateVideo";
import LoveStory from "@/components/LoveStory";
import Venues from "@/components/Venues";
import DressCode from "@/components/DressCode";
import Entourage from "@/components/Entourage";
import Gallery from "@/components/Gallery";
import SnapShare from "@/components/SnapShare";
import Playlist from "@/components/Playlist";
import Invitation from "@/components/Invitation";
import Rsvp from "@/components/Rsvp";
import Wishes from "@/components/Wishes";
import Reminders from "@/components/Reminders";
import ThankYou from "@/components/ThankYou";
import Gifts from "@/components/Gifts";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { WeddingProvider } from "@/components/WeddingProvider";
import { getContent } from "@/lib/content";
import { findInvite, forClient } from "@/lib/wedding";
import { normalizeOrder, type SectionKey } from "@/lib/sections";
import { autoHiddenSections } from "@/lib/autoHidden";
import { shareMeta } from "@/lib/seo";
import type { Metadata } from "next";

// A personal link (?to=<slug>) gets its own preview: "Tito Orly, Chan & Pia have a special question for you".
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ to?: string | string[] }> }): Promise<Metadata> {
  const to = (await searchParams).to;
  return shareMeta(await getContent(), Array.isArray(to) ? to[0] : to);
}

// Each movable section; the order and visibility come from the dashboard (Layout tab).
const BLOCKS: Record<SectionKey, () => React.ReactNode> = {
  letter: () => <PersonalLetter />,
  savedate: () => <SaveTheDate />,
  video: () => <SaveTheDateVideo />,
  story: () => <LoveStory />,
  venues: () => <Venues />,
  dresscode: () => <DressCode />,
  entourage: () => <Entourage />,
  gallery: () => <Gallery />,
  snap: () => <SnapShare />,
  playlist: () => <Playlist />,
  invitation: () => <Invitation />,
  rsvp: () => <Rsvp />,
  wishes: () => <Wishes />,
  reminders: () => <Reminders />,
  thanks: () => <ThankYou />,
  gifts: () => <Gifts />,
};

export default async function Page({ searchParams }: { searchParams: Promise<{ to?: string | string[] }> }) {
  const loaded = await getContent();
  const to = (await searchParams).to;
  // a personal invite link (?to=…) leaves out the sections chosen for it in the dashboard (never the letter itself)
  const invite = findInvite(loaded, Array.isArray(to) ? to[0] : to ?? null);
  const inviteOff = invite ? (loaded.layout?.inviteHidden ?? ["rsvp"]).filter((k) => k !== "letter") : [];
  // switched off in the dashboard, plus sections with nothing to show yet (no video link, no songs, no chapters, no entourage)
  const hidden = new Set([...(loaded.layout?.hidden ?? []), ...inviteOff, ...Object.keys(autoHiddenSections(loaded))]);
  const content = { ...forClient(loaded), layout: { ...loaded.layout, order: loaded.layout?.order ?? [], hidden: [...hidden] } };
  const order = normalizeOrder(content.layout?.order).filter((k) => !hidden.has(k));
  return (
    <WeddingProvider value={content}>
      <Opening />
      <main>
        <Hero />
        {order.map((k) => <Fragment key={k}>{BLOCKS[k]()}</Fragment>)}
      </main>
      <Footer />
      <RevealObserver />
    </WeddingProvider>
  );
}
