export type BreakdownSide = "text-left" | "media-left";

export interface LaunchBreakdown {
  id: string;
  company: string;
  date: string;
  headline: string;
  bullets: [string, string, string];
  mediaUrl: string;
  avatarUrl?: string;
  founderName: string;
  founderRole: string;
  launchUrl: string;
  breakdownUrl: string;
  side: BreakdownSide;
  brandIcon?: string;
}

export const LAUNCH_BREAKDOWNS: LaunchBreakdown[] = [
  {
    id: "truffle",
    company: "Truffle",
    date: "Nov 30, 2026",
    headline:
      "Truffle turned a silent-night computer into a 2.3M-view launch.",
    bullets: [
      "↳ Short-form wave + X amplification",
      "↳ 2.3M views on X in 48 hours across founder + clip network",
      "↳ Our playbook: 30+ high-retention cuts deployed across X, Reels & Shorts on launch day",
    ],
    mediaUrl: "/thumbnails/truffle-computer.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2124991442066305024/YW56KMaS_200x200.jpg",
    founderName: "truffle",
    founderRole: "AI hardware",
    launchUrl: "https://x.com/itsalltruffles/status/2127462674107859063",
    breakdownUrl: "/case-studies/truffle",
    side: "text-left",
  },
  {
    id: "aidan",
    company: "Aidan",
    date: "Nov 30, 2026",
    headline:
      "Aidan launched to GA with a 2.4M-view AI OS distribution sprint.",
    bullets: [
      "↳ Founder-led launch + X amplification",
      "↳ 2.4M views on X in 48 hours",
      "↳ Our playbook: native cuts across X, Reels & Shorts timed to the GA announcement",
    ],
    mediaUrl: "/thumbnails/nim-ravid-aidan.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2077265663870349312/qkJvVqUz_200x200.jpg",
    founderName: "Nim Ravid",
    founderRole: "Founder, Aidan",
    launchUrl: "https://x.com/Nim_Ravid1/status/2127448394058871148",
    breakdownUrl: "/case-studies/aidan",
    side: "media-left",
  },
  {
    id: "scaledown",
    company: "Scaledown",
    date: "Dec 1, 2026",
    headline:
      "Scaledown's $5M pre-seed hit 110K views with a founder-first clip rollout.",
    bullets: [
      "↳ Pre-seed fundraise + AI models",
      "↳ 110K views on X across founder + clip network",
      "↳ Our playbook: short-form cuts distributed natively on X, Reels & Shorts",
    ],
    mediaUrl: "/thumbnails/neal-patel-scaledown.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2062400562964869120/w91MqYxM_200x200.jpg",
    founderName: "Neal Patel",
    founderRole: "Founder, Scaledown",
    launchUrl: "https://x.com/neal_k_patel/status/2127764874721706490",
    breakdownUrl: "/case-studies/scaledown",
    side: "text-left",
  },
  {
    id: "openaeo",
    company: "OpenAEO",
    date: "Nov 30, 2026",
    headline:
      "OpenAEO's agent-skill launch reached 398K views through Reels distribution.",
    bullets: [
      "↳ Open-source AEO + agent skill",
      "↳ 398K views on X + Reels amplification",
      "↳ Our playbook: platform-native vertical cuts per channel, same-day deploy",
    ],
    mediaUrl: "/thumbnails/spreadjam-openaeo.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2119650345140006912/y5R7msRt_200x200.png",
    founderName: "jam",
    founderRole: "Founder, OpenAEO",
    launchUrl: "https://x.com/spreadjam/status/2127504549909078019",
    breakdownUrl: "/case-studies/openaeo",
    side: "media-left",
  },
  {
    id: "tacit",
    company: "Tacit",
    date: "Dec 1, 2026",
    headline:
      "Tacit's silent-speech wearable drove 109K views on launch day.",
    bullets: [
      "↳ AI hardware + silent speech",
      "↳ 109K views on X from founder + clip network",
      "↳ Our playbook: high-retention demo cuts across X, TikTok & Shorts",
    ],
    mediaUrl: "/thumbnails/tbenst-tacit.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1964143181697863682/thjv7Fb8_200x200.jpg",
    founderName: "Tyler Benster",
    founderRole: "Founder, Tacit",
    launchUrl: "https://x.com/tbenst/status/2127779433050501417",
    breakdownUrl: "/case-studies/tacit",
    side: "text-left",
  },
];
