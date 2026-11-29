/**
 * The one rule for whether search engines may index a deployment, shared by
 * next.config.ts (X-Robots-Tag header) and src/lib/seo.ts (meta robots, robots.txt).
 * Indexable only when the site is launched and this is the production deployment.
 * Vercel previews and the review address (a branch domain) never are. Local builds follow `launched`.
 * No imports: next.config.ts loads this file directly.
 */
export function isIndexable(launched: boolean, vercelEnv: string | undefined): boolean {
  if (!launched) return false;
  return vercelEnv === undefined || vercelEnv === "production";
}
