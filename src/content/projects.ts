export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  // Spans the full gallery width instead of sitting in a column.
  wide?: boolean;
};

// The kinds of experience a visitor can highlight on the /projects page.
export const projectCategories = [
  "Full-stack",
  "Front-end",
  "Mobile",
  "AI & LLMs",
  "Data & APIs",
  "Games & simulation",
  "Client & team work",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  // Shown as a badge on the project card, e.g. "2026" or "2024–2025".
  year: string;
  tagline: string;
  description: string;
  tech: string[];
  categories: ProjectCategory[];
  role: string;
  links: {
    demo?: string;
    repo?: string;
  };
  // Short skill callouts shown as accent chips on the preview card.
  showcases?: string[];
  highlights: string[];
  images?: ProjectImage[];
  // Position in the home page's Featured list (1 = first); leave unset to keep it off.
  featured?: number;
  // Replaces the status line projectStatus() derives from the links.
  status?: string;
};

export const projects: Project[] = [
  {
    slug: "look-up-app",
    title: "LOOK UP App",
    year: "2024–2025",
    tagline: "Senior design capstone — a mobile app that scans nearby planes on a 2D map or in AR by pointing your phone at the sky.",
    description:
      "A senior design capstone built with a 4-person student team over two semesters (fall 2024 – spring 2025) — a React Native mobile app that detects planes near the user and offers two ways to explore: a 2D map view, or an AR mode where the camera scans the sky and overlays live flight data once it identifies a plane in frame. Owned the front end for the 2D map experience: designing the UI, building the search and filter system in TypeScript, and designing the plane information cards. One of the bigger challenges was flight data reliability — after testing several providers, the team landed on the Flightradar24 API, and getting the payload parsed and displayed correctly took real iteration.",
    tech: ["TypeScript", "React Native", "Expo", "Flightradar24 API"],
    categories: ["Mobile", "Front-end", "Data & APIs", "Client & team work"],
    showcases: ["Mobile + AR", "Live API data", "4-person team"],
    role: "Front End Developer / Front End Designer",
    links: {
      demo: "",
      repo: "https://github.com/c4den/LookUp",
    },
    highlights: [
      "Designed and implemented the UI for the 2D map experience as part of a team, over a two-semester senior design sequence.",
      "Built and iterated on the search and filter system in TypeScript through ~4 rounds of optimization.",
      "Designed the plane information cards showing live flight data (flight number, altitude, airline) pulled from the Flightradar24 API.",
      "Solved inconsistent third-party flight data by iterating on API integration until payload parsing and display were reliable.",
      "Doubled data retrieval speed by tightening the integration between front-end and back-end systems.",
    ],
    featured: 2,
  },
  {
    slug: "learn-the-markets",
    title: "Learn the Markets",
    year: "2024–2025",
    tagline: "Full-stack company website built and maintained for a four-person startup.",
    description:
      "A fully responsive company website for Learn the Markets, built in 2024–2025 with React, Tailwind CSS, and HTML. Owned the full lifecycle — requirements, UI/UX design, development, deployment — under a one-year contract, including a year of post-launch support.",
    tech: ["React", "Tailwind CSS", "HTML"],
    categories: ["Full-stack", "Front-end", "Client & team work"],
    showcases: ["Real client work", "+70% engagement", "Owned end to end"],
    role: "Full Stack Developer",
    links: {
      demo: "",
      repo: "",
    },
    highlights: [
      "Increased user engagement by 70% with a fully responsive rebuild of the site.",
      "Owned the site for a year post-launch, handling everything from requirement gathering to deployment and maintenance.",
      "Improved functionality and user experience by 15% through feature updates, redesigns, and new animations driven by user feedback.",
    ],
  },
  {
    slug: "tournament-tracker",
    title: "Tournament Tracker",
    year: "2026",
    tagline:
      "Full-stack expense/earnings tracker for card game trips and tournaments, with its own multi-user auth and database.",
    description:
      "A full-stack web app built in 2026 for tracking expenses and earnings across card game trips and tournaments — grew out of running events at GEEK'D and wanting something better than a spreadsheet. Started as a single-file HTML prototype and rebuilt into a real multi-user app: each person signs up with their own email/password account and only ever sees their own trips, enforced at the API layer with a normalized schema (User → Trip → Transaction) so no one can see or edit someone else's data.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js"],
    categories: ["Full-stack", "Data & APIs"],
    showcases: ["Full-stack", "Secure auth", "Database design"],
    role: "Solo Developer",
    links: {
      demo: "https://tournament-tracker-rho.vercel.app/",
      repo: "https://github.com/Drowzyx1/tournament-tracker",
    },
    highlights: [
      "Built a full-stack expense/earnings tracker with Next.js, PostgreSQL, and Prisma ORM, including a normalized multi-user schema (User → Trip → Transaction).",
      "Implemented password-based authentication with NextAuth.js and bcrypt-hashed credentials, scoping every API route to the signed-in user so one person can never see or edit another's data.",
      "Debugged and fixed a production-only redirect loop caused by a cookie/secure-flag mismatch between local and Vercel environments.",
      "Deployed on Vercel with a hosted Neon Postgres database, and made the UI responsive across mobile viewports.",
    ],
    featured: 3,
  },
  {
    slug: "poker-session-tracker",
    title: "Poker Session Tracker",
    year: "2026",
    tagline:
      "Log buy-ins, rebuys, and cash-outs for a home poker game, with two-month seasons, leaderboards, and charts that sync live across the table.",
    description:
      "A poker session tracker built in 2026 for a home game group, where every buy-in and cash-out gets logged and the whole table sees the same numbers. It has four views: Standings (a two-month season race with stakes for the winner and last place, a leaderboard, a running-profit chart, a pie chart of who put money in the pot, and playful superlatives like Chip Leader and Ice Cold), a Live game mode for tracking rebuys, partial cash-outs, and top-offs, cashing players out as they leave, and settling up by chip count to restart for another game, Sessions for logging and editing past nights, and Players for individual profiles with bankroll charts and game logs. It's a single HTML file of vanilla JavaScript — no framework, no build step, and no chart library; the charts are hand-built SVG. Data syncs live across devices, so a rebuy logged on one phone shows up on everyone else's. The live demo runs on made-up players and games, so you can try everything without touching a real group's numbers.",
    tech: ["JavaScript", "HTML/CSS", "SVG", "Real-time sync"],
    categories: ["Front-end", "Data & APIs"],
    showcases: ["Live multi-device sync", "Custom SVG charts", "No framework"],
    role: "Designer & Developer",
    links: {
      demo: "/demos/poker-session-tracker.html",
      repo: "",
    },
    images: [
      {
        src: "/projects/poker-session-tracker/standings.jpg",
        alt: "Standings tab with a ranked leaderboard and a grid of awards such as Chip Leader and The Donor",
        width: 1650,
        height: 1725,
        caption: "Standings: a leaderboard with rank movement, plus awards like Chip Leader and Bad Beat.",
      },
      {
        src: "/projects/poker-session-tracker/chart.jpg",
        alt: "Line chart of each player's running profit after every night",
        width: 1572,
        height: 725,
        caption: "Running profit after each night, shown together or split per player.",
      },
      {
        src: "/projects/poker-session-tracker/live-game.jpg",
        alt: "Live game tab showing the bank total and players at the table with rebuy buttons",
        width: 1650,
        height: 1500,
        caption: "Live game: log rebuys and cash-outs as they happen, with a bank total to count against.",
      },
      {
        src: "/projects/poker-session-tracker/mobile-live-game.jpg",
        alt: "The live game screen on a phone",
        width: 780,
        height: 1688,
        caption: "Built for phones at the table.",
      },
      {
        src: "/projects/poker-session-tracker/sessions.jpg",
        alt: "Sessions tab with the latest night expanded to show each player's buy-in, cash-out, and net",
        width: 1650,
        height: 1650,
        caption: "Sessions: every night's buy-ins and cash-outs, with a check that money in matches money out.",
      },
      {
        src: "/projects/poker-session-tracker/player-profile.jpg",
        alt: "A player profile with profit, win rate, streaks, and money stats",
        width: 1650,
        height: 1950,
        caption: "Player profiles: profit, win rate, streaks, and bankroll history.",
      },
    ],
    highlights: [
      "Built a four-view app (Standings, Live game, Sessions, Players) in a single vanilla JavaScript file with no framework or build step.",
      "Wrote the stats engine behind the leaderboard and awards: profit totals, win rate, winning/losing streaks, best and worst nights, and night-to-night consistency, filterable by week, month, season, year, or all time.",
      "Hand-built the interactive SVG charts (combined and split running-profit views, per-player bankroll charts, and a pie chart of who put money in the pot) instead of pulling in a charting library.",
      "Added two-month seasons: a season card with the current leader, last place, and days left, stakes the group sets for the winner and the last-place finisher, and a season history of champions and last places.",
      "Subscribed to shared data collections for real-time sync across devices, with view-only vs. editor access respected.",
      "Added a money-in vs. money-out check to the session form so mismatched cash counts get flagged before a night is saved.",
      "Built a restart flow for long nights: enter each player's chip count and the app works out what the bank pays out or collects, so each game is settled and checked against the bank on its own, then saves the night with a game-by-game breakdown.",
      "Designed for phones at the table: responsive layout and automatic light/dark theming.",
    ],
  },
  {
    slug: "ai-video-maker",
    title: "AI Video Maker",
    year: "2026",
    tagline:
      "Turns a topic into a finished vertical Short: Claude writes the script, then the app narrates, animates, and captions it.",
    description:
      "A desktop app built in 2026 for making faceless YouTube Shorts. Pick a channel type and a topic, and Claude writes a scene-by-scene script that you can edit, reorder, or rewrite. The app then narrates it with an AI voice and draws every frame itself: animated big text, emoji badges, counting numbers, bar charts, step diagrams, and photos, with word-by-word captions, a progress bar, and sound effects generated in code. The output is a 1080×1920 MP4 ready to upload. It runs locally from a double-click Mac app with a Streamlit interface, and can also be used from a phone on the same Wi-Fi behind a passcode. It's about 2,400 lines of Python, and the Claude API key never leaves the user's machine.",
    tech: ["Python", "Streamlit", "Claude API", "Pillow", "FFmpeg", "edge-tts"],
    categories: ["AI & LLMs", "Data & APIs"],
    showcases: ["AI scriptwriting", "Custom animation engine", "Desktop + phone"],
    role: "Designer & Developer",
    links: {
      demo: "",
      repo: "https://github.com/Drowzyx1/Ai-Video-Maker",
    },
    highlights: [
      "Built the full pipeline in about 2,400 lines of Python: script generation, voice synthesis, frame rendering, audio mixing, and video encoding.",
      "Wrote a custom animation engine: every frame is drawn with Pillow (easing curves, pop-in badges, counting numbers, growing bar charts, sliding diagrams) and streamed to FFmpeg, so a 45-second 1080×1920 Short renders in about 11 seconds, voice generation aside.",
      "Integrated Claude for scriptwriting and topic ideas through the raw API using only the Python standard library, with a model choice that trades quality for cost (about 2¢ vs. under 1¢ per script).",
      "Set up health, money, and law channels to teach rather than advise, since YouTube won't monetize AI narrators giving advice on those topics.",
      "Built a voice system on Microsoft neural voices plus offline Mac voices, with preset characters that combine voice, speed, pitch, and an audio effect.",
      "Added a photo-sourcing fallback chain (local files, optional Pixabay, then Openverse limited to commercially licensed images, then a text card) so a scene never fails and licensing stays safe.",
      "Added optional gameplay-footage backgrounds in split-screen or full-screen layouts, and phone access over local Wi-Fi protected by a passcode.",
    ],
    images: [
      {
        src: "/projects/ai-video-maker/visuals-1.jpg",
        alt: "Four frames from a generated Short: a photo card, a counting number, a bar chart comparison, and a step-by-step diagram, each with captions and a progress bar",
        width: 2232,
        height: 960,
        caption:
          "Frames from a generated Short: photo card, counting number, bar chart, and step diagram, with word-by-word captions and a progress bar.",
        wide: true,
      },
      {
        src: "/projects/ai-video-maker/visuals-2.jpg",
        alt: "Four more frames from a generated Short: emoji badges, big text with a highlighted word, a row of emoji icons, and a versus comparison",
        width: 2232,
        height: 960,
        caption:
          "More scene types: emoji badges, big text with highlighted words, and VS comparisons. Rendered by the app from a script, not edited by hand.",
        wide: true,
      },
    ],
  },
  {
    slug: "pump-station-trainer",
    title: "Pump Station Maintenance Trainer",
    year: "2026",
    tagline:
      "A Unity training simulation: guide a trainee through replacing a clogged filter on a pump station, with a live checklist, mistake detection, and a run summary.",
    description:
      "A Unity virtual maintenance trainer built in November 2026 to learn C# and Unity. A trainee follows a guided, step-by-step procedure to replace a clogged hydraulic filter on a pump station, with mistake detection and an end-of-run summary: opening the access panel, closing the supply valve, waiting for the pressure to bleed off, swapping the filter, and reopening the valve. It was built in planned stages: a plain C# console model first, then the Unity scene milestone by milestone, finishing with a Profiler pass, a deliberate memory-leak investigation, and a refactor from per-frame polling to events. The interactive simulation on this page runs the same logic in the browser; the Unity project itself runs in the editor.",
    tech: ["C#", "Unity 6.3 LTS", ".NET 9", "ScriptableObjects"],
    categories: ["Games & simulation"],
    showcases: ["Unity + C#", "Profiling & memory leaks", "Event-driven design"],
    role: "Solo Developer",
    links: {
      demo: "",
      repo: "https://github.com/Drowzyx1/PumpStationTrainer",
    },
    status: "Playable browser simulation · source on GitHub",
    highlights: [
      "Built a guided six-step training procedure in Unity and C# end to end: interaction, a pressure simulation, a live checklist, mistake detection with a spark effect, and an end-of-run summary with total time, mistakes, and the slowest step.",
      "Modeled the logic first as a plain C# console app (abstract classes, interfaces, events, LINQ, reflection), then designed the Unity architecture around an IInteractable interface, with procedure steps and parts stored as ScriptableObject assets, so a new procedure needs no code.",
      "Mixed kinematic and non-kinematic physics: a code-driven kinematic access panel, and grabbable filters that fall when loose and turn kinematic when held or installed, with a trigger-collider socket that validates what it accepts.",
      "Used the Unity Profiler to confirm zero per-frame allocations, then planted a 58 B-per-frame garbage allocation and traced it down the Hierarchy to a single method.",
      "Reproduced and fixed a memory leak with Memory Profiler snapshots: a listener on a static event that never unsubscribed survived scene reloads and threw errors at destroyed objects.",
      "Refactored the procedure manager from per-frame polling to event-driven checks with identical behavior, so it does no work while nothing changes.",
      "Kept a bug log with the symptom, how each bug was found, its cause, the fix, and the lesson.",
    ],
    images: [
      {
        src: "/projects/pump-station-trainer/profiler-before.png",
        alt: "Unity Profiler with the Hierarchy view showing 0 B of GC Alloc for every script",
        width: 902,
        height: 613,
        caption: "Profiler pass, before: every script allocates 0 B per frame.",
        wide: true,
      },
      {
        src: "/projects/pump-station-trainer/profiler-garbage.png",
        alt: "Unity Profiler showing PressureSystem.Update allocating 58 B every frame",
        width: 1129,
        height: 718,
        caption:
          "Garbage introduced on purpose: a string concatenation in PressureSystem.Update() shows up as 58 B every frame, traced down the Hierarchy to the method.",
        wide: true,
      },
      {
        src: "/projects/pump-station-trainer/profiler-after.png",
        alt: "Unity Profiler after the fix, showing 0 B of GC Alloc again",
        width: 1153,
        height: 740,
        caption: "After removing it: back to 0 B per frame, verified in the Profiler.",
        wide: true,
      },
    ],
    featured: 1,
  },
  {
    slug: "ai-guided-portfolio",
    title: "AI-Guided Portfolio",
    year: "2026",
    tagline:
      "An AI chatbot layered on top of this portfolio that can talk about my work and navigate visitors to it.",
    description:
      "This portfolio itself, built in 2026 with Next.js, TypeScript, and Tailwind — but the interesting part is the guide chatbot running on the Claude API. It's given tool-use access to a navigate_to_project function, so it can route visitors to the right project page mid-conversation instead of just answering in text. The bot's knowledge comes straight from the same content files that power the rest of the site (profile.ts, projects.ts), so there's one source of truth instead of a separate FAQ to maintain. The API key never touches the browser — all calls go through a server-side route.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Claude API", "Tool use"],
    categories: ["AI & LLMs", "Full-stack", "Front-end"],
    showcases: ["LLM tool calling", "Secure server-side API"],
    role: "Designer & Developer",
    links: {
      demo: "",
      repo: "https://github.com/Drowzyx1/portfolio",
    },
    // This site is the project, so the live product is the page itself.
    status: "Live on this site · source on GitHub",
    highlights: [
      "Built an AI guide chatbot with tool-calling access to navigate_to_project, letting it route visitors to project pages directly instead of just describing them.",
      "Designed the content model so one set of files (profile.ts, projects.ts) drives the human-facing pages and the chatbot's knowledge — no duplicate content to maintain.",
      "Kept the API key server-side only, via a dedicated /api/chat route, so credentials never reach the client.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
}

// Register number from the project's position in the list, e.g. "03".
export function projectNumber(slug: string): string {
  const index = projects.findIndex((p) => p.slug === slug);
  return String(index + 1).padStart(2, "0");
}

// Empty when nothing applies; callers then leave the Status row out.
export function projectStatus(project: Project): string {
  if (project.status) return project.status;
  const { demo, repo } = project.links;
  const parts: string[] = [];
  if (demo) {
    if (demo.startsWith("/")) parts.push("Interactive demo on this site");
    else if (demo.includes(".vercel.app")) parts.push("Live on Vercel");
    else parts.push("Live demo");
  }
  if (repo) parts.push(parts.length ? "source on GitHub" : "Source on GitHub");
  return parts.join(" · ");
}
