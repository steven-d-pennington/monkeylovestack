import { HomeView } from "@/components/system/Home";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ path: "/" });

// The home page: "Calling card", picked by Steven on 2026-12-23 (D-009), with the
// particle cloud and the Floating cards scroll effects he picked from round 4 (D-011).
export default function Home() {
  return <HomeView />;
}
