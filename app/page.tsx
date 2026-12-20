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
  LuBox,
  LuBot,
  LuMail,
  LuMonitor,
  LuRoute,
} from "react-icons/lu";
import { SiGithub } from "react-icons/si";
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
  Roles,
  CopyEmail,
  ThemeSwitch,
  Navigation,
  Search,
} from "@/components/minimal/Controls";
import { Projects, Stack } from "@/components/minimal/Work";
import { JsonLd } from "@/components/seo/JsonLd";
import { email, github, linkedIn, allProjects } from "@/data/minimal";
import {
  absoluteUrl,
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  PERSON_NAME,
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
  description: DEFAULT_DESCRIPTION,
};
export const metadata: Metadata = {
  ...buildPageMetadata({
    ...page,
    title: page.name,
    image: {
      url: absoluteUrl("/ink/shrine.webp"),
      width: 1902,
      height: 827,
      alt: "Sambit Pradhan — A wandering samurai at a moonlit shrine",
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
            <Roles />
            <div className={s.signature}>
              <h1 aria-label={PERSON_NAME} data-draw="text">
                Sambit<span> Pradhan</span>
              </h1>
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
          I build <strong>backend systems, apps, and developer tools.</strong>
        </p>
        <p data-draw="text">
          Right now I’m building{" "}
          <a href="#agent-playground">
            <LuBot /> Agent Playground
          </a>{" "}
          to trace what AI agents remember and{" "}
          <a href="#hoplane">
            <LuRoute /> HopLane
          </a>{" "}
          to match school pickups with drivers already going that way.
        </p>
        <div className={s.shortcuts}>
          <a href="/os" aria-label="Open Sambit OS" data-draw="box">
            <LuTerminal /> Sambit OS
          </a>
          <a href="#projects" data-draw="text">
            Projects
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
        <span>Based in India</span>
      </header>
      <div className={s.split}>
        <div>
          <p>
            I’m Sambit. I studied computer science at{" "}
            <strong>VIT Vellore</strong> and spent a lot of my time outside
            class building things for other BTS fans.
          </p>
          <p>
            It started with{" "}
            <a href="#fangate">
              <LuTicket /> FanGate
            </a>
            , a quiz that more than <strong>500 people</strong> played in a day.
            By the time{" "}
            <a href="#armyverse">
              <LuAudioLines /> ArmyVerse
            </a>{" "}
            reached <strong>1,100 users</strong>, I was working out how to keep
            a fan’s listening streak intact when Last.fm sent back an incomplete
            history.
          </p>
          <p>
            I like figuring out those rules. I also spend an unreasonable amount
            of time tuning my Linux desktop. That’s how I ended up building{" "}
            <a href="#hyprnotch">Hyprnotch</a> in Rust and Qt.
          </p>
        </div>
        <aside>
          <h3>On my desk</h3>
          <a href="#agent-playground">
            <LuBot />
            <span>
              <strong>Agent Playground</strong>Tracing an agent’s memory
            </span>
            <LuArrowUpRight />
          </a>
          <a href="#hoplane">
            <LuRoute />
            <span>
              <strong>HopLane</strong>Matching school pickups
            </span>
            <LuArrowUpRight />
          </a>
          <a href="#pixelproof">
            <LuBox />
            <span>
              <strong>PixelProof</strong>Measuring UI differences
            </span>
            <LuArrowUpRight />
          </a>
        </aside>
      </div>
      <div className={s.facts}>
        <span>
          <LuGraduationCap /> B.Tech CSE · 2026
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
            I’m looking for a backend or full-stack role on a product team. If
            you’re hiring, tell me about the hardest problem your team is
            working on.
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
      <Header />
      <main id="main" className={s.column}>
        <Profile />
        <Activity />
        <About />
        <Projects />
        <Growth />
        <Bench />
        <Stack />
        <Notes />
        <Contact />
      </main>
    </div>
  );
}
