"use client";

import Image from "next/image";
import { useRef, useEffect, useLayoutEffect, useState } from "react";
import { LuArrowUpRight, LuArrowRight, LuArrowLeft, LuX } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { categories, type Project } from "@/data/minimal";
import {
  LuAudioLines,
  LuBot,
  LuBox,
  LuCamera,
  LuChevronRight,
  LuChevronsDownUp,
  LuChevronsUpDown,
  LuDumbbell,
  LuFileText,
  LuFilm,
  LuGraduationCap,
  LuHandHeart,
  LuLanguages,
  LuMonitor,
  LuPanelTop,
  LuPlane,
  LuRadio,
  LuRoute,
  LuScan,
  LuSprout,
  LuStore,
  LuSwords,
  LuTicket,
  LuFlaskConical,
} from "react-icons/lu";
import type { IconType } from "react-icons";
const marks: Record<string, IconType> = {
  "agent-playground": LuBot,
  hoplane: LuRoute,
  armyverse: LuAudioLines,
  daansetu: LuHandHeart,
  pixelproof: LuScan,
  adhikarai: LuLanguages,
  hyprnotch: LuPanelTop,
  docbuilder: LuFileText,
  "gym-tracker": LuDumbbell,
  "kisan-setu": LuSprout,
  armybattles: LuSwords,
  "blender-reference": LuBox,
  insightquill: LuGraduationCap,
  flight: LuPlane,
  "chase-camera": LuCamera,
  "animation-studio": LuFilm,
  indiaforbts: LuRadio,
  "kirana-corner": LuStore,
  fangate: LuTicket,
  "sambit-os": LuMonitor,
};
import s from "./Work.module.css";

const previews: Record<string, string[]> = {
  "agent-playground": [
    "agent-playground/agent-build-grow",
    "agent-playground/memory-inspection",
    "agent-playground/conversation-trace",
  ],
  armyverse: [
    "armyverse/ai-playlist",
    "armyverse/spotify-export",
    "armyverse/fandom-analytics",
  ],
  daansetu: ["/ink/projects/daansetu.webp"],
  armybattles: [
    "/ink/projects/battle.webp",
    "/ink/projects/battle-emblem.webp",
  ],
  "animation-studio": [
    "/ink/projects/neelkanth.webp",
    "/ink/projects/parvati.webp",
  ],
  hoplane: ["/ink/projects/ride.webp", "/ink/projects/seats.webp"],
  hyprnotch: ["/ink/projects/notch.webp", "/ink/projects/position.webp"],
  pixelproof: ["/ink/projects/pixelproof.webp", "/ink/projects/reference.webp"],
  "blender-reference": ["/ink/projects/window.webp"],
  "gym-tracker": [
    "gym_tracker/offline-training-foundation",
    "gym_tracker/workout-recovery-engine",
  ],
  docbuilder: [
    "docbuilder/outline-generation",
    "docbuilder/dual-format-export",
  ],
  "kirana-corner": [
    "kirana_corner/nearby-shop-discovery",
    "kirana_corner/recipe-to-cart",
  ],
  insightquill: [
    "insightquill/quiz-lifecycle",
    "insightquill/feedback-intelligence",
  ],
  "kisan-setu": ["kisansetu/satellite-health", "kisansetu/market-intelligence"],
};

const captions: Record<string, string[]> = {
  "agent-playground": [
    "Building an agent",
    "Memory inspection",
    "Conversation trace",
  ],
  armyverse: ["Playlist builder", "Spotify export", "Listening analytics"],
  daansetu: ["Nonprofit discovery page"],
  hoplane: ["Ride tracking", "Seat reservations"],
  hyprnotch: ["Desktop notch", "Position settings"],
  pixelproof: ["Benchmark build", "Reference mockup"],
  "blender-reference": ["Bay window geometry from three angles"],
  "animation-studio": ["Neelkanth portrait", "Parvati portrait"],
  armybattles: ["Listening competitions", "ARMYBATTLES emblem"],
  "gym-tracker": ["Offline training log", "Workout recovery"],
  docbuilder: ["Outline generation", "Document and slide export"],
  "kirana-corner": ["Local shop discovery", "Recipe to cart"],
  insightquill: ["Quiz workflow", "Feedback analysis"],
  "kisan-setu": ["Satellite crop health", "Market data"],
};

const isStudy = (id: string) =>
  ["daansetu", "hoplane", "hyprnotch"].includes(id);
function caption(id: string, index: number) {
  const label = captions[id][index];
  return isStudy(id) ? "Design study · " + label : label;
}

function Preview({
  id,
  slide = 0,
  large = false,
}: {
  id: string;
  slide?: number;
  large?: boolean;
}) {
  const path = previews[id][slide];
  const source = path.startsWith("/")
    ? path
    : "/project_banners/" + path + ".png";
  return (
    <span className={s.picture} data-large={large} data-id={id}>
      <Image
        key={path}
        alt={large ? caption(id, slide) : ""}
        src={source}
        fill
        sizes={
          large
            ? "(max-width: 800px) 94vw, 780px"
            : "(max-width: 600px) 90vw, 395px"
        }
      />
    </span>
  );
}

