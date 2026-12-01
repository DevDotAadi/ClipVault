export type RadarPlatform = "X" | "LinkedIn";

export interface WeeklyVideoEntry {
  id: string;
  platform: RadarPlatform;
  platformUrl: string;
  thumbnailUrl: string;
  avatarUrl?: string;
  mp4Url?: string;
  authorName: string;
  handle: string;
  followers?: string;
  dateLabel: string;
  postCopy: string;
  views?: string;
  replies?: string;
  reposts?: string;
  likes?: string;
  bookmarks?: string;
  tags: string[];
  weekKey?: string;
}

export const WEEKLY_RADAR_POOL: WeeklyVideoEntry[] = [
  {
    id: "grok-build",
    platform: "X",
    platformUrl:
      "https://x.com/build/status/2127470300136964424?a=wdL44u9KtlXmR15_rkk&s=20",
    thumbnailUrl: "https://pbs.twimg.com/media/HYZLEH9WIAIfj-s.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1970182748146180096/dhZeXi_X_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127455302085758976/vid/avc1/3840x2160/CCPm-Scit8-1spbl.mp4?tag=29",
    authorName: "Grok Build",
    handle: "@build",
    followers: "516K followers",
    dateLabel: "Nov 30, 2026",
    postCopy:
      "Today, Cursor becomes Grok Build. We also rewrote it from scratch. It’s 3-10x faster and uses less memory.",
    views: "7.5M",
    replies: "2.5K",
    reposts: "3.3K",
    likes: "34.7K",
    bookmarks: "6.1K",
    tags: [
      "AI coding tools",
      "Rebrand",
      "Developer tools",
      "IDE",
      "Product launch",
      "Fast cut",
      "Software",
      "X",
      "xAI",
    ],
  },
  {
    id: "nim-ravid-aidan",
    platform: "X",
    platformUrl:
      "https://x.com/Nim_Ravid1/status/2127448394058871148?a=WaUs-S07TS4hZ3s5Pb4&s=20",
    thumbnailUrl: "/thumbnails/nim-ravid-aidan.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2077265663870349312/qkJvVqUz_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127447910556323840/vid/avc1/1920x1080/9EiKdILFUF9LXk84.mp4?tag=29",
    authorName: "Nim Ravid",
    handle: "@Nim_Ravid1",
    followers: "1.5K followers",
    dateLabel: "Nov 30, 2026",
    postCopy:
      "Today, we’re launching Aidan to GA. In tech, there are two fundamental jobs: building a product and selling it.",
    views: "2.4M",
    replies: "128",
    reposts: "86",
    likes: "653",
    bookmarks: "233",
    tags: [
      "AI OS system",
      "GA",
      "GTM",
      "Founder-led",
      "B2B SaaS",
      "Sales AI",
      "Product launch",
      "X",
    ],
  },
  {
    id: "neal-patel-scaledown",
    platform: "X",
    platformUrl:
      "https://x.com/neal_k_patel/status/2127764874721706490?a=yOGZEqyKBx0F4kPgRig&s=20",
    thumbnailUrl: "/thumbnails/neal-patel-scaledown.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2062400562964869120/w91MqYxM_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127753382064435200/vid/avc1/1920x1080/_CzyOFTlqXkF12DP.mp4?tag=29",
    authorName: "Neal Patel",
    handle: "@neal_k_patel",
    followers: "2.5K followers",
    dateLabel: "Dec 1, 2026",
    postCopy:
      "We're giving everyone free AI for all of December to celebrate our $5M pre-seed led by @MenloVentures.",
    views: "110K",
    replies: "116",
    reposts: "63",
    likes: "621",
    bookmarks: "478",
    tags: [
      "Pre-seed",
      "Fundraise",
      "AI models",
      "Constrained decoding",
      "Founder-led",
      "Menlo Ventures",
      "Product launch",
      "X",
    ],
  },
  {
    id: "truffle-computer",
    platform: "X",
    platformUrl:
      "https://x.com/itsalltruffles/status/2127462674107859063?a=SmMm3LEXkiDoqfdTSeo&s=20",
    thumbnailUrl: "/thumbnails/truffle-computer.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2124991442066305024/YW56KMaS_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127289650301779969/vid/avc1/2970x2160/Tdc25NpOl8blEalI.mp4?tag=29",
    authorName: "truffle",
    handle: "@itsalltruffles",
    followers: "17.6K followers",
    dateLabel: "Nov 30, 2026",
    postCopy:
      "Truffle¹: A computer shaped by you. It connects to everything you use, and every night it dreams, training its own model on your day.",
    views: "2.3M",
    replies: "487",
    reposts: "489",
    likes: "6.1K",
    bookmarks: "5.3K",
    tags: [
      "AI Hardware",
      "Product launch",
      "Personal AI",
      "Industrial design",
      "Local models",
      "Hardware demo",
      "Pre-order",
      "X",
    ],
  },
  {
    id: "chatgpt-4-years",
    platform: "X",
    platformUrl:
      "https://x.com/ChatGPT/status/2127471358028521492?a=DmOArU1SHRin2lzwfUw&s=20",
    thumbnailUrl: "/thumbnails/chatgpt-4-years.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2081980424666935296/qU5G7mQg_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127470779759742976/vid/avc1/1920x1080/8h6Z20isYLwsZ0Ld.mp4?tag=29",
    authorName: "ChatGPT",
    handle: "@ChatGPT",
    followers: "824K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "4 years.",
    views: "418K",
    replies: "466",
    reposts: "578",
    likes: "5.6K",
    bookmarks: "536",
    tags: [
      "AI",
      "Milestone",
      "Brand film",
      "Anniversary",
      "Storytelling",
      "Consumer AI",
      "OpenAI",
      "X",
    ],
  },
  {
    id: "laurensdp-bel-0",
    platform: "X",
    platformUrl: "https://x.com/laurensdp/status/2127403163921899857",
    thumbnailUrl: "/thumbnails/laurensdp-bel-0.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2047207716536614912/TwKIF5CK_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127401391463579648/vid/avc1/3840x2160/TLfIclQhsIXeXnNs.mp4?tag=29",
    authorName: "Laurens De Poorter",
    handle: "@laurensdp",
    followers: "4.0K followers",
    dateLabel: "Nov 30, 2026",
    postCopy:
      "Four years ago today, ChatGPT launched, and AI started reading everything we type. Today we’re releasing Bel-0, the first end-to-end encrypted LLM.",
    views: "2.1M",
    replies: "454",
    reposts: "441",
    likes: "5.2K",
    bookmarks: "3.9K",
    tags: [
      "Privacy AI",
      "Encrypted LLM",
      "Research preview",
      "FHE",
      "Cryptography",
      "Open research",
      "Product launch",
      "X",
    ],
  },
  {
    id: "tbenst-tacit",
    platform: "X",
    platformUrl:
      "https://x.com/tbenst/status/2127779433050501417?a=YLWQj0sesKXASJGA3XE&s=20",
    thumbnailUrl: "/thumbnails/tbenst-tacit.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/1964143181697863682/thjv7Fb8_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127778461616128000/vid/avc1/3840x2160/teioQcddE7UA7xd9.mp4?tag=29",
    authorName: "Tyler Benster",
    handle: "@tbenst",
    followers: "2.8K followers",
    dateLabel: "Dec 1, 2026",
    postCopy:
      "Keyboard. Voice. Now, silent speech. Meet @TacitAI: the speed of voice, the privacy of typing. We’ve raised $93.5M to turn silent speech into text and AI prompts.",
    views: "109K",
    replies: "135",
    reposts: "93",
    likes: "701",
    bookmarks: "316",
    tags: [
      "AI Hardware",
      "Fundraise",
      "Silent speech",
      "Wearables",
      "Product launch",
      "Founder-led",
      "X",
    ],
  },
  {
    id: "juecd-kernel",
    platform: "X",
    platformUrl:
      "https://x.com/juecd__/status/2127753492940853547?a=FB9JNNBtBy6IEzuzvgs&s=20",
    thumbnailUrl: "/thumbnails/juecd-kernel.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2123498335780900865/1LkRyW2c_200x200.jpg",
    mp4Url:
      "https://video.twimg.com/ext_tw_video/2127753359197179904/pu/vid/avc1/1280x720/PYn6eyvATlULzm2j.mp4?tag=12",
    authorName: "catherine jue",
    handle: "@juecd__",
    followers: "2.4K followers",
    dateLabel: "Dec 1, 2026",
    postCopy:
      "Thrilled to share that @usekernel has raised a $60M Series B led by @lightspeedvp at a $600M valuation to build the browser infrastructure AI agents need.",
    views: "112K",
    replies: "110",
    reposts: "24",
    likes: "401",
    bookmarks: "121",
    tags: [
      "Series B",
      "AI agents",
      "Browser infra",
      "Fundraise",
      "Developer tools",
      "Founder-led",
      "X",
    ],
  },
  {
    id: "spreadjam-openaeo",
    platform: "X",
    platformUrl:
      "https://x.com/spreadjam/status/2127504549909078019?a=0u8LSPukDcs01sQKJrY&s=20",
    thumbnailUrl: "/thumbnails/spreadjam-openaeo.jpg",
    avatarUrl:
      "https://pbs.twimg.com/profile_images/2119650345140006912/y5R7msRt_200x200.png",
    mp4Url:
      "https://video.twimg.com/amplify_video/2127503973796249600/vid/avc1/1920x1080/haAzZlepzRoe86Rf.mp4?tag=29",
    authorName: "jam",
    handle: "@spreadjam",
    followers: "7.8K followers",
    dateLabel: "Nov 30, 2026",
    postCopy:
      "introducing OpenAEO: the free, open-source agent skill to help you get recommended by AI.",
    views: "398K",
    replies: "94",
    reposts: "138",
    likes: "2.8K",
    bookmarks: "7.4K",
    tags: [
      "Open source",
      "AEO",
      "Agent skill",
      "AI search",
      "Motion graphics",
      "Product launch",
      "X",
    ],
  },
  {
    id: "shivanipod-fo",
    platform: "X",
    platformUrl: "https://x.com/shivanipod/status/2127825056449388811",
    thumbnailUrl: "/thumbnails/shivanipod-fo.jpg",
    avatarUrl: "/avatars/shivanipod.jpg",
    mp4Url: "/videos/shivanipod-fo.mp4",
    authorName: "Shivani Poddar",
    handle: "@shivanipod",
    followers: "15.2K followers",
    dateLabel: "Dec 1, 2026",
    postCopy:
      "Can AI assistants actually get sh*t done for you in the real world? That's why I built Fo, the first AI assistant that gives AI humans.",
    views: "276K",
    replies: "47",
    reposts: "27",
    likes: "245",
    bookmarks: "165",
    tags: [
      "AI assistant",
      "Product launch",
      "Human-in-the-loop",
      "Founder-led",
      "Consumer AI",
      "X",
    ],
  },
  {
    id: "katibmoe-one",
    platform: "X",
    platformUrl: "https://x.com/katibmoe/status/2127825428555428028",
    thumbnailUrl: "/thumbnails/katibmoe-one-07.jpg",
    avatarUrl: "/avatars/katibmoe.jpg",
    mp4Url: "/videos/katibmoe-one.mp4",
    authorName: "Moe",
    handle: "@katibmoe",
    followers: "3.3K followers",
    dateLabel: "Dec 1, 2026",
    postCopy:
      "We raised $7M for this moment. Introducing One, the world's first trust layer for AI agents. 160,000+ tools. 1,100+ platforms.",
    views: "87.9K",
    replies: "77",
    reposts: "32",
    likes: "201",
    bookmarks: "108",
    tags: [
      "AI agents",
      "Fundraise",
      "Trust layer",
      "Developer tools",
      "Product launch",
      "X",
    ],
  },
];

