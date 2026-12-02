import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Launch Week Sprints — Clip Vault",
  description:
    "Turn your product drop, demo, or keynote into a full week of native clips built to spread across X, Reels, Shorts, and LinkedIn.",
};

const DATA: ServicePageData = {
  eyebrow: "Launch Week Sprints",
  headlineLine1: "One launch drop.",
  headlineLine2: "A full week of clips.",
  description:
    "We turn your product demo, keynote, or raw walkthrough into native short-form clips engineered to own launch week across X, Reels, Shorts, and LinkedIn.",
  ctaLabel: "Book launch sprint",
  featuresTitle: "What’s included in Launch Week Sprints",
  featuresSubtitle:
    "Everything required to turn a single product release into sustained multi-feed momentum.",
  features: [
    {
      title: "Launch Narrative & Hook Mapping",
      description:
        "We extract the sharpest product moments, contrarian angles, and scroll-stopping opening 3 seconds before a single frame is cut.",
    },
    {
      title: "Multi-Format Native Editing",
      description:
        "Every clip is cut and paced natively for X video, YouTube Shorts, Instagram Reels, and LinkedIn—never lazy cross-posts.",
    },
    {
      title: "Motion Graphics & UI Callouts",
      description:
        "Clean zoom pans, crisp typography, and product UI highlights that make complex workflows effortless to follow on mobile.",
    },
    {
      title: "7-Day Launch Rollout Cadence",
      description:
        "Sequenced daily deliverables timed around your launch announcement, follow-up threads, and customer proof moments.",
    },
  ],
  stats: [
    { value: "12–18", label: "Native clips shipped per launch sprint" },
    { value: "72h", label: "From raw demo handoff to launch-ready pack" },
    { value: "4", label: "Native aspect & pacing formats covered" },
  ],
  stepsTitle: "How a Launch Sprint runs",
  steps: [
    {
      step: "Step 01",
      title: "Drop raw footage & launch notes",
      description:
        "Send us your announcement script, Loom walkthrough, or Figma prototype along with your target launch date.",
    },
    {
      step: "Step 02",
      title: "We cut, pace & polish",
      description:
        "Our editors build your hero cutdowns, vertical spin-offs, and motion callouts with zero heavy review bottlenecks.",
    },
    {
      step: "Step 03",
      title: "Publish across every feed",
      description:
        "Receive organized, platform-ready files and hook copy so your launch stays top-of-feed all week long.",
    },
  ],
};

export default function LaunchSprintsPage() {
  return <ServicePageTemplate data={DATA} />;
}
