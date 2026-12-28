/**
 * Central site configuration for ninthvandal.com.
 * Fill the null slots when real values exist. Never invent store URLs or emails.
 */

export const STUDIO_NAME = "Ninth Vandal";
export const STUDIO_DOMAIN = "ninthvandal.com";
export const GAME_TITLE = "Where Saints Sleep";
export const COPYRIGHT = "© 2026 Ninth Vandal";

/**
 * Official Epic Games Store product URL.
 * Leave `null` until the store page is public. Do not guess a slug.
 * When set, Hero and Game CTAs link directly to this URL.
 */
export const EPIC_STORE_URL: string | null = null;

/** In-page target used while the Epic Games Store page is still in review. */
export const EPIC_COMING_SOON_HREF = "#epic-coming-soon";

/**
 * Public press / inquiries address.
 * Leave `null` until a studio mailbox is ready. Do not publish a personal email.
 */
export const PRESS_EMAIL: string | null = null;

/**
 * Public support / contact address.
 * Leave `null` until a studio mailbox is ready. Do not publish a personal email.
 */
export const CONTACT_EMAIL: string | null = null;

export const siteConfig = {
  studioName: STUDIO_NAME,
  studioDomain: STUDIO_DOMAIN,
  gameTitle: GAME_TITLE,
  copyright: COPYRIGHT,
  epicStoreUrl: EPIC_STORE_URL,
  epicComingSoonHref: EPIC_COMING_SOON_HREF,
  pressEmail: PRESS_EMAIL,
  contactEmail: CONTACT_EMAIL,
  price: "$24.99",
  plannedReleaseDate: "January 15, 2027",
  storeReleaseLabel: "Available Jan 2027",
  epicCtaLabel: "Coming Soon on Epic Games Store",
  platforms: {
    pc: "PC — Epic Games Store",
    xbox: "Xbox Series X|S planned",
  },
} as const;

export function epicCtaHref(): string {
  return siteConfig.epicStoreUrl ?? siteConfig.epicComingSoonHref;
}

export function isEpicStoreLive(): boolean {
  return Boolean(siteConfig.epicStoreUrl);
}
