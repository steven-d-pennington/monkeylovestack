import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads brand color values from src/styles/tokens.css, for places that cannot
 * use CSS variables (generated share images and icons). The token file stays
 * the only home of literal colors.
 */
export function rootToken(name: string, css = readFileSync(join(process.cwd(), "src/styles/tokens.css"), "utf8")): string {
  const root = css.match(/:root\s*\{([\s\S]*?)\}/)?.[1] ?? "";
  const value = root.match(new RegExp(`--t-${name}\\s*:\\s*([^;]+);`))?.[1]?.trim();
  if (!value) throw new Error(`Token --t-${name} not found in :root of tokens.css`);
  return value;
}
