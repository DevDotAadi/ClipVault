export interface CaseStudy {
  id: string;
  company: string;
  companyIcon: string;
  date: string;
  headline: string;
  playbookTag: string;
  resultMetric: string;
  ourPlaybook: string;
  mediaUrl: string;
  viewsBadge?: string;
  founderName: string;
  founderRole: string;
  founderAvatar: string;
  launchUrl: string;
  breakdownHref: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "truffle",
    company: "Truffle",
    companyIcon:
      "https://pbs.twimg.com/profile_images/2124991442066305024/YW56KMaS_200x200.jpg",
    date: "Nov 30, 2026",
    headline:
      "Truffle turned a silent-night computer into a 2.3M-view launch.",
    playbookTag: "Clipped distribution",
    resultMetric: "2.3M views on X in 48 hours across founder + clip network",
    ourPlaybook:
      "How we replicate it: 30+ high-retention cuts deployed across X, Reels & Shorts on launch day",
    mediaUrl: "/thumbnails/truffle-computer.jpg",
    viewsBadge: "2.3M",
    founderName: "truffle",
    founderRole: "AI hardware",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2124991442066305024/YW56KMaS_200x200.jpg",
    launchUrl:
      "https://x.com/itsalltruffles/status/2127462674107859063",
    breakdownHref: "/case-studies/truffle",
  },
  {
    id: "aidan",
    company: "Aidan",
    companyIcon:
      "https://pbs.twimg.com/profile_images/2077265663870349312/qkJvVqUz_200x200.jpg",
    date: "Nov 30, 2026",
    headline:
      "Aidan launched to GA with a 2.4M-view AI OS distribution sprint.",
    playbookTag: "Founder-led launch",
    resultMetric: "2.4M views on X in 48 hours",
    ourPlaybook:
      "How we replicate it: native cuts across X, Reels & Shorts timed to the GA announcement",
    mediaUrl: "/thumbnails/nim-ravid-aidan.jpg",
    viewsBadge: "2.4M",
    founderName: "Nim Ravid",
    founderRole: "Founder, Aidan",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2077265663870349312/qkJvVqUz_200x200.jpg",
    launchUrl:
      "https://x.com/Nim_Ravid1/status/2127448394058871148",
    breakdownHref: "/case-studies/aidan",
  },
  {
    id: "scaledown",
    company: "Scaledown",
    companyIcon:
      "https://pbs.twimg.com/profile_images/2062400562964869120/w91MqYxM_200x200.jpg",
    date: "Dec 1, 2026",
    headline:
      "Scaledown's $5M pre-seed hit 110K views with a founder-first clip rollout.",
    playbookTag: "Multi-format wave",
    resultMetric: "110K views on X across founder + clip network",
    ourPlaybook:
      "How we replicate it: short-form cuts distributed natively on X, Reels & Shorts",
    mediaUrl: "/thumbnails/neal-patel-scaledown.jpg",
    viewsBadge: "110K",
    founderName: "Neal Patel",
    founderRole: "Founder, Scaledown",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2062400562964869120/w91MqYxM_200x200.jpg",
    launchUrl:
      "https://x.com/neal_k_patel/status/2127764874721706490",
    breakdownHref: "/case-studies/scaledown",
  },
  {
    id: "tacit",
    company: "Tacit",
    companyIcon:
      "https://pbs.twimg.com/profile_images/1964143181697863682/thjv7Fb8_200x200.jpg",
    date: "Dec 1, 2026",
    headline:
      "Tacit's silent-speech wearable drove 109K views on launch day.",
    playbookTag: "Multi-format wave",
    resultMetric: "109K views on X from founder + clip network",
    ourPlaybook:
      "How we replicate it: high-retention demo cuts across X, TikTok & Shorts",
    mediaUrl: "/thumbnails/tbenst-tacit.jpg",
    viewsBadge: "109K",
    founderName: "Tyler Benster",
    founderRole: "Founder, Tacit",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/1964143181697863682/thjv7Fb8_200x200.jpg",
    launchUrl:
      "https://x.com/tbenst/status/2127779433050501417",
    breakdownHref: "/case-studies/tacit",
  },
];
