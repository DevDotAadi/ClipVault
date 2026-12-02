import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Founder Content Engine — Clip Vault",
  description:
    "Turn one 30-minute founder recording or podcast into a month of sharp, native short-form clips.",
};

const DATA: ServicePageData = {
  eyebrow: "Founder Content Engine",
  headlineLine1: "Thirty minutes of raw talk.",
  headlineLine2: "A month of founder presence.",
  description:
    "We extract the sharpest takes from your podcasts, customer calls, and founder recordings—turning them into authoritative daily clips.",
  ctaLabel: "Book a call",
  featuresTitle: "What’s included in Founder Content Engine",
  featuresSubtitle:
    "Designed for busy founders who want high-signal distribution without becoming full-time content creators.",
  features: [
    {
      title: "Guided Async Prompts",
      description:
        "No blank-page anxiety—we send weekly 5-minute question prompts based on what’s trending in your market.",
    },
    {
      title: "Podcast & Webinar Mining",
      description:
        "Already recording panels, podcasts, or town halls? We pull every high-conviction soundbite automatically.",
    },
    {
      title: "Editorial Sound & Caption Craft",
      description:
        "Clean audio mastering, tight dead-air removal, and tasteful typography that elevates founder authority.",
    },
    {
      title: "X & LinkedIn Native Delivery",
      description:
        "Sized, captioned, and paired with tight post copy so your personal and company feeds stay active effortlessly.",
    },
  ],
  stats: [
    { value: "30m", label: "Monthly founder recording time needed" },
    { value: "20+", label: "Polished founder clips delivered monthly" },
    { value: "48h", label: "Turnaround from raw upload to ready clips" },
  ],
  stepsTitle: "How Founder Content runs",
  steps: [
    {
      step: "Step 01",
      title: "Record one casual session",
      description:
        "Hop on a 30-minute guided riff or drop in your latest podcast and keynote recordings.",
    },
    {
      step: "Step 02",
      title: "We mine & edit every insight",
      description:
        "Our editors isolate the sharpest stories, add subtle B-roll or UI context, and polish pacing.",
    },
    {
      step: "Step 03",
      title: "Stay top-of-mind daily",
      description:
        "Publish consistently across X, LinkedIn, Reels, and Shorts while staying focused on shipping product.",
    },
  ],
};

export default function FounderContentPage() {
  return <ServicePageTemplate data={DATA} />;
}
