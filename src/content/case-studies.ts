export interface CaseStudy {
  id: string;
  company: string;
  companyIcon: string; // logo/avatar URL
  date: string;
  headline: string; // punchy 2-line outcome headline
  playbookTag: string;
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
    company: "Manus",
    companyIcon: "/case-studies/logos/manus.png",
    date: "Mar 2025",
    headline: "General AI agent demo that pulled 5.7M views on YouTube.",
    playbookTag: "Demo-first wave",
    resultMetric:
      "5.7M YouTube views + global X feed takeover via real-task clips",
    ourPlaybook:
      "Our playbook: slice 1 flagship demo into 30+ hook-first short clips across X, Reels & Shorts",
    mediaUrl: "https://i.ytimg.com/vi/K27diMbCsuw/maxresdefault.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/K27diMbCsuw/hqdefault.jpg",
    videoUrl: "/case-studies/manus.mp4?v=2",
    platform: "youtube",
    founderName: "Yichao 'Peak' Ji",
    founderRole: "Co-founder & Chief Scientist, Manus",
    founderAvatar: "/case-studies/avatars/manus.png",
    launchUrl: "https://www.youtube.com/watch?v=K27diMbCsuw",
    breakdownHref: "#book-call",
  },
  {
    id: "rabbit-r1",
    company: "Rabbit R1",
    companyIcon: "/case-studies/logos/rabbit.png",
    date: "Jan 2024",
    headline: "A CES hardware keynote turned into a pre-order frenzy.",
    playbookTag: "Keynote-to-clips engine",
    resultMetric:
      "5.4M YouTube keynote views and rapid multi-batch hardware sellouts",
    ourPlaybook:
      "Our playbook: cut founder keynotes into tight 20–45s moments built for algorithmic replay",
    mediaUrl: "https://i.ytimg.com/vi/22wlLy7hKP4/maxresdefault.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/22wlLy7hKP4/hqdefault.jpg",
    videoUrl: "/case-studies/rabbit-r1.mp4?v=2",
    platform: "youtube",
    founderName: "Jesse Lyu",
    founderRole: "Founder & CEO, Rabbit",
    founderAvatar: "/case-studies/avatars/jesse-lyu.png",
    launchUrl: "https://www.youtube.com/watch?v=22wlLy7hKP4",
    breakdownHref: "#book-call",
  },
  {
    id: "gpt-6-astra",
    company: "OpenAI",
    companyIcon: "/case-studies/logos/openai.png",
    date: "Sep 2026",
    headline: "Flagship GPT-6 Astra reveal that took over every tech feed.",
    playbookTag: "Clipped launch distribution",
    resultMetric:
      "140M views on the official X launch post + clipped short-form wave across X, Reels & Shorts",
    ourPlaybook:
      "Our playbook: real-time clipping sprints that turn flagship product demos into day-one feed saturation",
    mediaUrl: "/case-studies/gpt-6-astra-thumb.jpg",
    fallbackMediaUrl: "/case-studies/gpt-6-astra.jpg",
    videoUrl: "/case-studies/gpt-6-astra-web.mp4",
    platform: "x",
    founderName: "OpenAI",
    founderRole: "GPT-6 Astra Launch",
    founderAvatar: "/case-studies/avatars/openai.png",
    launchUrl: "https://x.com/OpenAI/status/2095595741528125780",
    breakdownHref: "#book-call",
  },
  {
    id: "humane-ai-pin",
    company: "Humane AI Pin",
    companyIcon: "/case-studies/logos/humane.png",
    date: "Nov 2023",
    headline: "Cinematic hardware reveal that sparked a cycle-defining debate.",
    playbookTag: "Cinematic narrative launch",
    resultMetric:
      "557K official YouTube views + massive quote-tweet and reaction-clip velocity on X",
    ourPlaybook:
      "Our playbook: engineer high-contrast visual hooks that trigger quote-tweets, stitches, and organic debate",
    mediaUrl: "https://i.ytimg.com/vi/9lNIwOOMVHk/maxresdefault.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/9lNIwOOMVHk/hqdefault.jpg",
    videoUrl: "/case-studies/humane.mp4?v=2",
    platform: "youtube",
    founderName: "Imran Chaudhri & Bethany Bongiorno",
    founderRole: "Co-founders, Humane",
    founderAvatar: "/case-studies/avatars/imran-chaudhri.png",
    launchUrl: "https://www.youtube.com/watch?v=9lNIwOOMVHk",
    breakdownHref: "#book-call",
  },
  {
    id: "devin",
    company: "Devin",
    companyIcon: "/case-studies/logos/devin.png",
    date: "Mar 2024",
    headline: "The first AI software engineer reveal that broke developer X.",
    playbookTag: "Founder-led launch",
    resultMetric:
      "1.2M+ YouTube views and instant developer-community takeover overnight",
    ourPlaybook:
      "Our playbook: pair a bold category-defining claim with fast-paced proof clips shipped across dev feeds",
    mediaUrl: "/case-studies/devin-poster.jpg",
    fallbackMediaUrl: "https://i.ytimg.com/vi/fjHtjT7GO1c/hqdefault.jpg",
    videoUrl: "/case-studies/devin.mp4?v=2",
    platform: "youtube",
    founderName: "Scott Wu",
    founderRole: "Co-founder & CEO, Cognition",
    founderAvatar: "/case-studies/avatars/scott-wu.png",
    launchUrl: "https://www.youtube.com/watch?v=fjHtjT7GO1c",
    breakdownHref: "#book-call",
  },
  {
    id: "subvocal",
    company: "Subvocal",
    companyIcon: "/case-studies/logos/subvocal.png",
    date: "Oct 30, 2026",
    headline:
      "A silent-speech glasses reveal that hit 12.2M views on X.",
    playbookTag: "Hardware launch sprint",
    resultMetric:
      "12.2M X views, 26.1K likes & 12.5K bookmarks on the $1.3M YC announcement",
    ourPlaybook:
      "Our playbook: pair a counter-intuitive hardware hook with live demo clips across founder feeds",
    mediaUrl: "/case-studies/subvocal-poster.jpg",
    videoUrl: "/case-studies/subvocal.mp4",
    platform: "x",
    founderName: "Aarush Yadav",
    founderRole: "Co-founder & CEO, Subvocal",
    founderAvatar: "/case-studies/subvocal-avatar.jpg",
    launchUrl: "https://x.com/AarushYadav47/status/2116198463847408066",
    breakdownHref: "#book-call",
  },
  {
    id: "clicky",
    company: "Clicky",
    companyIcon: "/case-studies/logos/clicky.png",
    date: "Apr 22, 2026",
    headline:
      "A 'hi, I'm Clicky' debut intro that pulled 18K views on X.",
    playbookTag: "Character-led launch",
    resultMetric:
      "18K X views, 220 likes & 41 bookmarks on the debut @heyclicky intro post",
    ourPlaybook:
      "Our playbook: turn a character-led product intro into short, replayable clips across founder and product feeds",
    mediaUrl: "/case-studies/clicky-poster.jpg",
    videoUrl: "/case-studies/clicky.mp4",
    platform: "x",
    founderName: "heyclicky",
    founderRole: "Your friendly neighborhood cursor",
    founderAvatar: "/case-studies/clicky-avatar.jpg",
    launchUrl: "https://x.com/heyclicky/status/2047030910252691693",
    breakdownHref: "#book-call",
  },
];
