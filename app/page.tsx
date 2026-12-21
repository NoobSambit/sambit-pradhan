import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Geist, Instrument_Serif, Caveat } from "next/font/google";
import { FaLinkedin } from "react-icons/fa6";
import {
  LuArrowUp,
  LuArrowUpRight,
  LuAudioLines,
  LuTicket,
  LuSend,
  LuVolume2,
  LuCodeXml,
  LuGraduationCap,
  LuTerminal,
  LuDumbbell,
  LuSwords,
  LuBot,
  LuMail,
  LuMonitor,
  LuRoute,
} from "react-icons/lu";
import { SiGithub, SiPostgresql, SiPython, SiTypescript } from "react-icons/si";
import { Monogram, Opening, Replay } from "@/components/minimal/Opening";
import { Growth } from "@/components/minimal/Growth";
import { Bench } from "@/components/minimal/Bench";
import { Notes } from "@/components/minimal/Notes";
import { Cover } from "@/components/minimal/Cover";
import { Activity } from "@/components/minimal/Activity";
import { Player } from "@/components/minimal/Player";
import { Seascape } from "@/components/minimal/Seascape";
import {
  Clock,
  CopyEmail,
  ThemeSwitch,
  ThemeProvider,
  Navigation,
  Search,
} from "@/components/minimal/Controls";
import { Projects, Stack } from "@/components/minimal/Work";
import { JsonLd } from "@/components/seo/JsonLd";
import { email, github, linkedIn, allProjects } from "@/data/minimal";
import { getProjectCanonicalPath } from "@/lib/projects";
import {
  absoluteUrl,
  buildPageMetadata,
  DEFAULT_TITLE,
  PERSON_NAME,
  PRIMARY_ROLE,
  webPageEntity,
} from "@/lib/seo";
import s from "@/components/minimal/Portfolio.module.css";

const geist = Geist({ subsets: ["latin"], variable: "--body" });
const ink = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--ink-font",
});
const handwriting = Caveat({
  subsets: ["latin"],
  weight: "500",
  variable: "--pen",
});
const page = {
  path: "/",
  name: DEFAULT_TITLE,
  description:
    "Sambit Pradhan is a backend engineer in Kolkata. Explore Agent Playground, HopLane and ArmyVerse, a platform he built for 1,100 BTS fans.",
};
export const metadata: Metadata = {
  ...buildPageMetadata({
    ...page,
    title: page.name,
    image: {
      url: absoluteUrl("/ink/water7.webp"),
      width: 960,
      height: 408,
      alt: "Sambit Pradhan — Luffy and Zoro overlooking Water Seven at sunset",
    },
  }),
  icons: { icon: "/ink/sp.svg" },
};
export const viewport: Viewport = { themeColor: "#0a0a0a" };

