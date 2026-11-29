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