function Links({ project: p }: { project: Project }) {
  return (
    <div className={s.links}>
      {p.lab && (
        <a href={"#" + p.lab}>
          <LuFlaskConical />
          Try demo
        </a>
      )}
      {p.docs && (
        <a href={p.docs}>
          Case study <LuArrowUpRight />
        </a>
      )}
      {p.source && (
        <a target="_blank" rel="noreferrer" href={p.source}>
          <SiGithub aria-hidden="true" /> Code <LuArrowUpRight />
        </a>
      )}
      {p.demo && (
        <a target="_blank" rel="noreferrer" href={p.demo}>
          {p.demo === "/os" ? "Open OS" : "Live site"} <LuArrowUpRight />
        </a>
      )}
    </div>
  );
}

function Notes({ project: p }: { project: Project }) {
  return (
    <>
      <div className={s.detail}>
        <p>{p.detail}</p>
        <ul>
          {p.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
      <div className={s.resources}>
        <div className={s.tech}>
          {p.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <Links project={p} />
      </div>
    </>
  );
}

function Row({ project: p, initial }: { project: Project; initial: boolean }) {
  const [open, setOpen] = useState(initial);
  const Mark = marks[p.id];
  return (
    <article className={s.card} data-open={open}>
      <div className={s.title}>
        <h3>
          <button
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-controls={"info-" + p.id}
          >
            <span className={s.mark}>
              <Mark />
            </span>
            <span className={s.text}>
              <span>{p.name}</span>
              <small>{p.summary}</small>
            </span>
            <span className={s.period}>{p.period}</span>
            {open ? <LuChevronsDownUp /> : <LuChevronsUpDown />}
          </button>
        </h3>
        <a href={"#" + p.id} aria-label={"Open " + p.name} title="Open project">
          <LuArrowUpRight />
        </a>
      </div>
      <div id={"info-" + p.id} className={s.drawer} inert={!open}>
        <div>
          <div className={s.inside}>
            {previews[p.id] && (
              <a
                href={"#" + p.id}
                className={s.thumbnail}
                aria-label={"View " + p.name + " images"}
              >
                <Preview id={p.id} />
                <span>
                  {isStudy(p.id) ? "Design study" : "View gallery"}{" "}
                  <LuArrowUpRight />
                </span>
              </a>
            )}
            <div className={s.notes}>
              <Notes project={p} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectView({
  project: p,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  const length = previews[p.id]?.length ?? 0;
  const change = (direction: number) =>
    setSlide((i) => (i + direction + length) % length);
  // Close before React removes the dialog so the browser restores keyboard focus.
  useLayoutEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={p.name}
      className={s.dialog}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (length && e.key === "ArrowLeft") change(-1);
        if (length && e.key === "ArrowRight") change(1);
      }}
    >
      <div>
        <header>
          <h2>{p.name}</h2>
          <button aria-label="Close project" onClick={onClose}>
            <LuX />
          </button>
        </header>
        {length > 0 && (
          <>
            <Preview id={p.id} slide={slide} large />
            <div className={s.caption}>
              <span>{caption(p.id, slide)}</span>
              {length > 1 && (
                <>
                  <button
                    aria-label="Previous image"
                    onClick={() => change(-1)}
                  >
                    <LuArrowLeft />
                  </button>
                  <span aria-live="polite">
                    {slide + 1} / {length}
                  </span>
                  <button aria-label="Next image" onClick={() => change(1)}>
                    <LuArrowRight />
                  </button>
                </>
              )}
            </div>
          </>
        )}
        <div className={s.description}>
          <h3>{p.summary}</h3>
          <Notes project={p} />
        </div>
      </div>
    </dialog>
  );
}

export function Gallery({
  projects,
  featuredCount,
}: {
  projects: Project[];
  featuredCount: number;
}) {
  const [id, setId] = useState("");
  const [category, setCategory] = useState("Featured");
  const visible =
    category === "Featured"
      ? projects.slice(0, featuredCount)
      : category === "All"
        ? projects
        : projects.filter((p) => p.category === category);
  const openedHere = useRef(false);
  const current = projects.find((p) => p.id === id);
  useEffect(() => {
    const sync = (event?: HashChangeEvent) => {
      openedHere.current = Boolean(event);
      setId(window.location.hash.slice(1));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function close() {
    // Only go back for a link followed on this page. Direct visits should stay here.
    if (openedHere.current) {
      history.back();
      return;
    }
    setId("");
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  }
  return (
    <section id="projects" className={s.projects}>
      <div className={s.heading}>
        <h2>
          Projects<sup>{projects.length}</sup>
        </h2>
        <span>{visible.length} shown</span>
      </div>
      <div className={s.filters} role="group" aria-label="Filter projects">
        {["Featured", "All", ...categories].map((name) => (
          <button
            key={name}
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className={s.screenreader}>
        {visible.length} projects shown
      </div>
      <div key={category}>
        {visible.map((project, i) => (
          <Row key={project.id} initial={i === 0} project={project} />
        ))}
      </div>
      <button
        className={s.more}
        onClick={() => {
          setCategory(category === "All" ? "Featured" : "All");
          document.getElementById("projects")?.scrollIntoView();
        }}
      >
        {category === "All"
          ? "Back to featured projects"
          : "Explore all " + projects.length + " projects"}{" "}
        <LuChevronRight />
      </button>
      {current && (
        <ProjectView key={current.id} project={current} onClose={close} />
      )}
    </section>
  );
}
