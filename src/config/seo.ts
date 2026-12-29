import { GAME_TITLE, STUDIO_NAME } from "@/config/siteConfig";

export const SITE_URL = "https://ninthvandal.com";

export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: `${GAME_TITLE} key art from ${STUDIO_NAME}`,
} as const;

export const HOME_TITLE = `${GAME_TITLE} — Survival Horror FPS | ${STUDIO_NAME}`;

export const HOME_DESCRIPTION =
  "Where Saints Sleep is an actioncam survival horror FPS from Ninth Vandal. A first-person shooter following reporter Emma through Kyiv. Available Jan 2027.";

export function absoluteUrl(path = "/"): string {
  if (path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.endsWith("/") ? normalized : `${normalized}/`}`;
}
