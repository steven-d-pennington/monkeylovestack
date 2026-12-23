import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/system/Home";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Version 1: Particle cloud" };

// Round 4, version 1: Particle cloud. A drifting constellation that scatters from your cursor and links to it. Sections cascade in, words fill in, work shots open up.
export default function Version1() {
  if (launched) notFound();
  return <HomeView variant={{ background: "particles", scroll: "cascade" }} />;
}
