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
    period: "Now",
    title: "Moving agent memory to PostgreSQL",
    icon: LuWaypoints,
    intro:
      "How do you switch databases while agents are still learning from new conversations?",
    story:
      "For Agent Playground, I built a way to write to Firestore and PostgreSQL at the same time. I can copy older records, compare the two databases and see which writes failed before switching reads to PostgreSQL.",
    work: ["agent-playground"],
  },
  {
    period: "Early 2026",
    title: "The first week of ArmyVerse",
    icon: LuMusic2,
    intro:
      "I spent the first few days after launch fixing bugs that fans reported on X.",
    story:
      "Fans couldn’t sign in, streaks broke and the leaderboard sometimes got the scores wrong. With 1,100 people on the platform, I learned to start with the exact steps someone took before the bug appeared.",
    work: ["armyverse"],
  },
  {
    period: "Late 2025",
    title: "From a solo quiz to team competitions",
    icon: LuGitBranch,
    intro:
      "People shared their FanGate scorecards. Some came back to compete in teams.",
    story:
      "FanGate could calculate a score in one request. For ARMYBATTLES I wrote scheduled checks that matched plays to a host’s playlist, updated team totals and froze the standings when the competition ended.",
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
