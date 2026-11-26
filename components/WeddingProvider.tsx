"use client";
import { createContext, useContext } from "react";
import { defaultWedding, type PhotoSlot, type Wedding } from "@/lib/wedding";

const Ctx = createContext<Wedding>(defaultWedding);

export function WeddingProvider({ value, children }: { value: Wedding; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useWedding = () => useContext(Ctx);

/** Sections not on this page: switched off in the dashboard, empty ones, and — on a personal invite link — those
 *  chosen in Layout → "Personal links". The server works this out per request, so it is already in `layout.hidden`. */
export function useHiddenSections(): string[] {
  return useWedding().layout?.hidden ?? [];
}

export function usePhotoSlot(name: string): PhotoSlot {
  const w = useWedding();
  return (w.photos.slots as Record<string, PhotoSlot>)[name] ?? {};
}
