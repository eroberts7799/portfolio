// Single source of truth for the site's content and navigation.

export const site = {
  name: "Ethan Roberts",
  url: "https://ethanroberts.dev",
  bio: "I connect Israeli defense startups with U.S. buyers at CET Sandbox in Tel Aviv. On the side I build AI agents that run parts of my life.",
  email: "eroberts7799@gmail.com",
  github: "https://github.com/eroberts7799",
  linkedin: "https://www.linkedin.com/in/ethan-roberts-671452196/",
  resume:
    "https://docs.google.com/document/d/1-icQWbufuI-crBPaI88yzBOv45khEggSWBXQxw7kidg/edit?usp=sharing",
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  demo?: "awdj" | "coach" | "llm" | "autosub" | "airadar" | "raises";
  // Written as a short piece: why it exists first, then how it does the job.
  body: string[];
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "awdj",
    title: "AI DJ for Running",
    description: "The song drops right when the hard interval starts",
    demo: "awdj",
    body: [
      "Most music apps react to how hard you’re working. I wanted music that knows what’s coming. My workouts and the hills on my route are known before I start, so the music builds up like a DJ building to a drop, about a minute before the hard part.",
      "A data field I wrote for my Garmin streams the run to an engine that times the songs to the workout and adjusts if my pace drifts. I’ve run with it since August 2026.",
    ],
    stack: [
      "TypeScript",
      "Swift",
      "Monkey C (Garmin)",
      "Spotify + Strava APIs",
      "Audio DSP",
      "Vercel",
    ],
    links: [
      { label: "Source", href: "https://github.com/eroberts7799/ai-workout-dj" },
      {
        label: "Garmin Connect IQ",
        href: "https://apps.garmin.com/apps/ac986a1c-0f2b-4ea0-88d5-a9320d29195f",
      },
    ],
  },
  {
    slug: "coach",
    title: "Health Coach",
    description: "Answers my training and food questions from my real watch data",
    demo: "coach",
    body: [
      "My watch tracks my sleep and training in detail, but none of it tells me what to do at 6 a.m. So I built a coach that reads the night, knows my training plan, and tells me what to eat and how to train.",
      "A server pulls my Garmin data every hour. I can text it a question, a meal photo or a voice note, and it answers from my real numbers.",
    ],
    stack: ["Python", "SQLite", "LLM agent", "Telegram", "Garmin + WHOOP v2 API"],
    links: [{ label: "Source", href: "https://github.com/eroberts7799/health-tracker" }],
  },
  {
    slug: "job-hub",
    title: "Job Hub",
    description: "Agents find who to write to. I write the note.",
    body: [
      "I’m looking for my next job in Boston, and the bet is speed. A cold application mostly goes nowhere. A short note to a real person, sent the day their company raises money or posts a role, gets a conversation.",
      "Every night agents find new raises and openings at Boston companies, pick who to write to, and write a suggested draft. I rewrite each one in my own words before it goes out, and someone who replies never gets a follow-up.",
    ],
    stack: [
      "Claude Code (headless)",
      "Next.js",
      "Postgres (Neon)",
      "Swift (iOS app)",
      "Python",
      "launchd + cron",
      "Gmail",
    ],
    links: [{ label: "Source", href: "https://github.com/eroberts7799/job-hub" }],
  },
  {
    slug: "llm",
    title: "LLM from scratch",
    description: "A small GPT I built from scratch to learn how they work",
    demo: "llm",
    body: [
      "I use language models all day and wanted to understand them well enough to know what they can and can’t do. So I built one from an empty Python file, with no libraries doing the thinking, and wrote down in plain language why each piece exists.",
      "It trains on a MacBook, on sixty Wikipedia health articles. Then I pointed the same model at 3.5 years of my own Garmin heart-rate data. When my effort changes, it predicts my heart rate with 24 to 28 percent less error than assuming it stays the same.",
    ],
    stack: ["Python", "PyTorch", "Tokenization → attention → SFT"],
    links: [{ label: "Source", href: "https://github.com/eroberts7799/llm-from-scratch" }],
  },
  {
    slug: "autosub",
    title: "Fantasy Auto-Sub",
    description: "Benches my injured starters before kickoff while I sleep in Tel Aviv",
    demo: "autosub",
    body: [
      "Fantasy lineups lock at kickoff, and NFL teams often rule players out in the last hour before it. I live in Tel Aviv, where the Sunday night game starts after 3 a.m., and I was tired of losing weeks to a starter scratched while I was asleep.",
      "So a script checks my lineup a few minutes before each kickoff. If a starter is ruled out, it swaps in the best healthy bench player and texts me what it did. If anything looks off, it changes nothing and tells me.",
    ],
    stack: ["Python (standard library only)", "ESPN fantasy API (unofficial)", "systemd timers", "Telegram"],
    links: [{ label: "Source", href: "https://github.com/eroberts7799/fantasy-autosub" }],
  },
  {
    slug: "ai-radar",
    title: "AI Radar",
    description: "Emails me one to three AI tools worth trying each morning",
    demo: "airadar",
    body: [
      "New AI tools ship every day and most aren’t worth an hour. I wanted something to read all of it and tell me only what’s worth trying today, and why it matters for what I’m building.",
      "Every morning an agent emails me one to three tools, each with a link, why I should care, and who already does something similar. There’s no code. It’s one prompt on a schedule that knows what I’m working on. It’s run daily since September 2026.",
    ],
    stack: ["Claude scheduled task (cloud)", "Claude Sonnet", "Web search", "Gmail"],
    links: [],
  },
  {
    slug: "fundraising-radar",
    title: "Fundraising Radar",
    description: "Boston startups that just raised",
    demo: "raises",
    body: [
      "Boston is home, and I want to know which new health companies there just raised money. Every night an agent finds Boston area startups, health tech first plus defense and dual-use, that announced a pre-seed through Series B round in the last 90 days. The new ones land in my morning email.",
      "It runs in two stages. At 3:30 a.m. an agent on my Mac reads the funding press, accelerator and investor portfolio pages, and SEC filings when the news is thin. It has to open each announcement to confirm the date before it can include a raise. Then a plain Python script checks the agent’s work and drops any startup without a headquarters or verified office in the Boston metro.",
      "What survives merges into a running radar file that keeps the date each startup was first seen and my own status notes, which the agent can never overwrite. A second agent in the cloud reads the file and sends the email, flagging anything announced in the last two weeks. It has run since September 2026 and had 29 startups on it as of late November.",
    ],
    stack: ["Claude Code (headless)", "Python", "launchd", "Claude scheduled task (cloud)", "Gmail"],
    links: [{ label: "Source", href: "https://github.com/eroberts7799/fundraising-radar" }],
  },
];

export const pageTitles: Record<string, string> = {
  "/about": "About",
  "/newsletter": "Defense Tech Newsletter",
  ...Object.fromEntries(projects.map((p) => [`/${p.slug}`, p.title])),
};
