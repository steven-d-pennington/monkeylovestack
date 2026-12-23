import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/system/Home";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Version 3: Cloud glow" };

// Round 4, version 3: Cloud glow. Soft clouds of the brand colors, one following your cursor. The work section holds still and slides your projects past sideways.
export default function Version3() {
  if (launched) notFound();
  return <HomeView variant={{ background: "aurora", scroll: "pinned" }} />;
}
