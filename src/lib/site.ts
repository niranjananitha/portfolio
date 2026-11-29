// Canonical origin, resolved at build time:
// 1. SITE_URL, if the owner sets a custom domain (Vercel → Settings → Environment Variables).
// 2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel sets on every build to the project's production domain.
// 3. A local fallback for builds outside Vercel. It is not a factual claim, just where local builds point.
const fromVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.SITE_URL ?? (fromVercel ? `https://${fromVercel}` : "http://localhost:4173")
).replace(/\/$/, "");
