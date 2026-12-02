import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "UGC & Always-On — Clip Vault",
  description:
    "Creator-led UGC and always-on short-form video built for AI, SaaS, and consumer apps—without founder filming overhead.",
};

const DATA: ServicePageData = {
  eyebrow: "UGC & Always-On",
  headlineLine1: "Creator-led UGC that",
  headlineLine2: "ships every single week.",
  description:
    "We source vetted creators, write high-retention hooks, and edit native Reels, TikToks, and Shorts so your product stays in feeds daily with zero founder filming.",
  ctaLabel: "Book a call",
  featuresTitle: "What’s included in UGC & Always-On",
  featuresSubtitle:
    "A repeatable creator and editing engine built for compounding organic reach and paid creative testing.",
  features: [
    {
      title: "Creator Sourcing & Briefs",
      description:
        "We match your product with vetted tech, AI, and lifestyle creators and handle outreach, creative briefs, and shoot direction end-to-end.",
    },
    {
      title: "Hook & Script Iteration",
      description:
        "Weekly hook testing across pain-point, demo-first, and reaction angles so winning formats get doubled down on fast.",
    },
    {
      title: "Native Editing for Reels/TikTok/Shorts",
      description:
        "Fast-paced UGC cuts with authentic captions, product screen-recordings, and organic pacing that blends straight into For You feeds.",
    },
    {
      title: "Always-On Weekly Publishing",
      description:
        "Consistent weekly creative drops ready for organic posting and paid social whitelisting—no empty content calendar weeks.",
    },
  ],
  stats: [
    { value: "60+", label: "UGC & always-on videos shipped per month" },
    { value: "48h", label: "Average edit turnaround per batch" },
    { value: "0h", label: "Founder filming time required" },
  ],
  stepsTitle: "How UGC & Always-On runs",
  steps: [
    {
      step: "Step 01",
      title: "Lock ICP, angles & creator roster",
      description:
        "We align on your buyer personas, winning product use cases, and hand-pick creators who fit your brand voice.",
    },
    {
      step: "Step 02",
      title: "Script hooks & capture raw takes",
      description:
        "Creators record multiple hook variations and authentic product walkthroughs from our structured shot lists.",
    },
    {
      step: "Step 03",
      title: "Edit, ship & iterate weekly",
      description:
        "We deliver platform-native edits every week and feed top-performing hooks straight into the next production cycle.",
    },
  ],
};

export default function UgcServicePage() {
  return <ServicePageTemplate data={DATA} />;
}
