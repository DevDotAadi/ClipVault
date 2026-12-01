import { PLATFORMS } from "@/config/site";

export interface ResultMetric {
  number: string;
  captionLine1: string;
  captionLine2: string;
}

export const RESULTS: ResultMetric[] = [
  {
    number: String(PLATFORMS.length),
    captionLine1: "Native platforms shipped from",
    captionLine2: "every raw founder recording",
  },
  {
    number: "48h",
    captionLine1: "Turnaround from raw footage",
    captionLine2: "to publish-ready cutdowns",
  },
  {
    number: "100%",
    captionLine1: "Founder-owned accounts with",
    captionLine2: "zero third-party lock-in",
  },
];
