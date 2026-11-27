import type { Metadata } from "next";
import InviteLinks from "@/components/InviteLinks";
import { WeddingProvider } from "@/components/WeddingProvider";
import { getContent } from "@/lib/content";
import { forClient } from "@/lib/wedding";

export const metadata: Metadata = { title: "Personal Invite Links", robots: { index: false } };

export default async function Page() {
  return (
    <WeddingProvider value={forClient(await getContent())}>
      <InviteLinks />
    </WeddingProvider>
  );
}
