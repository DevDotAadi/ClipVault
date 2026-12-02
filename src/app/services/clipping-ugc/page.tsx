import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Clipping & UGC | Clip Vault",
  description:
    "Always on daily clipping and vetted UGC creators with weekly hook testing across Reels, TikTok, and Shorts.",
};

const DATA: ServicePageData = {
  eyebrow: "Clipping & UGC",
  headlineLine1: "Always on clips.",
  headlineLine2: "Built for the feed.",
  description:
    "We pair daily clipping from your raw footage with vetted UGC creators, weekly hook testing, and native publishing across Reels, TikTok, and Shorts.",
  ctaLabel: "Book a call",
  featuresTitle: "What's included in Clipping & UGC",
  featuresSubtitle:
    "A steady content engine that keeps your product in feed every week without founder filming.",
  features: [
    {
      title: "Daily Clipping From Raw Footage",
      description:
        "Send podcasts, demos, calls, or long form video and we cut the strongest moments into daily clips.",
    },
    {
      title: "Vetted UGC Creators",
      description:
        "We match your product with creators who fit your voice, then handle briefs, shot lists, and delivery.",
    },
    {
      title: "Weekly Hook Testing",
      description:
        "Every week we test new opening angles and double down on the hooks that hold attention.",
    },
    {
      title: "Native Publishing",
      description:
        "Edits are paced and captioned for Reels, TikTok, and Shorts so they blend into each feed.",
    },
  ],
  stats: [
    { value: "60+", label: "Native videos shipped every month" },
    { value: "7", label: "Days a week of always on coverage" },
    { value: "0h", label: "Founder filming time required" },
  ],
  stepsTitle: "How Clipping & UGC runs",
  steps: [
    {
      step: "Step 01",
      title: "Share raw footage and goals",
      description:
        "Send your long form videos, demos, or call recordings along with the angles you want tested.",
    },
    {
      step: "Step 02",
      title: "We clip, brief, and edit",
      description:
        "Our team cuts daily clips, briefs vetted creators, and builds native edits for each platform.",
    },
    {
      step: "Step 03",
      title: "Publish and test weekly",
      description:
        "Clips ship on a steady cadence while winning hooks feed the next production cycle.",
    },
  ],
};

export default function ClippingUgcPage() {
  return <ServicePageTemplate data={DATA} />;
}
