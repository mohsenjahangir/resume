export type ProjectCategory = "React" | "Next.js" | "Automation";

export type Project = {
  number: string;
  name: string;
  category: ProjectCategory;
  type: string;
  description: string;
  stack: string[];
  tone: "violet" | "green" | "blue";
  demo: string;
  /** Page whose screenshot is shown, when different from the demo URL. */
  preview?: string;
  repo: string;
  challenge: string;
  decisions: string[];
  highlights: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    name: "GameBaz",
    category: "React",
    type: "Game discovery platform",
    description:
      "A game discovery experience with searchable content, flexible filtering, saved games, and a responsive browsing experience.",
    stack: ["React 19", "TypeScript", "Vite", "Chakra UI", "Zod"],
    tone: "violet",
    demo: "https://gamebaz-pi.vercel.app/",
    repo: "https://github.com/mohsenjahangir/gamebaz",
    challenge: "Make a growing game catalogue easy to explore without overwhelming the user.",
    decisions: [
      "Added multi-criteria sorting and adjustable page sizes to support different browsing habits.",
      "Built grid and list layouts, keyboard search shortcuts, and clearer active-filter feedback.",
      "Added saved-game export and shareable game links to make discovery more useful beyond a single visit.",
      "Added an on-demand details view backed by the FreeToGame detail endpoint, with Zod-validated responses, retry on failure and no invented data when fields are missing.",
      "Moved filtering, sorting and recommendations into pure, unit-tested modules, and covered key journeys with Playwright.",
    ],
    highlights: [
      "Search and filtering",
      "Grid and list views",
      "Saved games and export",
      "Screenshots and system requirements",
      "Keyboard-friendly navigation",
    ],
  },
  {
    number: "02",
    name: "Meal Tracker",
    category: "React",
    type: "Nutrition tracking application",
    description:
      "A meal tracking app using reusable React patterns, Context API, custom hooks, and validated API data.",
    stack: ["React 19", "TypeScript", "Context API", "Custom Hooks", "Zod"],
    tone: "green",
    demo: "https://meal-tracker-main.vercel.app/",
    repo: "https://github.com/mohsenjahangir/meal-tracker-main",
    challenge:
      "Keep everyday meal logging straightforward while handling asynchronous recipe data and persistent daily progress.",
    decisions: [
      "Used a debounced search and AbortController to avoid stale recipe requests.",
      "Validated API responses with Zod before treating external data as typed application data.",
      "Implemented reusable meal templates, configurable hydration goals, and exportable daily journals.",
      "Extracted streaks, weekly totals, filtering and CSV export into clock-injected pure functions so the business logic is deterministic to test.",
    ],
    highlights: [
      "Debounced recipe search",
      "Recipe details and one-tap logging",
      "Runtime data validation",
      "Meal templates",
      "Water and calorie goals",
      "CSV and JSON journal export",
    ],
  },
  {
    number: "03",
    name: "VELORE",
    category: "Next.js",
    type: "Modern e-commerce experience",
    description:
      "A premium storefront concept with product discovery, shopping flows, and stateful cart and wishlist experiences.",
    stack: ["Next.js", "TypeScript", "Zustand", "TanStack Query"],
    tone: "blue",
    demo: "https://velore-ten.vercel.app/",
    repo: "https://github.com/mohsenjahangir/velore",
    challenge: "Create a cohesive shopping journey from product discovery through cart and wishlist management.",
    decisions: [
      "Added recently viewed products and product size guidance to support product evaluation.",
      "Made cart state more actionable with shipping progress, save-for-later, and clear-cart confirmation.",
      "Added export actions for cart and wishlist data.",
      "Centralised pricing, promotion and shipping rules in one unit-tested module shared by the bag, checkout and confirmation.",
      "Rendered product pages on the server with per-product metadata and structured data, and mirrored shop filters to the URL so filtered views can be shared.",
    ],
    highlights: [
      "Product size guide",
      "Recently viewed products",
      "Shipping progress",
      "Save for later",
      "Shareable filtered views",
      "Accessible quick view and dialogs",
    ],
  },
  {
    number: "04",
    name: "AI News Telegram Automation",
    category: "Automation",
    type: "AI-powered news publishing pipeline",
    description:
      "An automated editorial pipeline that turns AI-industry RSS coverage into concise, source-grounded Telegram posts, with AI-assisted writing, media processing, and scheduled publishing.",
    stack: ["Python 3.12", "Gemini API", "Cloudflare Workers AI", "GitHub Actions", "Telegram Bot API", "FFmpeg"],
    tone: "violet",
    demo: "https://t.me/FuckingAINews",
    preview: "https://github.com/mohsenjahangir/ai-news-telegram",
    repo: "https://github.com/mohsenjahangir/ai-news-telegram",
    challenge:
      "Build a low-cost, hands-off publishing workflow that discovers relevant AI news, avoids duplicate stories, produces engaging but evidence-grounded summaries, and publishes media-rich posts to a public Telegram channel.",
    decisions: [
      "Aggregated AI-industry coverage from RSS and Atom feeds, then ranked stories by relevance and recency while tracking previously published URLs.",
      "Used Gemini for editorial summaries with Cloudflare Workers AI as a fallback, and constrained summaries to the supplied publisher headline and description to reduce unsupported claims.",
      "Designed a media pipeline that prioritizes relevant rights-cleared assets, uses generated artwork as a fallback, and processes video with FFmpeg before Telegram delivery.",
      "Automated publishing through GitHub Actions with scheduled and manual runs, while persisting publication and writing-history data to reduce duplicates and repetitive copy.",
    ],
    highlights: [
      "RSS / Atom news aggregation",
      "AI-assisted editorial summaries",
      "Gemini + Cloudflare fallback",
      "Duplicate-story prevention",
      "Rights-aware media selection",
      "FFmpeg video processing",
      "Scheduled Telegram publishing",
    ],
  },
];