function getIsoWeekInfo(date: Date): {
  year: number;
  week: number;
  monday: Date;
  sunday: Date;
} {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  const dayNum = d.getUTCDay() || 7;
  const monday = new Date(d);
  monday.setUTCDate(d.getUTCDate() - dayNum + 1);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  const thursday = new Date(monday);
  thursday.setUTCDate(monday.getUTCDate() + 3);
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  const week = Math.ceil(
    ((thursday.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );

  return {
    year: thursday.getUTCFullYear(),
    week,
    monday,
    sunday,
  };
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function getWeeklyRadar(date: Date) {
  const { year, week, monday, sunday } = getIsoWeekInfo(date);
  const weekKey = `${year}-W${String(week).padStart(2, "0")}`;

  const weekLabel = `${monday.getUTCDate()} ${MONTHS[monday.getUTCMonth()]
    } to ${sunday.getUTCDate()} ${MONTHS[sunday.getUTCMonth()]
    } · Updated weekly`;

  const overrides = WEEKLY_RADAR_POOL.filter(
    (entry) => entry.weekKey === weekKey
  );
  const general = WEEKLY_RADAR_POOL.filter((entry) => !entry.weekKey);

  const items = [...overrides, ...general];

  return {
    weekKey,
    weekLabel,
    items,
  };
}
