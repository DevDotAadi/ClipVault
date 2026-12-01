export type CaseStudyService = "Amplification only" | "Video & Amplification";

export interface CaseStudy {
  id: string;
  company: string;
  founderName: string;
  founderTitle: string;
  founderAvatar?: string;
  date: string;
  headline: string;
  service: CaseStudyService;
  results: string[];
  testimonialUrl?: string;
  launchUrl?: string;
  caseStudyUrl?: string;
  logoUrl?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "subvocal",
    company: "Subvocal",
    founderName: "Aarush Yadav",
    founderTitle: "Co-founder and CEO, Subvocal",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2100538117870780416/hjHF_06H_bigger.jpg",
    date: "Oct 30, 2026",
    headline: "From a pre-seed launch to hundreds of pre-orders.",
    service: "Amplification only",
    results: [
      "Amplification only",
      "Hundreds of pre-orders and investor inbound from a pre-seed launch",
      "12M views on X from a founder account with 8.4K followers",
    ],
    testimonialUrl: "https://www.youtube.com/watch?v=tzYtu-PLzPQ",
    launchUrl: "https://x.com/AarushYadav47/status/2116198463847408066",
    caseStudyUrl: "/case-studies/subvocal",
  },
  {
    id: "fin",
    company: "Fin.com",
    founderName: "Nabeel Alamgir",
    founderTitle: "Co-founder, Fin.com",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2101002975925714945/_G0AfBWD_bigger.jpg",
    date: "Sep 15, 2026",
    headline: "100+ signups. Investors writing checks in DMs.",
    service: "Video & Amplification",
    results: [
      "Video & Amplification",
      "100+ signups from the launch, with investors writing checks in DMs",
      "5.3M views on X from a founder account with 19K followers",
    ],
    testimonialUrl: "https://www.youtube.com/watch?v=TgUvF_LeS3k",
    launchUrl: "https://x.com/Moneymamba/status/2099860604810916135",
    caseStudyUrl: "/case-studies/fin",
  },
  {
    id: "enrichlabs",
    company: "Enrich Labs",
    founderName: "Seijin Jung",
    founderTitle: "Co-founder, Enrich Labs",
    date: "Mar 30, 2026",
    headline: "An AI marketer. A tenfold jump in homepage traffic.",
    service: "Amplification only",
    results: [
      "Amplification only",
      "3.6M views on X reported in the campaign deck",
      "10× overnight homepage traffic reported in the campaign deck",
    ],
    testimonialUrl: "https://www.youtube.com/watch?v=va-qIcsYQ3Q",
    launchUrl: "https://x.com/SeijinJung/status/2038617288367354018",
    caseStudyUrl: "/case-studies/enrichlabs",
  },
  {
    id: "mavehealth",
    company: "Mave Health",
    founderName: "Dhawal Jain",
    founderTitle: "Founder, Mave Health",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2100538117870780416/hjHF_06H_bigger.jpg",
    date: "Mar 18, 2026",
    headline: "Six figures in pre-orders for a $500 headset.",
    service: "Amplification only",
    results: [
      "Amplification only",
      "6-figure pre-orders generated through launch-day momentum",
      "Built a growing community of early customers",
    ],
    testimonialUrl: "https://www.youtube.com/watch?v=jgXOt_b2RSs",
    launchUrl: "https://x.com/dhawaljain_/status/2034276417530151200",
    caseStudyUrl: "/case-studies/mavehealth",
  },
  {
    id: "merge",
    company: "Merge",
    founderName: "Shensi Ding",
    founderTitle: "Co-founder, Merge",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/2100538117870780416/hjHF_06H_bigger.jpg",
    date: "May 26, 2026",
    headline: "A new product. 3.67M launch-post impressions.",
    service: "Video & Amplification",
    results: [
      "Video & Amplification",
      "3.67M views on X from a founder account with 7,847 followers",
      "One of the best days in Merge's marketing history, in their words",
    ],
    testimonialUrl: "https://www.youtube.com/watch?v=J2LKOE72R8Y",
    launchUrl: "https://x.com/shensi/status/2059273388871516650",
    caseStudyUrl: "/case-studies/merge",
  },
  {
    id: "fishaudio",
    company: "Fish Audio",
    founderName: "Fish Audio",
    founderTitle: "Team, Fish Audio",
    date: "Oct 13, 2026",
    headline: "Drama 3: the most emotive and controllable TTS model in the world.",
    service: "Video & Amplification",
    results: [
      "Video & Amplification",
      "13M views on X",
      "Open-weight release with 15M+ users already on the platform",
    ],
    testimonialUrl: undefined,
    launchUrl: "https://x.com/FishAudio/status/2110038429199450126",
    caseStudyUrl: undefined,
  },
  {
    id: "blue",
    company: "Blue",
    founderName: "Omar Abdelaziz",
    founderTitle: "Founder, Blue",
    date: "Nov 10, 2026",
    headline: "We switched 10 people from iPhone to Blue. None want their iPhone back.",
    service: "Amplification only",
    results: [
      "Amplification only",
      "9.8M views on X",
      "A phone you just talk to — context-aware, app-using, notification-triaging",
    ],
    testimonialUrl: undefined,
    launchUrl: "https://x.com/OmarAbcXyz123/status/2120579219868835915",
    caseStudyUrl: undefined,
  },
  {
    id: "subq",
    company: "SubQ",
    founderName: "Alexander Whedon",
    founderTitle: "Founder, SubQ",
    date: "May 5, 2026",
    headline: "The first frontier LLM built on sub-quadratic sparse attention.",
    service: "Video & Amplification",
    results: [
      "Video & Amplification",
      "13.2M views on X",
      "12 million token context window — 52x faster than FlashAttention at 1MM tokens",
    ],
    testimonialUrl: undefined,
    launchUrl: "https://x.com/alex_whedon/status/2051663268704636937",
    caseStudyUrl: undefined,
  },
  {
    id: "wispr",
    company: "Wispr Flow",
    founderName: "Tanay Kothari",
    founderTitle: "Founder, Wispr Flow",
    founderAvatar:
      "https://pbs.twimg.com/profile_images/1461615841733058561/-lzaqDLJ_bigger.jpg",
    date: "2026",
    headline: "Notetaker: messy meeting notes, solved.",
    service: "Amplification only",
    results: [
      "Amplification only",
      "19.2M views on X",
      "Founder-led launch for a voice-first note-taking product",
    ],
    testimonialUrl: undefined,
    launchUrl: "https://x.com/tankots/status/2085033208882831615",
    caseStudyUrl: undefined,
  },
  {
    id: "agentcloak",
    company: "AgentCloak",
    founderName: "Peter Yared",
    founderTitle: "Founder, AgentCloak",
    date: "2026",
    headline: "Use any AI without sharing your real data.",
    service: "Video & Amplification",
    results: [
      "Video & Amplification",
      "2.2M views on X",
      "Privacy layer for Chinese AI services, ChatGPT, and Claude",
    ],
    testimonialUrl: undefined,
    launchUrl: "https://x.com/peteryared/status/2118028834515874112",
    caseStudyUrl: undefined,
  },
];

export const COMBINED_VIEWS = "267M+";

export const LAUNCH_PLAYBOOK = [
  {
    num: "01",
    title: "Ideation and Scripting",
    body:
      "The idea for the launch video is one of the most important steps. We spend days coming up with creative concepts that cut through the noise, present them, and then flesh it out with a full script.",
  },
  {
    num: "02",
    title: "Production and Editing",
    body:
      "We film launch videos and handle post-production — motion graphics, music, editing, and color grading — to finalize a launch video.",
  },
  {
    num: "03",
    title: "Creators and Influencers",
    body:
      "We reverse engineer a list of influencers based on your goal and your ICP. We guarantee millions of views on our launches. You can strike any influencer you wouldn't want to work with, and we replace them.",
  },
  {
    num: "04",
    title: "Launch Day",
    body:
      "We decide on the launch date together, work on post copy and media kits for your network, and ensure everyone engages on the post at the right moment.",
  },
];
