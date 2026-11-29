import { ImageResponse } from "next/og";
import { heartColors, ShareHeart } from "@/components/seo/ShareHeart";
import { rootToken } from "@/lib/tokens";

// Browser tab and search result icon: the circuit heart (brief F-005).
export const size = { width: 48, height: 48 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ShareHeart size={46} colors={heartColors(rootToken)} />
      </div>
    ),
    size,
  );
}