function Header() {
  return (
    <header className={s.header}>
      <a
        className={s.logo}
        href="#top"
        aria-label="Sambit Pradhan, back to top"
      >
        <Monogram />
      </a>
      <Navigation />
      <div className={s.actions}>
        <Search
          projects={allProjects.map(({ id, name, stack }) => ({
            id,
            name,
            stack,
          }))}
        />
        <a
          className={s.git}
          href={github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
        >
          <SiGithub aria-hidden="true" />
        </a>
        <button
          popoverTarget="music-popup"
          aria-label="Music player"
          title="Ronin FM"
          className={s.sound}
        >
          <LuVolume2 />
        </button>
        <ThemeSwitch />
        <a
          href={"mailto:" + email}
          className={s.mail}
          aria-label="Get in touch"
        >
          <LuSend /> <span>Get in touch</span>
        </a>
      </div>
      <div id="music-popup" popover="auto" className={s.playerPopup}>
        <Player />
      </div>
    </header>
  );
}

function Hint({
  side,
  children,
}: {
  side: "left" | "right";
  children: string;
}) {
  return (
    <span className={s.hint} data-side={side} aria-hidden="true">
      {children}
      <svg
        width="38"
        height="28"
        viewBox="0 0 38 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 3Q7 23 34 21M26 14L35 21L25 26" />
      </svg>
    </span>
  );
}

function Profile() {
  return (
    <section aria-label="Profile" data-profile="">
      <Hint side="left">hire me</Hint>
      <Hint side="right">follow me</Hint>
      <div className={s.hero} data-draw="panel">
        <Cover />
        <a href="#contact" className={s.status} data-draw="box">
          <i /> Available for hire
        </a>
        <div className={s.identity}>
          <Image
            className={s.avatar}
            width={96}
            height={96}
            alt=""
            src="/ink/straw-hat.webp"
            data-draw="circle"
            unoptimized
          />
          <div className={s.name}>
            <span data-draw="text">{PRIMARY_ROLE}</span>
            <div className={s.signature}>
              <h1 data-draw="text">{PERSON_NAME}</h1>
              <span>aka</span>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                data-draw="text"
              >
                NoobSambit
              </a>
              <i lang="ja" aria-hidden="true" data-draw="box">
                侍
              </i>
            </div>
            <div className={s.local} data-draw="text">
              Kolkata, IN &nbsp;·&nbsp; <Clock />
            </div>
          </div>
          <div className={s.socials} data-draw="icons">
            <a
              href={linkedIn}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <SiGithub aria-hidden="true" />
            </a>
            <a href={"mailto:" + email} aria-label="Email" title={email}>
              <LuMail />
            </a>
            <CopyEmail address={email} />
          </div>
        </div>
      </div>
      <div className={s.lead}>
        <p data-draw="text">
          I start with <strong>what people expect</strong> and work backwards to
          the API.
          <span className={s.context}>
            {" "}
            On{" "}
            <a href="#armyverse">
              <LuAudioLines /> ArmyVerse
            </a>
            , that meant protecting a fan’s listening streak when Last.fm
            returned an incomplete history.
          </span>
        </p>
        <p data-draw="text">
          Now I’m building{" "}
          <a href="#agent-playground">
            <LuBot /> Agent Playground
          </a>{" "}
          to see what AI agents remember and{" "}
          <a href="#hoplane">
            <LuRoute /> HopLane
          </a>{" "}
          to help school vans fill empty seats
          <span className={s.context}>
            {" "}
            as students get off along the route
          </span>
          .
        </p>
        <div className={s.shortcuts}>
          <a href="/os" aria-label="Open Sambit OS" data-draw="box">
            <LuTerminal /> Sambit OS
          </a>
          <a href="#about" data-draw="text">
            About me
          </a>
          <a
            className={s.tools}
            href="#stack"
            data-draw="icons"
            aria-label="Tech stack: TypeScript, Python and PostgreSQL"
          >
            <SiTypescript /> <span>TypeScript</span>
            <SiPython /> <span>Python</span>
            <SiPostgresql /> <span>PostgreSQL</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={s.bio}>
      <header>
        <h2>About me</h2>
        <span>VIT Vellore · 2026</span>
      </header>
      <div className={s.split}>
        <div>
          <p>
            In college, I made a BTS quiz for other fans on X. All you needed to
            play{" "}
            <a href="#fangate">
              <LuTicket /> FanGate
            </a>{" "}
            was a Last.fm username. More than <strong>500 people</strong> tried
            it in a day.
          </p>
          <p>
            Then I built{" "}
            <a href="#armybattles">
              <LuSwords /> ARMYBATTLES
            </a>{" "}
            so teams could compete over a playlist. What if someone played the
            winning song before the deadline but Last.fm reported it late? I
            love working out how the backend should handle cases like that.
          </p>
          <p>
            I also spend an unreasonable amount of time tweaking my Linux
            desktop. At some point that turned into{" "}
            <a href="#hyprnotch">Hyprnotch</a>, a desktop notch I’m building in
            Rust and Qt.
          </p>
        </div>
        <aside>
          <h3>Case studies</h3>
          <a href={getProjectCanonicalPath("agent-playground")}>
            <LuBot />
            <span>
              <strong>Agent Playground</strong>How agents recall a chat
            </span>
            <LuArrowUpRight />
          </a>
          <a href={getProjectCanonicalPath("armyverse")}>
            <LuAudioLines />
            <span>
              <strong>ArmyVerse</strong>Verifying listening streaks
            </span>
            <LuArrowUpRight />
          </a>
          <a href={getProjectCanonicalPath("gym-tracker")}>
            <LuDumbbell />
            <span>
              <strong>Gym Tracker</strong>Recovering a workout offline
            </span>
            <LuArrowUpRight />
          </a>
        </aside>
      </div>
      <div className={s.facts}>
        <span>
          <LuGraduationCap /> B.Tech CSE · Bioinformatics
        </span>
        <span>
          <LuTerminal /> Arch Linux · Neovim
        </span>
        <span>
          <LuCodeXml /> First code in 2018
        </span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <>
      <section id="contact" className={s.contact}>
        <header>
          <h2>Get in touch</h2>
          <span>
            <i />
            Open to work
          </span>
        </header>
        <div className={s.invite}>
          <p>
            I’m looking for my first backend or full-stack role. If you’re
            hiring, I’d love to hear what your team is building and where I
            could help.
          </p>
          <div>
            <a href={"mailto:" + email}>
              {email} <LuArrowUpRight />
            </a>
            <CopyEmail address={email} />
          </div>
        </div>
        <Seascape />
        <div className={s.closing}>
          <a href={github} target="_blank" rel="noreferrer">
            <SiGithub aria-hidden="true" /> GitHub
          </a>
          <a href={linkedIn} target="_blank" rel="noreferrer">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href="/os">
            <LuMonitor /> Sambit OS
          </a>
          <Replay />
        </div>
      </section>
      <footer className={s.footer}>
        <span>
          © {new Date().getFullYear()} {PERSON_NAME}
        </span>
        <a href="#top">
          Back to top <LuArrowUp />
        </a>
      </footer>
    </>
  );
}

export default function Home() {
  return (
    <div
      id="top"
      className={[
        s.page,
        geist.className,
        geist.variable,
        ink.variable,
        handwriting.variable,
      ].join(" ")}
    >
      <JsonLd
        data={{ "@context": "https://schema.org", ...webPageEntity(page) }}
      />
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <Opening />
      <ThemeProvider>
        <Header />
        <main id="main" className={s.column}>
          <Profile />
          <Activity />
          <Projects />
          <About />
          <Growth />
          <Bench />
          <Stack />
          <Notes />
          <Contact />
        </main>
      </ThemeProvider>
    </div>
  );
}
