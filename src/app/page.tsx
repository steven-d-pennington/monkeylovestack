import { HomeView } from "@/components/system/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

// The home page: "Calling card", picked by Steven on 2026-12-23 (D-009). Round 4 (five
// background and scroll versions in src/app/directions/) decides which treatment it gets.
export default function Home() {
  return <HomeView variant={{ background: "particles", scroll: "cascade" }} />;
}
