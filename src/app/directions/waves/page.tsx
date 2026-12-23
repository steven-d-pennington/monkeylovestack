import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeView } from "@/components/system/Home";
import { launched } from "@/lib/site";

export const metadata: Metadata = { title: "Version 4: Flowing lines" };

// Round 4, version 4: Flowing lines. Contour lines that bend around your cursor. The hero sinks back as the page slides over it, and headings rise out of a mask.
export default function Version4() {
  if (launched) notFound();
  return <HomeView variant={{ background: "waves", scroll: "zoom" }} />;
}
