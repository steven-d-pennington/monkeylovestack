import { ImageResponse } from "next/og";
import { heartColors, ShareHeart } from "@/components/seo/ShareHeart";
import { defaultTitle } from "@/lib/seo";
import { loadFredoka, loadStackPng } from "@/lib/share-assets";
import { rootToken } from "@/lib/tokens";

// The share image every page uses unless it sets its own: the mark, one plain line, the address.
export const alt = defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const colors = heartColors(rootToken);
  const canvas = rootToken("canvas");
  const ink = rootToken("ink");
  const muted = rootToken("muted");
  const blue = rootToken("brand-blue");
  const warm = rootToken("warm");
  const fredoka = await loadFredoka();
  const stack = await loadStackPng();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: canvas,
          color: ink,
          fontFamily: "Fredoka",
          position: "relative",
        }}
      >
        <img src={stack} alt="" width={360} height={560} style={{ position: "absolute", right: 70, bottom: 0 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 64, fontWeight: 600 }}>
          <span>Monkey</span>
          <ShareHeart size={78} colors={colors} />
          <span style={{ color: blue }}>Stack</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 600, lineHeight: 1.1, maxWidth: 700 }}>
            Websites and apps for small businesses.
          </div>
          <div style={{ fontSize: 32, color: muted, maxWidth: 680 }}>By Steven Pennington. AI help on the side.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <span style={{ display: "flex", height: 12, width: 48, borderRadius: 6, background: warm }} />
          <span style={{ color: muted }}>monkeylovestack.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fredoka", data: fredoka, weight: 600, style: "normal" }],
    },
  );
}
