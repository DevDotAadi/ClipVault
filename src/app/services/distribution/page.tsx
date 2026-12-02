import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Distribution & Clip Network — Clip Vault",
  description:
    "Scale organic reach across X, YouTube Shorts, Instagram Reels, and TikTok with coordinated multi-channel clip distribution.",
};

const DATA: ServicePageData = {
  eyebrow: "Distribution & Clip Network",
  headlineLine1: "Clips don’t compound",
  headlineLine2: "sitting in a Google Drive.",
  description:
    "We pair high-retention clipping with coordinated multi-account distribution so your product stories break out across X, Reels, Shorts, and TikTok.",
  ctaLabel: "Book a call",
  featuresTitle: "What’s included in Distribution & Clip Network",
  featuresSubtitle:
    "Built for teams that want repeatable volume, cross-feed reach, and measurable view velocity.",
  features: [
    {
      title: "Multi-Account Clip Seeding",
      description:
        "Distribute cutdowns, product reactions, and founder insights across niche vertical pages and brand channels.",
    },
    {
      title: "Platform-Specific Packaging",
      description:
        "Custom thumbnails, titles, captions, and opening frames tailored to each algorithm’s retention signals.",
    },
    {
      title: "Real-Time Format Doubling",
      description:
        "When a hook or angle spikes, we spin up rapid variations within 24 hours to ride the algorithmic wave.",
    },
    {
      title: "Weekly View & Retention Reporting",
      description:
        "Clear breakdowns of impressions, 3-second hold rates, and top-converting clips—without vanity fluff.",
    },
  ],
  stats: [
    { value: "4", label: "Primary short-form distribution networks" },
    { value: "24h", label: "Spin-up time on breakout clip variations" },
    { value: "100%", label: "Native uploads & metadata optimization" },
  ],
  stepsTitle: "How the Clip Network runs",
  steps: [
    {
      step: "Step 01",
      title: "Audit channels & source material",
      description:
        "We map your existing podcasts, demos, and founder clips into a structured distribution backlog.",
    },
    {
      step: "Step 02",
      title: "Package & seed daily waves",
      description:
        "Clips go live on a steady cadence across X, Shorts, Reels, and TikTok with tailored hooks and captions.",
    },
    {
      step: "Step 03",
      title: "Compound winning angles",
      description:
        "Every week we prune underperformers and scale the formats driving profile visits and product signups.",
    },
  ],
};

export default function DistributionServicePage() {
  return <ServicePageTemplate data={DATA} />;
}
