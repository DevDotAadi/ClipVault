import { BEYOND_SEARCH_URL, PLATFORMS_LIST_TEXT } from "@/config/site";

export interface ServiceItem {
  title: string;
  body: string;
  illustration: "clips" | "platforms" | "phone";
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Launch clips",
    body: "We cut your demo, launch video or founder footage into short vertical clips with hooks, captions and pacing built for the feed.",
    illustration: "clips",
  },
  {
    title: "Posting and distribution",
    body: `We publish across ${PLATFORMS_LIST_TEXT} on a steady schedule, so your launch keeps showing up.`,
    illustration: "platforms",
  },
  {
    title: "Founder content",
    body: "Ongoing short-form content from your story, your builds and your takes, so your audience grows with the product.",
    illustration: "phone",
  },
];

export const CROSS_SELL = {
  title: "Built your product with The Beyond Search?",
  body: "Clip Vault is the launch add-on.",
  linkText: "Meet The Beyond Search",
  linkHref: BEYOND_SEARCH_URL,
};
