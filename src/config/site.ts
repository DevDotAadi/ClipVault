export const SITE_URL = "https://clipvault.example.com";
export const BOOKING_URL = "https://calendly.com/booking";
export const BEYOND_SEARCH_URL = "https://beyondsearch.example.com";
export const CONTACT_EMAIL = "thebeyondsearch@gmail.com";
export const SHOW_RESULTS = true;

export const PLATFORMS = [
  "YouTube Shorts",
  "Instagram Reels",
  "TikTok",
  "LinkedIn",
  "X",
] as const;

export type Platform = (typeof PLATFORMS)[number];

export const PLATFORMS_LIST_TEXT = `${PLATFORMS.slice(0, -1).join(", ")} and ${PLATFORMS[PLATFORMS.length - 1]}`;

export const SOCIAL = {
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
  tiktok: "https://tiktok.com",
  linkedin: "https://linkedin.com",
  x: "https://x.com",
} as const;

export const SITE_NAME = "Clip Vault";
export const SITE_TITLE = "Clip Vault | Short form distribution by The Beyond Search";
export const SITE_DESCRIPTION = `Short form distribution for startups and builders across ${PLATFORMS_LIST_TEXT}.`;
