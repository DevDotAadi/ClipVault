export type LaunchMixIcon =
  | "MonitorPlay"
  | "PenLine"
  | "Megaphone"
  | "Presentation"
  | "Scissors"
  | "Share2"
  | "Cpu"
  | "Film";

export interface CaseStudy {
  id: string;
  slug: string;
  company: string;
  companyIcon: string; // logo/avatar URL
  date: string;
  headline: string; // punchy 2-line outcome headline
  launchMix: { icon: LaunchMixIcon; label: string }[];
  resultMetric: string; // specific viral driver/metric for the launch
  ourPlaybook: string; // how Clip Vault replicates the distribution playbook
  mediaUrl: string; // 16:9 poster/thumbnail
  fallbackMediaUrl?: string; // fallback thumbnail
  videoUrl?: string; // local self-hosted video
  platform: "youtube" | "x";
  founderName: string;
  founderRole: string;
  founderAvatar: string;
  launchUrl: string;
  breakdownHref: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "manus",
    slug: "manus",
    company: "Manus",
    companyIcon: "/case-studies/logos/manus.png",
    date: "Mar 2025",
    headline: "General AI agent demo that pulled 5.7M views on YouTube.",
    launchMix: [
      { icon: "MonitorPlay", label: "Product demo" },
      { icon: "PenLine", label: "Scripting & pacing" },
      { icon: "Megaphone", label: "X amplification" },
    ],
    resultMetric:
      "5.7M YouTube views + global X feed takeover via real-task clips",
    ourPlaybook:
      "Slice 1 flagship demo into 30+ hook-first short clips across X, Reels & Shorts",
    mediaUrl: "https://i.ytimg.com/vi/K27diMbCsuw/maxresdefault.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/K27diMbCsuw/hqdefault.jpg",
    videoUrl: "/case-studies/manus.mp4?v=2",
    platform: "youtube",
    founderName: "Yichao 'Peak' Ji",
    founderRole: "Co-founder & Chief Scientist, Manus",
    founderAvatar: "/case-studies/avatars/manus.png",
    launchUrl: "https://www.youtube.com/watch?v=K27diMbCsuw",
    breakdownHref: "/case-studies/manus",
  },
  {
    id: "devin",
    slug: "cognition",
    company: "Cognition",
    companyIcon: "/case-studies/logos/devin.png",
    date: "Mar 2024",
    headline: "First AI software engineer demo that took over X.",
    launchMix: [
      { icon: "MonitorPlay", label: "Product demo" },
      { icon: "PenLine", label: "Scripting & pacing" },
      { icon: "Megaphone", label: "X amplification" },
    ],
    resultMetric:
      "20M+ views on X within 48 hours from a brand-new account",
    ourPlaybook:
      "Slice 1 tight 2-minute demo into 25+ hook-first clips across X, Reels & Shorts",
    mediaUrl: "/case-studies/devin-poster.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/fjHtjT7GO1c/hqdefault.jpg",
    videoUrl: "/case-studies/devin-cognition.mp4",
    platform: "youtube",
    founderName: "Scott Wu",
    founderRole: "Co-founder & CEO, Cognition",
    founderAvatar: "/case-studies/avatars/scott-wu.png",
    launchUrl: "https://www.youtube.com/watch?v=fjHtjT7GO1c",
    breakdownHref: "/case-studies/cognition",
  },
  {
    id: "gpt-6-astra",
    slug: "gpt-6-astra",
    company: "OpenAI",
    companyIcon: "/case-studies/logos/openai.png",
    date: "Sep 2026",
    headline: "Flagship GPT-6 Astra reveal that took over every tech feed.",
    launchMix: [
      { icon: "Presentation", label: "Keynote reveal" },
      { icon: "Scissors", label: "Short-form clipping" },
      { icon: "Share2", label: "Multi-feed rollout" },
    ],
    resultMetric:
      "140M views on the official X launch post + clipped short-form wave across X, Reels & Shorts",
    ourPlaybook:
      "Real-time clipping sprints that turn flagship product demos into day-one feed saturation",
    mediaUrl: "/case-studies/gpt-6-astra-thumb.jpg",
    fallbackMediaUrl: "/case-studies/gpt-6-astra.jpg",
    videoUrl: "/case-studies/gpt-6-astra-web.mp4",
    platform: "x",
    founderName: "OpenAI",
    founderRole: "GPT-6 Astra Launch",
    founderAvatar: "/case-studies/avatars/openai.png",
    launchUrl: "https://x.com/OpenAI/status/2095595741528125780",
    breakdownHref: "/case-studies/gpt-6-astra",
  },
  {
    id: "subvocal",
    slug: "subvocal",
    company: "Subvocal",
    companyIcon: "/case-studies/logos/subvocal.png",
    date: "Oct 30, 2026",
    headline:
      "A silent-speech glasses reveal that hit 12.2M views on X.",
    launchMix: [
      { icon: "Cpu", label: "Hardware film" },
      { icon: "Film", label: "Visual storytelling" },
      { icon: "Megaphone", label: "Launch amplification" },
    ],
    resultMetric:
      "12.2M X views, 26.1K likes & 12.5K bookmarks on the $1.3M YC announcement",
    ourPlaybook:
      "Pair a counter-intuitive hardware hook with live demo clips across founder feeds",
    mediaUrl: "/case-studies/subvocal-poster.jpg",
    videoUrl: "/case-studies/subvocal.mp4",
    platform: "x",
    founderName: "Aarush Yadav",
    founderRole: "Co-founder & CEO, Subvocal",
    founderAvatar: "/case-studies/subvocal-avatar.jpg",
    launchUrl: "https://x.com/AarushYadav47/status/2116198463847408066",
    breakdownHref: "/case-studies/subvocal",
  },
  {
    id: "clicky",
    slug: "clicky",
    company: "Clicky",
    companyIcon: "/case-studies/logos/clicky.png",
    date: "Apr 22, 2026",
    headline:
      "A 'hi, I'm Clicky' debut intro that pulled 18K views on X.",
    launchMix: [
      { icon: "Film", label: "Character film" },
      { icon: "PenLine", label: "Scripting & pacing" },
      { icon: "Share2", label: "Multi-feed rollout" },
    ],
    resultMetric:
      "18K X views, 220 likes & 41 bookmarks on the debut @heyclicky intro post",
    ourPlaybook:
      "Turn a character-led product intro into short, replayable clips across founder and product feeds",
    mediaUrl: "/case-studies/clicky-poster.jpg",
    videoUrl: "/case-studies/clicky.mp4",
    platform: "x",
    founderName: "heyclicky",
    founderRole: "Your friendly neighborhood cursor",
    founderAvatar: "/case-studies/clicky-avatar.jpg",
    launchUrl: "https://x.com/heyclicky/status/2047030910252691693",
    breakdownHref: "/case-studies/clicky",
  },
];
