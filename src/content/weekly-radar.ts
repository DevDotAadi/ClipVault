export type RadarPlatform = "X" | "LinkedIn";

export interface RadarScore {
  hook: number;
  pacing: number;
  postCopy: number;
  distribution: number;
  saveIntent: number;
}

export interface RadarArticle {
  headline: string;
  performanceNotes: string;
  whatWorked: string[];
  clipVaultPlaybook: string;
}

export interface WeeklyVideoEntry {
  id: string;
  slug: string;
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
  summary: string;
  radarScore: RadarScore;
  article: RadarArticle;
}

export const WEEKLY_RADAR_POOL: WeeklyVideoEntry[] = [
  {
    id: "grok-build",
    slug: "grok-build",
    platform: "X",
    platformUrl: "https://x.com/build/status/2127470300136964424?a=wdL44u9KtlXmR15_rkk&s=20",
    thumbnailUrl: "https://pbs.twimg.com/media/HYZLEH9WIAIfj-s.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/1970182748146180096/dhZeXi_X_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127455302085758976/vid/avc1/3840x2160/CCPm-Scit8-1spbl.mp4?tag=29",
    authorName: "Grok Build",
    handle: "@build",
    followers: "516K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "Today, Cursor becomes Grok Build. We also rewrote it from scratch. It’s 3-10x faster and uses less memory.",
    views: "7.5M",
    replies: "2.5K",
    reposts: "3.3K",
    likes: "34.7K",
    bookmarks: "6.1K",
    tags: ["AI coding tools", "Rebrand", "Developer tools", "IDE", "Product launch", "Fast cut", "Software", "X", "xAI"],
    summary: "A bold rebrand paired with a concrete performance claim gave developers an instant reason to watch and share. The single video format made the product shift easy to understand in one scroll.",
    radarScore: { hook: 5, pacing: 5, postCopy: 4, distribution: 5, saveIntent: 5 },
    article: {
      headline: "How Grok Build pulled 7.5M views on X with a single rebrand video",
      performanceNotes: "7.5M views from a 516K follower account signals massive out-of-network reach. The 6.1K bookmarks against 34.7K likes shows strong save intent, meaning developers wanted to return to the product, not just react to it.",
      whatWorked: [
        "The opening hook lands in one line: a familiar product name changes, then the video immediately proves why. There is no slow intro, just the claim and the demo.",
        "The visual storytelling stays product-first. Fast cuts show speed and memory improvements instead of talking about them, which makes the rewrite feel real.",
        "The distribution worked because the post was native to X: short copy, a high-quality video, and a clear category moment that developers wanted to quote and repost.",
      ],
      clipVaultPlaybook: "We would cut the hero video into a 15 second speed claim clip for X, a 30 second before-and-after demo for Reels and Shorts, and a tighter founder-facing breakdown for LinkedIn. Each cut would lead with the rebrand reveal, then land on one measurable performance proof point.",
    },
  },
  {
    id: "nim-ravid-aidan",
    slug: "aidan-ga",
    platform: "X",
    platformUrl: "https://x.com/Nim_Ravid1/status/2127448394058871148?a=WaUs-S07TS4hZ3s5Pb4&s=20",
    thumbnailUrl: "/thumbnails/nim-ravid-aidan.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2077265663870349312/qkJvVqUz_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127447910556323840/vid/avc1/1920x1080/9EiKdILFUF9LXk84.mp4?tag=29",
    authorName: "Nim Ravid",
    handle: "@Nim_Ravid1",
    followers: "1.5K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "Today, we’re launching Aidan to GA. In tech, there are two fundamental jobs: building a product and selling it.",
    views: "2.4M",
    replies: "128",
    reposts: "86",
    likes: "653",
    bookmarks: "233",
    tags: ["AI OS system", "GA", "GTM", "Founder-led", "B2B SaaS", "Sales AI", "Product launch", "X"],
    summary: "A founder with a small following turned a clear GTM framing into outsized reach. The launch worked because it made a complex product feel like a simple category story.",
    radarScore: { hook: 5, pacing: 4, postCopy: 5, distribution: 4, saveIntent: 4 },
    article: {
      headline: "How Nim Ravid launched Aidan to 2.4M views from a 1.5K follower account",
      performanceNotes: "2.4M views on a 1.5K follower account is extreme distribution efficiency. The 233 bookmarks relative to 653 likes suggests buyers and founders saved the post as a product to revisit, not just a moment to like.",
      whatWorked: [
        "The hook frames the product around a universal pain: building is only half the job, selling is the other half. That gives the viewer a reason to care before any feature appears.",
        "The pacing keeps the founder voice direct and confident. The video moves from problem to product without filler, which makes the GA announcement feel earned.",
        "The distribution benefited from founder-led credibility. A clear point of view from the builder made the post easy to trust and easy to forward inside startup circles.",
      ],
      clipVaultPlaybook: "We would turn the GA announcement into a 20 second problem-first hook for X, a 40 second product walkthrough for LinkedIn, and short captioned proof clips for Reels and Shorts. The throughline would stay the same: Aidan handles the selling so builders can keep building.",
    },
  },
  {
    id: "neal-patel-scaledown",
    slug: "neal-patel-preseed",
    platform: "X",
    platformUrl: "https://x.com/neal_k_patel/status/2127764874721706490?a=yOGZEqyKBx0F4kPgRig&s=20",
    thumbnailUrl: "/thumbnails/neal-patel-scaledown.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2062400562964869120/w91MqYxM_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127753382064435200/vid/avc1/1920x1080/_CzyOFTlqXkF12DP.mp4?tag=29",
    authorName: "Neal Patel",
    handle: "@neal_k_patel",
    followers: "2.5K followers",
    dateLabel: "Dec 1, 2026",
    postCopy: "We're giving everyone free AI for all of December to celebrate our $5M pre-seed led by @MenloVentures.",
    views: "110K",
    replies: "116",
    reposts: "63",
    likes: "621",
    bookmarks: "478",
    tags: ["Pre-seed", "Fundraise", "AI models", "Constrained decoding", "Founder-led", "Menlo Ventures", "Product launch", "X"],
    summary: "The launch combined a fundraise milestone with an immediate free offer, giving people a reason to care and a reason to act. That mix turned announcement attention into product trial intent.",
    radarScore: { hook: 4, pacing: 4, postCopy: 4, distribution: 4, saveIntent: 5 },
    article: {
      headline: "How Neal Patel turned a $5M pre-seed announcement into a high intent launch post",
      performanceNotes: "110K views is strong for a 2.5K follower account, but the standout signal is 478 bookmarks on 621 likes. That near one-to-one save behavior means the offer and product were worth coming back to.",
      whatWorked: [
        "The hook pairs credibility with immediacy: a $5M pre-seed led by Menlo Ventures, followed by free AI for all of December. Viewers get both trust and a clear next step.",
        "The visual pacing keeps the message simple. Instead of overexplaining the technology, the video makes the offer and the product feel accessible.",
        "The distribution worked because the post had two audiences: investors and builders who care about the raise, and users who care about trying the product now.",
      ],
      clipVaultPlaybook: "We would split this into two clip lanes: a fundraise credibility cut for LinkedIn and X, and a product offer cut for Reels and Shorts. The first frame would always show the free December offer, with the Menlo Ventures signal as the trust anchor.",
    },
  },
  {
    id: "truffle-computer",
    slug: "truffle-computer",
    platform: "X",
    platformUrl: "https://x.com/itsalltruffles/status/2127462674107859063?a=SmMm3LEXkiDoqfdTSeo&s=20",
    thumbnailUrl: "/thumbnails/truffle-computer.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2124991442066305024/YW56KMaS_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127289650301779969/vid/avc1/2970x2160/Tdc25NpOl8blEalI.mp4?tag=29",
    authorName: "truffle",
    handle: "@itsalltruffles",
    followers: "17.6K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "Truffle¹: A computer shaped by you. It connects to everything you use, and every night it dreams, training its own model on your day.",
    views: "2.3M",
    replies: "487",
    reposts: "489",
    likes: "6.1K",
    bookmarks: "5.3K",
    tags: ["AI Hardware", "Product launch", "Personal AI", "Industrial design", "Local models", "Hardware demo", "Pre-order", "X"],
    summary: "Truffle made a new hardware category feel personal by showing a device that learns from your day. The cinematic product film gave people something beautiful to watch and something concrete to bookmark.",
    radarScore: { hook: 5, pacing: 5, postCopy: 4, distribution: 5, saveIntent: 5 },
    article: {
      headline: "How Truffle turned a hardware debut into a 2.3M view product launch on X",
      performanceNotes: "2.3M views and 5.3K bookmarks show both reach and intent. The bookmark count near the like count signals that viewers treated this as a product to track, not just a video to admire.",
      whatWorked: [
        "The opening hook makes the device feel intimate: a computer shaped by you. That framing turns hardware into identity before the specs appear.",
        "The visual storytelling is cinematic and tactile. Close product shots, calm pacing, and clear use cases make the device feel real and desirable.",
        "The distribution landed because the post balanced wonder with clarity. People could share it for the aesthetic and still understand what the product actually does.",
      ],
      clipVaultPlaybook: "We would build a hero aesthetic cut for X, a feature-by-feature vertical sequence for Reels and Shorts, and a founder vision clip for LinkedIn. Each version would keep the product in frame within the first second and end on the pre-order or waitlist action.",
    },
  },
  {
    id: "chatgpt-4-years",
    slug: "chatgpt-4-years",
    platform: "X",
    platformUrl: "https://x.com/ChatGPT/status/2127471358028521492?a=DmOArU1SHRin2lzwfUw&s=20",
    thumbnailUrl: "/thumbnails/chatgpt-4-years.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2081980424666935296/qU5G7mQg_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127470779759742976/vid/avc1/1920x1080/8h6Z20isYLwsZ0Ld.mp4?tag=29",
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
    tags: ["AI", "Milestone", "Brand film", "Anniversary", "Storytelling", "Consumer AI", "OpenAI", "X"],
    summary: "A two-word post let the brand film carry the emotion and the scale of the moment. The restraint made the milestone feel confident and easy to share.",
    radarScore: { hook: 4, pacing: 5, postCopy: 5, distribution: 4, saveIntent: 3 },
    article: {
      headline: "How ChatGPT turned a two-word post into a 418K view anniversary moment",
      performanceNotes: "418K views with 5.6K likes and 578 reposts shows solid engagement for a brand milestone. The simple copy reduced friction and let the video do the narrative work.",
      whatWorked: [
        "The hook is pure restraint: '4 years.' That brevity creates curiosity and signals confidence from a brand that does not need to overexplain.",
        "The visual storytelling carries the weight. The film moves through moments and emotion quickly, making the milestone feel human instead of corporate.",
        "The distribution worked because the post was instantly understandable. Anyone could repost it without adding context, which is ideal for a milestone moment.",
      ],
      clipVaultPlaybook: "We would repurpose the film into short emotional cuts for Reels and Shorts, a quote-card still for X, and a founder reflection cut for LinkedIn. The key is preserving the restraint: let the visual moment land before adding any copy.",
    },
  },
  {
    id: "laurensdp-bel-0",
    slug: "bel-0-encrypted-llm",
    platform: "X",
    platformUrl: "https://x.com/laurensdp/status/2127403163921899857",
    thumbnailUrl: "/thumbnails/laurensdp-bel-0.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2047207716536614912/TwKIF5CK_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127401391463579648/vid/avc1/3840x2160/TLfIclQhsIXeXnNs.mp4?tag=29",
    authorName: "Laurens De Poorter",
    handle: "@laurensdp",
    followers: "4.0K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "Four years ago today, ChatGPT launched, and AI started reading everything we type. Today we’re releasing Bel-0, the first end-to-end encrypted LLM.",
    views: "2.1M",
    replies: "454",
    reposts: "441",
    likes: "5.2K",
    bookmarks: "3.9K",
    tags: ["Privacy AI", "Encrypted LLM", "Research preview", "FHE", "Cryptography", "Open research", "Product launch", "X"],
    summary: "Bel-0 hooked viewers by tying a major AI anniversary to a clear privacy problem and a bold technical answer. The contrast made a complex research launch easy to grasp and easy to share.",
    radarScore: { hook: 5, pacing: 4, postCopy: 5, distribution: 5, saveIntent: 5 },
    article: {
      headline: "How Bel-0 earned 2.1M views by launching privacy against the AI anniversary cycle",
      performanceNotes: "2.1M views from a 4.0K follower account is exceptional breakout reach. The 3.9K bookmarks against 5.2K likes is a strong signal that technical viewers wanted to save the claim and revisit the research.",
      whatWorked: [
        "The hook uses perfect timing: it anchors to ChatGPT's anniversary, then flips the story toward privacy. That contrast creates immediate tension and relevance.",
        "The visual storytelling translates a deep technical idea into a clear promise. Even without understanding FHE, viewers can understand the benefit of an encrypted LLM.",
        "The distribution worked because the post sat at the intersection of AI, privacy, and timing. It gave people a strong opinion to share during a high-attention moment.",
      ],
      clipVaultPlaybook: "We would create a contrast-first clip for X, a 45 second explainer for LinkedIn, and a short technical proof cut for Reels and Shorts. The opening frame would always state the anniversary contrast before introducing Bel-0.",
    },
  },
  {
    id: "tbenst-tacit",
    slug: "tacit-silent-speech",
    platform: "X",
    platformUrl: "https://x.com/tbenst/status/2127779433050501417?a=YLWQj0sesKXASJGA3XE&s=20",
    thumbnailUrl: "/thumbnails/tbenst-tacit.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/1964143181697863682/thjv7Fb8_200x200.jpg",
    mp4Url: "https://video.twimg.com/amplify_video/2127778461616128000/vid/avc1/3840x2160/teioQcddE7UA7xd9.mp4?tag=29",
    authorName: "Tyler Benster",
    handle: "@tbenst",
    followers: "2.8K followers",
    dateLabel: "Dec 1, 2026",
    postCopy: "Keyboard. Voice. Now, silent speech. Meet @TacitAI: the speed of voice, the privacy of typing. We’ve raised $93.5M to turn silent speech into text and AI prompts.",
    views: "109K",
    replies: "135",
    reposts: "93",
    likes: "701",
    bookmarks: "316",
    tags: ["AI Hardware", "Fundraise", "Silent speech", "Wearables", "Product launch", "Founder-led", "X"],
    summary: "Tacit framed a new input category in three words, then backed it with a major raise and a clear product promise. The launch made a futuristic idea feel immediate and credible.",
    radarScore: { hook: 5, pacing: 4, postCopy: 5, distribution: 4, saveIntent: 4 },
    article: {
      headline: "How Tacit introduced silent speech and earned 109K views with a crisp founder launch",
      performanceNotes: "109K views with 316 bookmarks on 701 likes shows healthy intent for a hardware launch. The save rate suggests people wanted to track the product and the category, not just acknowledge the fundraise.",
      whatWorked: [
        "The hook is a clean progression: keyboard, voice, now silent speech. In five words, the viewer understands the category shift.",
        "The visual storytelling makes the promise tangible. The video shows the product in use, which keeps the idea from feeling like science fiction.",
        "The distribution benefited from a strong credibility stack: founder-led demo, clear use case, and a $93.5M raise that validates the ambition.",
      ],
      clipVaultPlaybook: "We would cut a 10 second category hook for X, a 30 second demo clip for Reels and Shorts, and a fundraise plus vision clip for LinkedIn. Every cut would open with the three-word progression before showing the product in action.",
    },
  },
  {
    id: "juecd-kernel",
    slug: "kernel-series-b",
    platform: "X",
    platformUrl: "https://x.com/juecd__/status/2127753492940853547?a=FB9JNNBtBy6IEzuzvgs&s=20",
    thumbnailUrl: "/thumbnails/juecd-kernel.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2123498335780900865/1LkRyW2c_200x200.jpg",
    mp4Url: "https://video.twimg.com/ext_tw_video/2127753359197179904/pu/vid/avc1/1280x720/PYn6eyvATlULzm2j.mp4?tag=12",
    authorName: "catherine jue",
    handle: "@juecd__",
    followers: "2.4K followers",
    dateLabel: "Dec 1, 2026",
    postCopy: "Thrilled to share that @usekernel has raised a $60M Series B led by @lightspeedvp at a $600M valuation to build the browser infrastructure AI agents need.",
    views: "112K",
    replies: "110",
    reposts: "24",
    likes: "401",
    bookmarks: "121",
    tags: ["Series B", "AI agents", "Browser infra", "Fundraise", "Developer tools", "Founder-led", "X"],
    summary: "Kernel paired a major Series B milestone with a clear infrastructure thesis for AI agents. The launch gave investors, builders, and customers one simple reason the company matters now.",
    radarScore: { hook: 4, pacing: 4, postCopy: 4, distribution: 4, saveIntent: 3 },
    article: {
      headline: "How Kernel framed a $60M Series B as the browser infrastructure layer for AI agents",
      performanceNotes: "112K views from a 2.4K follower account shows strong founder-network reach. Bookmarks are modest compared to likes, which fits a fundraise announcement that is more signal than tutorial.",
      whatWorked: [
        "The hook leads with hard credibility: $60M Series B, Lightspeed, and a $600M valuation. Those numbers earn attention immediately.",
        "The visual pacing supports the message without distracting from it. The post keeps focus on the company mission and the infrastructure gap it fills.",
        "The distribution worked because the narrative is easy to repeat. AI agents need browser infrastructure, and Kernel is building it, which is a clean story for the feed.",
      ],
      clipVaultPlaybook: "We would make a 15 second milestone cut for X, a founder thesis clip for LinkedIn, and a short product-vision vertical for Reels and Shorts. The first frame should show the raise, but the payoff should show the problem Kernel solves for agents.",
    },
  },
  {
    id: "spreadjam-openaeo",
    slug: "openaeo-agent-skill",
    platform: "X",
    platformUrl: "https://x.com/spreadjam/status/2127504549909078019?a=0u8LSPukDcs01sQKJrY&s=20",
    thumbnailUrl: "/thumbnails/spreadjam-openaeo.jpg",
    avatarUrl: "https://pbs.twimg.com/profile_images/2119650345140006912/y5R7msRt_200x200.png",
    mp4Url: "https://video.twimg.com/amplify_video/2127503973796249600/vid/avc1/1920x1080/haAzZlepzRoe86Rf.mp4?tag=29",
    authorName: "jam",
    handle: "@spreadjam",
    followers: "7.8K followers",
    dateLabel: "Nov 30, 2026",
    postCopy: "introducing OpenAEO: the free, open-source agent skill to help you get recommended by AI.",
    views: "398K",
    replies: "94",
    reposts: "138",
    likes: "2.8K",
    bookmarks: "7.4K",
    tags: ["Open source", "AEO", "Agent skill", "AI search", "Motion graphics", "Product launch", "X"],
    summary: "OpenAEO won attention by making a new category feel useful right away: free, open source, and easy to try. The unusually high bookmark count shows people saw it as a tool to keep.",
    radarScore: { hook: 4, pacing: 4, postCopy: 4, distribution: 4, saveIntent: 5 },
    article: {
      headline: "How OpenAEO drove 398K views and 7.4K bookmarks with a free open-source launch",
      performanceNotes: "398K views is solid, but 7.4K bookmarks on 2.8K likes is the real signal. People saved this at more than twice the rate they liked it, which is classic utility content behavior.",
      whatWorked: [
        "The hook is clear and practical: a free, open-source agent skill to help you get recommended by AI. The value proposition is immediate.",
        "The visual storytelling uses motion graphics to make an abstract SEO-adjacent idea feel simple. The viewer understands the outcome without reading docs.",
        "The distribution worked because the post is inherently shareable and saveable. Builders can send it to teammates, and marketers can bookmark it for later.",
      ],
      clipVaultPlaybook: "We would turn this into a 15 second outcome-first clip for X, a how-it-works vertical for Reels and Shorts, and a tactical LinkedIn cut for marketers. The CTA in every cut should be simple: try the free skill.",
    },
  },
  {
    id: "shivanipod-fo",
    slug: "fo-ai-assistant",
    platform: "X",
    platformUrl: "https://x.com/shivanipod/status/2127825056449388811",
    thumbnailUrl: "/thumbnails/shivanipod-fo.jpg",
    avatarUrl: "/avatars/shivanipod.jpg",
    mp4Url: "/videos/shivanipod-fo.mp4",
    authorName: "Shivani Poddar",
    handle: "@shivanipod",
    followers: "15.2K followers",
    dateLabel: "Dec 1, 2026",
    postCopy: "Can AI assistants actually get sh*t done for you in the real world? That's why I built Fo, the first AI assistant that gives AI humans.",
    views: "276K",
    replies: "47",
    reposts: "27",
    likes: "245",
    bookmarks: "165",
    tags: ["AI assistant", "Product launch", "Human-in-the-loop", "Founder-led", "Consumer AI", "X"],
    summary: "Fo led with a sharp real-world question and answered it with a simple product promise. The founder-led framing made a crowded AI assistant category feel specific again.",
    radarScore: { hook: 5, pacing: 4, postCopy: 4, distribution: 4, saveIntent: 4 },
    article: {
      headline: "How Fo used a founder-led question to break through the AI assistant noise",
      performanceNotes: "276K views on 15.2K followers shows strong distribution beyond the core audience. The 165 bookmarks on 245 likes indicates meaningful intent from viewers who want to see whether the product delivers.",
      whatWorked: [
        "The hook asks a question everyone in AI is already thinking: can assistants actually get real work done? That makes the viewer lean in immediately.",
        "The visual storytelling stays grounded in real-world outcomes. Instead of abstract agent talk, the product is framed around tasks getting done.",
        "The distribution worked because the founder voice feels direct and honest. That tone cuts through polished AI launch fatigue.",
      ],
      clipVaultPlaybook: "We would build a question-hook clip for X, a task-demo vertical for Reels and Shorts, and a founder thesis cut for LinkedIn. The first three seconds should always keep the core question on screen.",
    },
  },
  {
    id: "katibmoe-one",
    slug: "one-trust-layer",
    platform: "X",
    platformUrl: "https://x.com/katibmoe/status/2127825428555428028",
    thumbnailUrl: "/thumbnails/katibmoe-one-07.jpg",
    avatarUrl: "/avatars/katibmoe.jpg",
    mp4Url: "/videos/katibmoe-one.mp4",
    authorName: "Moe",
    handle: "@katibmoe",
    followers: "3.3K followers",
    dateLabel: "Dec 1, 2026",
    postCopy: "We raised $7M for this moment. Introducing One, the world's first trust layer for AI agents. 160,000+ tools. 1,100+ platforms.",
    views: "87.9K",
    replies: "77",
    reposts: "32",
    likes: "201",
    bookmarks: "108",
    tags: ["AI agents", "Fundraise", "Trust layer", "Developer tools", "Product launch", "X"],
    summary: "One combined fundraise credibility with a big category claim and concrete scale numbers. The launch gave people a quick way to understand why a trust layer for agents matters.",
    radarScore: { hook: 4, pacing: 4, postCopy: 4, distribution: 3, saveIntent: 4 },
    article: {
      headline: "How One launched a trust layer for AI agents with a $7M fundraise post",
      performanceNotes: "87.9K views from a 3.3K follower account is efficient reach for a technical product launch. Bookmarks relative to likes suggest developer interest in revisiting the platform claim.",
      whatWorked: [
        "The hook stacks three signals fast: $7M raised, a clear category claim, and large scale numbers. That gives the post immediate credibility.",
        "The visual pacing moves quickly through the product promise. It keeps the trust-layer concept concrete by showing the scale of tools and platforms.",
        "The distribution worked because the message is simple to retell. A trust layer for AI agents is a category people can understand and debate in one line.",
      ],
      clipVaultPlaybook: "We would create a stats-first hook for X, a product explainer for LinkedIn, and a fast visual proof cut for Reels and Shorts. The sequence should hit raise, category, and scale numbers in the first five seconds.",
    },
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

  const weekLabel = `${monday.getUTCDate()} ${MONTHS[monday.getUTCMonth()]} to ${sunday.getUTCDate()} ${MONTHS[sunday.getUTCMonth()]} · Updated weekly`;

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
