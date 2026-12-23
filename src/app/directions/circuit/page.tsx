import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/system/Home";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Version 2: Circuit board" };

// Round 4, version 2: Circuit board. A dot grid that swells and lights blue under your cursor, with signals running along it, like the heart's circuit. How it works becomes cards that stack as you scroll.
export default function Version2() {
  if (launched) notFound();
  return <HomeView variant={{ background: "circuit", scroll: "stack" }} />;
}
