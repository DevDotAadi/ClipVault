import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Founder Media | Clip Vault",
  description:
    "Turn founder podcasts, interviews, and product walkthroughs into a recurring executive media presence across X, LinkedIn, and YouTube.",
};

const DATA: ServicePageData = {
  eyebrow: "Founder Media",
  headlineLine1: "One recording.",
  headlineLine2: "A month of presence.",
  description:
    "We turn founder podcasts, interviews, and product walkthroughs into a recurring executive media presence across X, LinkedIn, and YouTube with minimal founder time.",
  ctaLabel: "Book a call",
  featuresTitle: "What's included in Founder Media",
  featuresSubtitle:
    "A repeatable media engine for founders who want authority without a full content calendar.",
  features: [
    {
      title: "Podcast and Interview Mining",
      description:
        "We pull the strongest takes from your existing podcasts, interviews, and panels.",
    },
    {
      title: "Product Walkthrough Cuts",
      description:
        "Founder led demos and walkthroughs become short, clear clips that explain what you build.",
    },
    {
      title: "Native Delivery",
      description:
        "Every clip is sized, captioned, and paired with post copy for X, LinkedIn, and YouTube.",
    },
    {
      title: "Minimal Founder Time",
      description:
        "One recording session can supply weeks of clips, so your calendar stays focused on the company.",
    },
  ],
  stats: [
    { value: "30m", label: "Founder recording time per month" },
    { value: "20+", label: "Executive clips delivered monthly" },
    { value: "3", label: "Core channels: X, LinkedIn, YouTube" },
  ],
  stepsTitle: "How Founder Media runs",
  steps: [
    {
      step: "Step 01",
      title: "Record one session",
      description:
        "Drop in a podcast, interview, or product walkthrough, or record a short guided session with us.",
    },
    {
      step: "Step 02",
      title: "We mine and edit",
      description:
        "Our editors isolate the sharpest insights and polish pacing, captions, and audio.",
    },
    {
      step: "Step 03",
      title: "Stay visible every week",
      description:
        "Clips publish across X, LinkedIn, and YouTube so your point of view stays in front of buyers.",
    },
  ],
};

export default function FounderMediaPage() {
  return <ServicePageTemplate data={DATA} />;
}
