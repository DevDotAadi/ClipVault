import { PLATFORMS_LIST_TEXT, type Platform } from "@/config/site";

export interface ClipFormat {
  title: string;
  subtitle: string;
}

export const CLIP_FORMATS: ClipFormat[] = [
  { title: "Product Demos", subtitle: "Screen & walkthroughs" },
  { title: "Launch Videos", subtitle: "Announcements & reveals" },
  { title: "Founder Stories", subtitle: "Origin & vision takes" },
  { title: "Podcast Episodes", subtitle: "Long-form interviews" },
  { title: "Feature Updates", subtitle: "Changelog & releases" },
  { title: "Customer Calls", subtitle: "Real user reactions" },
  { title: "Keynote Talks", subtitle: "Stage & conference clips" },
  { title: "Build in Public", subtitle: "Weekly progress logs" },
  { title: "Investor Updates", subtitle: "Milestone recaps" },
  { title: "Raw Looms", subtitle: "Unedited founder recordings" },
];

export interface PlaybookItem {
  id: string;
  tag: string;
  cadence: string;
  title: string;
  bullets: string[];
  visualType: "sprint" | "matrix" | "sync";
  captionTitle: string;
  captionSubtitle: string;
}

export const PLAYBOOKS: PlaybookItem[] = [
  {
    id: "launch-sprint",
    tag: "Playbook 01",
    cadence: "Launch week",
    title: "One launch video. A full week of distribution.",
    bullets: [
      "Cut into multiple vertical hooks and angles",
      `Formatted natively for ${PLATFORMS_LIST_TEXT}`,
      "Scheduled across launch week to sustain momentum",
    ],
    visualType: "sprint",
    captionTitle: "Launch Week Sprint",
    captionSubtitle: "Multi-day clip rollout",
  },
  {
    id: "founder-cadence",
    tag: "Playbook 02",
    cadence: "Ongoing",
    title: "Raw founder footage turned into a steady feed.",
    bullets: [
      "Send Looms, calls, or unedited founder takes",
      "Edited with clean captions, pacing, and visual hooks",
      "Consistent weekly publishing without studio overhead",
    ],
    visualType: "matrix",
    captionTitle: "Founder-Led Cadence",
    captionSubtitle: "Always-on short-form",
  },
  {
    id: "beyond-search-addon",
    tag: "Playbook 03",
    cadence: "The Beyond Search",
    title: "Build the product. Plan the launch alongside it.",
    bullets: [
      "Available as the launch add-on for The Beyond Search clients",
      "Capture product milestones while the build is happening",
      "Ship day-one distribution the moment you go live",
    ],
    visualType: "sync",
    captionTitle: "The Beyond Search Add-On",
    captionSubtitle: "Build-to-launch sync",
  },
];

export interface NativePreviewItem {
  id: string;
  platform: Platform;
  formatLabel: string;
  hook: string;
  caption: string;
  aspect: "9:16" | "16:9";
}

export const NATIVE_PREVIEWS: NativePreviewItem[] = [
  {
    id: "yt-1",
    platform: "YouTube Shorts",
    formatLabel: "9:16 Vertical",
    hook: "Why we rebuilt our onboarding in 48 hours",
    caption: "Tight 3-second visual hook with centered dynamic captions.",
    aspect: "9:16",
  },
  {
    id: "ig-1",
    platform: "Instagram Reels",
    formatLabel: "9:16 Vertical",
    hook: "Watch how fast this ships from prompt to live",
    caption: "Clean safe-zone framing kept clear of Reels UI overlays.",
    aspect: "9:16",
  },
  {
    id: "tt-1",
    platform: "TikTok",
    formatLabel: "9:16 Vertical",
    hook: "Most launch videos lose people in the first 2 seconds",
    caption: "Fast-cut product demo paired with founder voiceover.",
    aspect: "9:16",
  },
  {
    id: "li-1",
    platform: "LinkedIn",
    formatLabel: "4:5 / 16:9 Native",
    hook: "What we learned shipping our v2 to early teams",
    caption: "Founder-led story cut for silent autoplay with crisp subtitles.",
    aspect: "16:9",
  },
  {
    id: "x-1",
    platform: "X",
    formatLabel: "16:9 / Square",
    hook: "Here is the exact workflow behind our launch",
    caption: "High-contrast timeline cut built for fast feed scrolling.",
    aspect: "16:9",
  },
  {
    id: "yt-2",
    platform: "YouTube Shorts",
    formatLabel: "9:16 Vertical",
    hook: "Behind the scenes of our latest product release",
    caption: "Extracted from a 20-minute founder walkthrough.",
    aspect: "9:16",
  },
];

export interface ComparisonColumn {
  title: string;
  subtitle: string;
  highlighted?: boolean;
  points: string[];
}

export const COMPARISON_COLUMNS: ComparisonColumn[] = [
  {
    title: "In-house / DIY",
    subtitle: "Founders or engineers editing between sprints",
    points: [
      "Pulls builders away from shipping product",
      "Inconsistent posting once launch week ends",
      "One export shared everywhere without native framing",
      "No systematic hook or format iteration",
    ],
  },
  {
    title: "Traditional Agency",
    subtitle: "High-retainer video production houses",
    points: [
      "Built for big brand shoots, not fast product launches",
      "Weeks of back-and-forth before a single clip ships",
      "Delivers raw files and leaves distribution to you",
      "Heavy retainers and rigid multi-month contracts",
    ],
  },
  {
    title: "Clip Vault",
    subtitle: "Dedicated short-form distribution for startups",
    highlighted: true,
    points: [
      "Send existing demos, Looms, or raw founder footage",
      "Edited with hooks, captions, and pacing for the feed",
      `Published natively across ${PLATFORMS_LIST_TEXT}`,
      "Built as the launch add-on for The Beyond Search",
    ],
  },
];
