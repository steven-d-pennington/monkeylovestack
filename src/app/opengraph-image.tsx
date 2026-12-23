import { ImageResponse } from "next/og";
import { defaultTitle } from "@/lib/seo";
import { loadFredoka, loadOriginalLogoPng } from "@/lib/share-assets";
import { rootToken } from "@/lib/tokens";

// The share image every page uses unless it sets its own: the newsletter's calling card,
// grown to 1200x630. The original logo, the stacked name, one plain line, the address.
export const alt = defaultTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const white = rootToken("surface");
  const navy = rootToken("logo-navy");
  const blue = rootToken("logo-blue");
  const muted = rootToken("logo-muted");
  const fredoka = await loadFredoka();
  const logo = await loadOriginalLogoPng();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 40, background: white }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 56,
            padding: "40px 64px",
            border: `4px solid ${navy}`,
            borderRadius: 28,
            color: navy,
            fontFamily: "Fredoka",
          }}
        >
          <img src={logo} alt="" width={300} height={367} />
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 600, lineHeight: 0.95 }}>
              <span>Monkey</span>
              <span style={{ color: blue }}>LoveStack</span>
            </div>
            <div style={{ fontSize: 44, fontWeight: 600, lineHeight: 1.15, maxWidth: 640 }}>Modern websites and online stores, built with care.</div>
            <div style={{ fontSize: 30, color: muted }}>monkeylovestack.com</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fredoka", data: fredoka, weight: 600, style: "normal" }],
    },
  );
}
