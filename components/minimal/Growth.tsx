import {
  LuArrowUpRight,
  LuChevronsUpDown,
  LuGitBranch,
  LuGraduationCap,
  LuMusic2,
  LuTerminal,
  LuStore,
  LuWaypoints,
} from "react-icons/lu";
import { allProjects } from "@/data/minimal";
import work from "./Work.module.css";
import s from "./Growth.module.css";

const chapters = [
  {
    period: "2026 · Now",
    title: "Making decisions I can trace",
    icon: LuWaypoints,
    intro:
      "I’ve been spending more time on the parts of a system that are hardest to see in a demo.",
    story:
      "In Agent Playground, a convincing answer can still come from a memory that belongs to the wrong conversation. In HopLane, a good route can still put two students in the same seat. I keep coming back to the same question. If the result looks wrong, can I reconstruct how it happened?",
    work: ["agent-playground", "hoplane", "pixelproof"],
  },
  {
    period: "Early 2026",
    title: "Supporting 1,100 people on ArmyVerse",
    icon: LuMusic2,
    intro:
      "The first three days after launch were mostly bug reports and quick releases.",
    story:
      "A playlist flow I thought was obvious needed a guided tour. Fans caught problems in sign-in, quest rewards and streaks. I spent the launch going back and forth between their messages and my code. That changed what I test before sharing a new feature.",
    work: ["armyverse"],
  },
  {
    period: "Late 2025",
    title: "A quiz found my first audience",
    icon: LuGitBranch,
    intro:
      "I shared FanGate on X. More than 500 people tried it in roughly a day.",
    story:
      "All you needed was a Last.fm username and a few answers about BTS. People shared their scorecards, and I had an audience for a second experiment. With ARMYBATTLES I had to keep team scores fair across hours of listening and decide when results were final.",
    work: ["fangate", "armybattles"],
  },
  {
    period: "2025",
    title: "Building for both sides of a counter",
    icon: LuStore,
    intro:
      "Kirana Corner was my first finished product built around a question of my own.",
    story:
      "Could the shop down the street handle a grocery order without a warehouse in the middle? I drew the customer’s path from the map to checkout, then had to rethink it from behind the counter. Someone has to update inventory, accept the order and deliver it.",
    work: ["kirana-corner"],
  },
  {
    period: "2022 – 2026",
    title: "VIT Vellore",
    icon: LuGraduationCap,
    intro:
      "B.Tech in Computer Science and Engineering, with a specialization in Bioinformatics.",
    story:
      "In 2023 I started building web apps with MongoDB, Express, React and Node. A year later I was taking apart tutorials and rebuilding them with one constraint changed. Following a request from a button to a database and back was how the pieces started to fit.",
    work: [],
  },
  {
    period: "2018",
    title: "My first lines of C and HTML",
    icon: LuTerminal,
    intro: "A few small programs and my first web pages.",
    story:
      "I could change a line, reload the page and immediately see the result. That little feedback loop is still a big part of why I like building interfaces, even when I spend most of my time on the backend.",
    work: [],
  },
];
export function Growth() {
  return (
    <section id="growth">
      <div className={work.heading}>
        <h2>My growth</h2>
        <span>2018 – now</span>
      </div>
      <div className={s.timeline}>
        {chapters.map(
          ({ period, title, icon: Icon, intro, story, work }, i) => (
            <details
              key={period}
              open={i === 0 || i === 1}
              className={s.chapter}
            >
              <summary>
                <span className={s.icon}>
                  <Icon />
                </span>
                <span className={s.period}>{period}</span>
                <span className={s.copy}>
                  <strong>{title}</strong>
                  {intro}
                </span>
                <LuChevronsUpDown />
              </summary>
              <div className={s.story}>
                <p>{story}</p>
                {work.length > 0 && (
                  <div>
                    {work.map((id) => (
                      <a key={id} href={"#" + id}>
                        {allProjects.find((p) => p.id === id)?.name}
                        <LuArrowUpRight />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </details>
          ),
        )}
      </div>
    </section>
  );
}
