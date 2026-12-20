import {
  getProjectBySlug,
  getProjectCanonicalPath,
  type DocumentedProjectSlug,
} from "@/lib/projects";

export const email = "sambit.pradhan.dev@gmail.com";
export const github = "https://github.com/NoobSambit";
export const linkedIn = "https://linkedin.com/in/sambit-pradhan";
export const categories = ["AI", "Platforms", "Tools", "Creative"] as const;
export type Project = {
  id: string;
  name: string;
  category: (typeof categories)[number];
  period: string;
  summary: string;
  detail: string;
  notes: string[];
  stack: string[];
  docs?: string;
  source?: string;
  demo?: string;
  lab?: string;
};

function documented(id: DocumentedProjectSlug, showSource = true) {
  const project = getProjectBySlug(id);
  return {
    id,
    name: project.name,
    docs: getProjectCanonicalPath(id),
    source: showSource ? project.repository : undefined,
    stack: project.stack,
  };
}

export const featured: Project[] = [
  {
    ...documented("agent-playground"),
    category: "AI",
    period: "2025 – now",
    summary:
      "A multi-agent workspace where you can trace a reply back to its source.",
    detail:
      "When an agent gets a fact about me wrong, I want to know where it picked that up. I built a timeline that connects a reply to the conversation, memories and library entries that informed it.",
    notes: [
      "Each agent has its own identity, relationships and memory. Correcting a memory changes what the agent can recall in the next conversation.",
      "The same workflow can run against Ollama, Groq or Gemini. Each run records the provider, evaluation and any repair attempts.",
    ],
  },
  {
    id: "hoplane",
    name: "HopLane",
    category: "Platforms",
    period: "In development",
    summary:
      "School transport with route matching and seat reservations between stops.",
    detail:
      "A van can be full on the way to one school and half empty a few streets later. I model a booking as a stretch of the route so the driver can reuse a seat after a drop-off.",
    notes: [
      "The matcher ranks pickup and drop-off positions, then checks the latest seat inventory before a family can reserve.",
      "I checked 36,100 pairs of trips on a 20-stop route against the individual segments each rider would occupy.",
    ],
    stack: ["TypeScript", "NestJS", "PostgreSQL", "PostGIS", "Flutter"],
    lab: "seats",
  },
  {
    ...documented("armyverse"),
    category: "Platforms",
    period: "2025 – 2026",
    summary:
      "A place for 1,100 BTS fans to make playlists, write and play together.",
    detail:
      "People who played my first music quiz kept coming back for competitions. I gave them one place to build a playlist around a favorite era, publish posts and take on a daily listening quest.",
    notes: [
      "The playlist builder works with a catalog of over 1,000 tracks. I split large Spotify exports into batches of 100.",
      "Quest checks read through Last.fm history and preserve earned progress when a later request returns fewer plays.",
    ],
    demo: "https://armyverse.vercel.app/",
  },
  {
    id: "daansetu",
    name: "DaanSetu",
    category: "Platforms",
    period: "2025 – 2026",
    summary: "Donations, volunteering and payments for Indian nonprofits.",
    detail:
      "I wanted a donor to be able to follow a contribution and an NGO to reconcile it. Those two views have to agree even if someone closes the checkout tab or a payment gets refunded.",
    notes: [
      "I connected PayPal orders, recurring payments, refunds and webhook events to donation records and payout reconciliation.",
      "PostgreSQL row policies separate what supporters, NGO staff and moderators can access. Corporate teams can also find partners for CSR work.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "PayPal"],
    source: github + "/DaanSetu",
  },
  {
    id: "pixelproof",
    name: "PixelProof",
    category: "Tools",
    period: "2026",
    summary:
      "A coding-agent skill that measures where a frontend diverges from its mockup.",
    detail:
      "I gave two fresh coding agents the same dashboard image. One used its normal workflow. The other had to identify the regions of the page, capture them in Chromium and check the controls after each repair.",
    notes: [
      "On this single dashboard, PixelProof finished with 11.2% lower mean RGB error. Both versions passed all four interaction checks.",
      "I published the reference, initial and final captures, diffs and a viewer so anyone can examine the result.",
    ],
    stack: ["Node.js", "Playwright", "Pixelmatch", "Chromium"],
    source: github + "/pixelproof",
    lab: "comparison",
  },
  {
    id: "adhikarai",
    name: "AdhikarAI",
    category: "AI",
    period: "2026",
    summary: "A multilingual assistant for finding Indian welfare schemes.",
    detail:
      "People often know the situation they need help with long before they know the name of a scheme. I built an interview that asks one question at a time, then explains which rules match and which details are missing.",
    notes: [
      "Eligibility rules and cross-scheme exclusions are evaluated against the applicant’s answers. The result includes a document checklist.",
      "The voice prototype asks for clarification when transcription confidence is low. Speech and translation depend on local services.",
    ],
    stack: ["Python", "FastAPI", "Next.js", "Redis", "PostgreSQL"],
    source: github + "/AdhikarAI",
  },
  {
    id: "hyprnotch",
    name: "Hyprnotch",
    category: "Tools",
    period: "In development",
    summary:
      "A native, keyboard-friendly desktop notch for Arch Linux and Hyprland.",
    detail:
      "I spend most of my day in Hyprland. I wanted a small surface that could sit on the display edge, float above a window, or get out of my way while I work.",
    notes: [
      "Rust owns the shared behavior. Qt Quick renders two distinct themes, Cove and Relay.",
      "I’m testing placement, gestures, keyboard focus and restoring the previous configuration when a preview is cancelled.",
    ],
    stack: ["Rust", "Qt Quick", "QML", "Hyprland", "Linux"],
  },
  {
    ...documented("docbuilder"),
    category: "AI",
    period: "2025 – 2026",
    summary:
      "Research a topic once and turn it into an editable document or slide deck.",
    detail:
      "Editing a single paragraph used to leave the rest of a generated report out of sync. I pass the outline and surrounding sections into each rewrite so the editor has context.",
    notes: [
      "A retrieval step combines web research with a FAISS index before drafting.",
      "Separate Python exporters build editable Word documents and PowerPoint decks with four presentation themes.",
    ],
  },
];

export const moreProjects: Project[] = [
  {
    ...documented("gym-tracker", false),
    name: "Gym Tracker",
    category: "Platforms",
    period: "2026",
    summary: "An offline training log that can recover a workout mid-set.",
    detail:
      "A gym session should survive a dropped connection, a killed app or a forgotten login. I made the local database the first place every set lands.",
    notes: [
      "Drift stores active workouts, rest timers and 118 original exercises. A local queue handles optional account sync.",
      "The server recalculates private challenge scores from workout records.",
    ],
  },
  {
    ...documented("kisan-setu"),
    category: "AI",
    period: "2026",
    source: github + "/KisanSetu-2.0",
    summary: "Farm planning with satellite imagery, weather and market data.",
    detail:
      "I use the farmer’s parcel boundary to connect crop health, weather and market information to the same piece of land.",
    notes: [
      "Sentinel-2 overlays show where the imagery came from and how precise it is.",
      "A multilingual assistant uses the farm profile for follow-up questions. The bidding interface is still a prototype.",
    ],
  },
  {
    id: "armybattles",
    name: "ARMYBATTLES",
    category: "Platforms",
    period: "2025 – 2026",
    summary: "Timed listening competitions with solo and team leaderboards.",
    detail:
      "A leaderboard sounds simple until two teams finish a battle while listening data is still arriving. I had to define when a play counts and when a score becomes final.",
    notes: [
      "Hosts choose a playlist and time window. Scheduled checks match Last.fm plays against the eligible tracks.",
      "The system aggregates team scores and freezes results when a competition ends.",
    ],
    stack: ["Next.js", "MongoDB", "Mongoose", "Last.fm", "Spotify"],
    source: github + "/ARMYBATTLES",
  },
  {
    id: "blender-reference",
    name: "Blender Reference Fidelity",
    category: "Tools",
    period: "2026",
    summary: "An agent skill for checking 3D models from multiple angles.",
    detail:
      "A flat window with curved trim can look right from the front. I built a small example where a top view exposes the missing depth.",
    notes: [
      "The review breaks a model into parts and checks proportions against the reference from several viewpoints.",
      "The repository includes a comparison of the reference, the misleading front view and the corrected geometry.",
    ],
    stack: ["Blender", "Python", "Agent Skills"],
    source: github + "/blender-reference-fidelity",
  },
  {
    ...documented("insightquill", false),
    category: "Platforms",
    period: "2026",
    summary: "An academic workspace for quizzes, attendance and feedback.",
    detail:
      "The same assessment looks different to a student, a teacher and a department head. I built separate workflows on top of a shared academic record.",
    notes: [
      "Faculty can draft assessments, check eligibility and review class feedback.",
      "Departments can compare results and export scorecards and flagged entries to PDF or Excel.",
    ],
  },
  {
    id: "flight",
    name: "Arcade Flight Controller",
    category: "Creative",
    period: "2026",
    summary: "Server-controlled hover physics for Roblox vehicles.",
    detail:
      "I wanted the handling of an arcade car in the air. The controller keeps altitude when the pilot lets go and banks the vehicle through turns.",
    notes: [
      "I separated the physics from the vehicle model so a new vehicle can use a different preset.",
      "Swept collision checks, ground clearance and braking on stale input all run on the server.",
    ],
    stack: ["Luau", "Roblox", "Physics"],
    source: github + "/roblox-arcade-flight-controller",
  },
  {
    id: "chase-camera",
    name: "Vehicle Chase Camera",
    category: "Creative",
    period: "2026",
    summary: "A third-person camera for ground and aerial vehicles.",
    detail:
      "I wanted a player to look around mid-turn, let go and smoothly pick up the vehicle’s heading. Grabbing the camera again interrupts the return at its current angle.",
    notes: [
      "The camera checks for obstructions with a sphere and gradually restores the follow distance.",
      "Per-vehicle settings control zoom, view angle, response and pitch limits.",
    ],
    stack: ["Luau", "Roblox", "Camera controls"],
    source: github + "/roblox-vehicle-camera-controller",
  },
  {
    id: "animation-studio",
    name: "AnimationStudio",
    category: "Creative",
    period: "2026",
    summary: "A production workflow for a Hindi short about Neelkanth.",
    detail:
      "I used a one-minute retelling of Samudra Manthan to bring narration, scene timing, rendered assets and Devanagari subtitles into a single production.",
    notes: [
      "The project keeps Blender scene scripts, audio, subtitles and compositions together.",
      "The length of the recorded narration determines the final timing of the vertical sequence.",
    ],
    stack: ["Blender", "Python", "HyperFrames"],
    source: github + "/AnimationStudio",
  },
  {
    id: "indiaforbts",
    name: "IndiaForBTS",
    category: "Platforms",
    period: "2026",
    summary: "A shared home for regional fan missions, charts and events.",
    detail:
      "I split the work of collecting listening data from the pages fans use to follow missions and compare regional progress.",
    notes: [
      "Background jobs prepare leaderboards and chart snapshots for the web app.",
      "The prototype includes seeded data and provider adapters for developing the tracker flows.",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "GitHub Actions"],
    source: github + "/ktxjgvlvl",
  },
  {
    ...documented("kirana-corner"),
    category: "Platforms",
    period: "2025 – 2026",
    summary: "A neighborhood marketplace where local shops fulfill orders.",
    detail:
      "What if the corner store that already has the groceries could also handle the online order? It was the first product where I had to design both sides of a transaction.",
    notes: [
      "Customers find shops on a map, search inventory and turn a recipe into a cart.",
      "Shopkeepers manage stock and delivery status. Checkout uses a simulated payment flow.",
    ],
  },
  {
    id: "fangate",
    name: "FanGate",
    category: "Platforms",
    period: "2025",
    summary: "A BTS quiz that drew more than 500 participants in about a day.",
    detail:
      "I built a fan scorecard that combines a listening history with trivia. I shared it with the BTS community on X, and fans started sharing their results with each other.",
    notes: [
      "Players start with a Last.fm username and get a ticket-style scorecard.",
      "The project grew to include timed multiplayer quiz battles.",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Last.fm"],
    source: github + "/FANGATE",
  },
  {
    id: "sambit-os",
    name: "Sambit OS",
    category: "Creative",
    period: "2026",
    summary: "The other side of this portfolio, built like a desktop.",
    detail:
      "I wanted the code, design decisions and mistakes behind each project to be as easy to explore as files in an editor.",
    notes: [
      "The project explorer links to seven technical case studies with architecture, feature and engineering notes.",
      "Small screens get a separate touch workspace with the same project records.",
    ],
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    source: github + "/sambit-pradhan",
    demo: "/os",
  },
];

export const allProjects = [...featured, ...moreProjects];
