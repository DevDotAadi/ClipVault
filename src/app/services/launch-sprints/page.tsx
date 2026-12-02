import type { Metadata } from "next";
import ServicePageTemplate, {
  type ServicePageData,
} from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Launch Sprints | Clip Vault",
  description:
    "48 hour launch week sprints that turn your product demo or keynote into 30+ native clips across X, Reels, Shorts, and LinkedIn.",
};

const DATA: ServicePageData = {
  eyebrow: "Launch Sprints",
  headlineLine1: "One launch drop.",
  headlineLine2: "Thirty native clips.",
  description:
    "In 48 hours we turn your product demo, keynote, or walkthrough into 30+ native clips with tested hooks and a full multi platform rollout across X, Reels, Shorts, and LinkedIn.",
  ctaLabel: "Book a call",
  featuresTitle: "What's included in a Launch Sprint",
  featuresSubtitle:
    "A 48 hour sprint built to make one launch drop own the week across every feed.",
  features: [
    {
      title: "Hook Variations Built to Test",
      description:
        "We pull the sharpest moments from your demo or keynote, then cut multiple opening hooks so the best angle wins fast.",
    },
    {
      title: "30+ Native Clips Per Sprint",
      description:
        "Every clip is cut, paced, and captioned for its platform instead of cropped from one master file.",
    },
    {
      title: "Multi Platform Rollout",
      description:
        "We sequence delivery for X, Reels, Shorts, and LinkedIn so your launch stays in feed across the week.",
    },
    {
      title: "48 Hour Turnaround",
      description:
        "Send raw footage and launch notes, and receive an organized pack of launch ready clips within two days.",
    },
  ],
  stats: [
    { value: "30+", label: "Native clips delivered per launch sprint" },
    { value: "48h", label: "From raw footage to launch ready pack" },
    { value: "4", label: "Platforms covered: X, Reels, Shorts, LinkedIn" },
  ],
  stepsTitle: "How a Launch Sprint runs",
  steps: [
    {
      step: "Step 01",
      title: "Send footage and launch notes",
      description:
        "Share your demo, keynote, or walkthrough along with the date and message for launch day.",
    },
    {
      step: "Step 02",
      title: "We cut hooks and native edits",
      description:
        "Our team builds hook variations and platform specific cuts with clean motion callouts.",
    },
    {
      step: "Step 03",
      title: "Publish across every feed",
      description:
        "You get organized, platform ready files and copy so the rollout starts on time.",
    },
  ],
};

export default function LaunchSprintsPage() {
  return <ServicePageTemplate data={DATA} />;
}
