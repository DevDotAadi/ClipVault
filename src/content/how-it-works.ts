import { PLATFORMS_LIST_TEXT } from "@/config/site";

export interface HowItWorksStep {
  number: string;
  title: string;
  body: string;
  illustration: "dropzone" | "timeline" | "schedule" | "chart";
}

export const STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Send us footage",
    body: "Share your demo, launch video, podcast or raw founder footage. Send a link or upload a file and we take it from there.",
    illustration: "dropzone",
  },
  {
    number: "02",
    title: "We cut the clips",
    body: "We pull the strongest moments and edit them into short vertical clips with captions, hooks and pacing made for the feed.",
    illustration: "timeline",
  },
  {
    number: "03",
    title: "We post everywhere",
    body: `Your clips go out across ${PLATFORMS_LIST_TEXT} on a steady schedule.`,
    illustration: "schedule",
  },
  {
    number: "04",
    title: "We track and improve",
    body: "We watch what performs and double down on the formats that earn attention.",
    illustration: "chart",
  },
];
