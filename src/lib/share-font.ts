/**
 * Loads Fredoka (the mark's font) as TTF for generated images. Google Fonts
 * serves TTF to clients that do not announce woff2 support. If the fetch fails
 * (offline build), images fall back to the built-in font rather than failing.
 */
export async function loadFredoka(weight = 600): Promise<ArrayBuffer | null> {
  "use cache";
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=Fredoka:wght@${weight}`).then((r) => r.text());
    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    const font = await fetch(url);
    return font.ok ? await font.arrayBuffer() : null;
  } catch {
    return null;
  }
}
