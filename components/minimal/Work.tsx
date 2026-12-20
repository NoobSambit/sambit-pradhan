import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiHyprland,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiRust,
  SiTypescript,
  SiDart,
  SiNestjs,
  SiSupabase,
  SiPrisma,
  SiFirebase,
  SiQt,
  SiBlender,
  SiArchlinux,
  SiNeovim,
  SiSqlite,
  SiOllama,
  SiGithubactions,
  SiLangchain,
  SiLua,
} from "react-icons/si";
import { allProjects, featured } from "@/data/minimal";
import { Gallery } from "./Gallery";
import styles from "./Work.module.css";
export function Projects() {
  return <Gallery projects={allProjects} featuredCount={featured.length} />;
}
const groups: [string, [string, IconType][]][] = [
  [
    "Languages",
    [
      ["TypeScript", SiTypescript],
      ["Python", SiPython],
      ["Rust", SiRust],
      ["Dart", SiDart],
      ["Luau", SiLua],
    ],
  ],
  [
    "Backend",
    [
      ["Node.js", SiNodedotjs],
      ["NestJS", SiNestjs],
      ["FastAPI", SiFastapi],
      ["Prisma", SiPrisma],
      ["Supabase", SiSupabase],
      ["Firebase", SiFirebase],
    ],
  ],
  [
    "Storage",
    [
      ["PostgreSQL", SiPostgresql],
      ["Redis", SiRedis],
      ["MongoDB", SiMongodb],
      ["SQLite", SiSqlite],
    ],
  ],
  [
    "Interfaces",
    [
      ["React", SiReact],
      ["Next.js", SiNextdotjs],
      ["Flutter", SiFlutter],
      ["Qt Quick", SiQt],
      ["Blender", SiBlender],
    ],
  ],
  [
    "AI & automation",
    [
      ["Ollama", SiOllama],
      ["LangChain", SiLangchain],
      ["GitHub Actions", SiGithubactions],
    ],
  ],
  [
    "On my machine",
    [
      ["Arch Linux", SiArchlinux],
      ["Neovim", SiNeovim],
      ["Docker", SiDocker],
      ["Git", SiGit],
      ["Hyprland", SiHyprland],
    ],
  ],
];
export function Stack() {
  return (
    <section id="stack">
      <div className={styles.heading}>
        <h2>Tech stack</h2>
        <span>
          {groups.reduce((n, [, tools]) => n + tools.length, 0)} tools
        </span>
      </div>
      <dl className={styles.stack}>
        {groups.map(([group, tools]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              {tools.map(([label, Icon]) => (
                <span key={label}>
                  <Icon aria-hidden="true" />
                  {label}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
