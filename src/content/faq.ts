import { PLATFORMS_LIST_TEXT } from "@/config/site";

export const FAQS = [
  {
    q: "What does Clip Vault do?",
    a: `Clip Vault is the short-form distribution arm of The Beyond Search. We turn demos, launch videos and founder footage into short clips and post them natively across ${PLATFORMS_LIST_TEXT}.`,
  },
  {
    q: "Do I need to build with The Beyond Search to work with Clip Vault?",
    a:
      "No. Clip Vault works with any product or founder. If you build with The Beyond Search, we plan the launch alongside the build.",
  },
  {
    q: "What footage do I need?",
    a:
      "A product demo, a launch video, a podcast or interview, or raw founder footage. If you have nothing yet, we can help you plan what to record.",
  },
  {
    q: "Which platforms do you post on?",
    a: `${PLATFORMS_LIST_TEXT}.`,
  },
  {
    q: "Can you guarantee views?",
    a:
      "No. Views depend on the content, the audience and the timing, and we do not promise numbers we cannot control. We tell you the plan, track what happens, and share what we learn.",
  },
  {
    q: "How do I get started?",
    a:
      "Book a call. We look at what you have, tell you what is worth clipping, and propose a plan.",
  },
];

export const ASK_AI_ITEMS = [
  {
    name: "ChatGPT",
    provider: "openai",
    url: "https://chatgpt.com",
  },
  {
    name: "Claude",
    provider: "claude",
    url: "https://claude.ai/new",
  },
  {
    name: "Perplexity",
    provider: "perplexity",
    url: "https://www.perplexity.ai/search",
  },
];
