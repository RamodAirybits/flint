/**
 * Canonical site origin — used wherever an absolute URL is required
 * (structured data, og:url, canonical links).
 *
 * Override via the VITE_SITE_URL env variable for staging / preview deployments.
 */
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ??
  "https://flintindustrial.com";

/** Build a fully-qualified URL from a path (always starts with /) */
export function absUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
