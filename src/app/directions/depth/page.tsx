import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/system/Home";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Version 5: Floating cards" };

// Round 4, version 5: Floating cards. Example notifications float at different depths and lean toward your cursor with the store. Services become a sticky story where the screen changes with each one.
export default function Version5() {
  if (launched) notFound();
  return <HomeView variant={{ background: "depth", scroll: "story" }} />;
}
