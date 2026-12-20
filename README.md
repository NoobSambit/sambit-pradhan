# Sambit Pradhan’s developer portfolio

Live at [https://sambitpradhan.in](https://sambitpradhan.in).

The home page at `/` opens with a skippable drawing of the profile. Press any key or scroll to skip, or use Replay intro in the footer. The landscape switches to ASCII when pressed. The speaker button opens Ronin FM. Explore eight featured projects or the full 20-project archive, follow My growth from 2018 onward, and try the HopLane and PixelProof demos. Press Ctrl+K or Cmd+K to find a section or project. Sambit OS opens the full terminal interface at `/os`. Use Minimal in the OS navigation to return.

The design draws on [Chánh Đại](https://chanhdai.com/) for the ruled column, project accordions and growth timeline, [BearerOP](https://www.bearerop.in/) for the opening sequence, profile and activity graph, [Rakshit Sisodiya](https://rakshitsisodiya.xyz/) for the project gallery and [Matthew Hamilton](https://www.matthewhamilton.dev/) for the music player.

Edit the projects and contact links in `data/minimal.ts` and project icons, preview paths and captions in `components/minimal/Gallery.tsx`. The timeline is in `components/minimal/Growth.tsx`. HopLane uses a local sample itinerary. The PixelProof slider compares the benchmark reference to the skill-assisted result. The existing project registry supplies documentation URLs, repository links and tech stacks for the seven documented projects. The calendar refreshes from `/api/portfolio-data` and falls back to a dated snapshot in `data/github-calendar.json`. See the [artwork notes](docs/minimal-artwork.md) for the illustrations and music.

## Sambit OS

- Desktop-first developer workspace UI with a persistent system sidebar and navigation.
- Overview, About, and Projects workspaces built from reusable OS components.
- Repository explorer with per-project documentation routes (`/projects/<slug>`).
- LeetCode and GitHub activity-streak visualizations, engineering metrics, logs, and technical stack panels.
- Responsive fallback for smaller screens while preserving the desktop composition.

## Tech stack

- Next.js 16
- React 19
- TypeScript
- CSS Grid and modular CSS

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To enable live GitHub and LeetCode activity, copy `.env.example` to `.env.local` and provide a read-only GitHub token. `.env.local` is intentionally ignored by Git.

## Scripts

```bash
npm run dev       # Start the development server
npm run typecheck # Validate TypeScript
npm run build     # Create a production build
npm run start     # Run the production server
```

## Project structure

```text
app/              Next.js routes, layout, and global styling
app/(os)/         OS pages and their shared stylesheet entry point
components/minimal/  Profile, controls and project list for the home page
components/os/    Reusable terminal-OS interface modules
data/             Portfolio and project documentation data
lib/              SEO config and documented-project registry
```

## Status

The visual system and core workspaces are live at [https://sambitpradhan.in](https://sambitpradhan.in). Project metrics, activity integrations, and documentation stay repository-grounded: figures shown in the UI come from the data sources wired in `data/` and the portfolio API.
