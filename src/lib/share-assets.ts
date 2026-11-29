import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

/** Fredoka 600 (the mark's font) for generated images. Bundled, so builds never depend on the network. */
export async function loadFredoka(): Promise<ArrayBuffer> {
  "use cache";
  cacheLife("max");
  const file = await readFile(join(process.cwd(), "src/assets/fonts/Fredoka-SemiBold.ttf"));
  return file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer;
}

/**
 * Stack with relaxed arms (never an arm straight out), as a data URL for generated images.
 * PNG copy of the arms-relaxed Stack render (formerly public/brand/stack-open.webp), 360x560: the image renderer cannot read webp.
 */
export async function loadStackPng(): Promise<string> {
  "use cache";
  cacheLife("max");
  const file = await readFile(join(process.cwd(), "src/assets/stack-open.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}
