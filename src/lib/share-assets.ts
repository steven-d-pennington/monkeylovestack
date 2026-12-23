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

/** Steven's original logo art (Stack hugging the circuit cloud), 400px, as a data URL for generated images. */
export async function loadOriginalLogoPng(): Promise<string> {
  "use cache";
  cacheLife("max");
  const file = await readFile(join(process.cwd(), "src/assets/stack-original.png"));
  return `data:image/png;base64,${file.toString("base64")}`;
}
