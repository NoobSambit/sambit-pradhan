"use client";

import { type CSSProperties, memo, useEffect, useState } from "react";
import { SiGithub } from "react-icons/si";
import snapshot from "@/data/github-calendar.json";
import s from "./Activity.module.css";

type Day = { date: string; count: number };
const dayMs = 86400000;
const dates = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
});
const saved = snapshot.counts.map((count, i) => ({
  count,
  date: new Date(Date.parse(snapshot.start) + i * dayMs)
    .toISOString()
    .slice(0, 10),
}));
const label = ({ date, count }: Day) =>
  `${dates.format(new Date(date))} · ${count} contribution${count === 1 ? "" : "s"}`;
const intensity = (value: number) =>
  value === 0 ? 0 : value <= 2 ? 1 : value <= 5 ? 2 : value <= 10 ? 3 : 4;

const Highlights = memo(function Highlights({ days }: { days: Day[] }) {
  let streak = 0,
    longest = 0,
    active = 0,
    peak = days[0];
  for (const day of days) {
    if (day.count > 0) active++;
    streak = day.count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    if (day.count > peak.count) peak = day;
  }
  return (
    <dl className={s.highlights}>
      <div>
        <dt>Active days</dt>
        <dd>
          {active} <span>/ {days.length}</span>
        </dd>
      </div>
      <div>
        <dt>Longest streak</dt>
        <dd>
          {longest} <span>days</span>
        </dd>
      </div>
      <div>
        <dt>Peak day</dt>
        <dd>
          {peak.count}{" "}
          <span>{dates.format(new Date(peak.date)).split(",")[0]}</span>
        </dd>
      </div>
    </dl>
  );
});

export function Activity() {
  const [days, setDays] = useState<Day[]>(saved);
  const [counts, setCounts] = useState(false);
  const [inspected, setInspected] = useState<number | null>(null);
  const [focus, setFocus] = useState(days.length - 1);
  useEffect(() => {
    const request = new AbortController();
    fetch("/api/portfolio-data", { signal: request.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const recent: Day[] | undefined = data?.github?.contributionDays;
        if (
          recent?.length === saved.length &&
          recent.every(
            (d, i) =>
              Number.isInteger(d.count) &&
              d.count >= 0 &&
              Date.parse(d.date) === Date.parse(recent[0].date) + dayMs * i,
          )
        ) {
          setDays(recent);
        }
      })
      .catch(() => {
        /* Keep the dated, last successful calendar when offline. */
      });
    return () => request.abort();
  }, []);
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const last = days[days.length - 1];
  const stale = days === saved && last.date;
  const active = inspected !== null ? days[inspected] : null;
  return (
    <section id="activity" className={s.activity}>
      <div className={s.heading}>
        <h2>GitHub contributions</h2>
        <a
          href="https://github.com/NoobSambit"
          target="_blank"
          rel="noreferrer"
        >
          <SiGithub aria-hidden="true" /> @NoobSambit
        </a>
      </div>
      <div className={s.inner}>
        <div className={s.bar}>
          <span>
            Total: <strong>{total.toLocaleString("en-US")}</strong> // Last 12
            months
          </span>
          <div>
            <button onClick={() => setCounts(false)} aria-pressed={!counts}>
              Hatch
            </button>
            <button onClick={() => setCounts(true)} aria-pressed={counts}>
              Counts
            </button>
          </div>
        </div>
        <div className={s.scroller}>
          <div className={s.chart}>
            <div
              className={s.months}
              style={{ gridTemplateColumns: `repeat(${weeks},1fr)` }}
            >
              {days.map((day, i) => {
                const col = 1 + Math.floor((i + offset) / 7);
                return day.date.endsWith("-01") && col < weeks - 1 ? (
                  <span key={day.date} style={{ gridColumn: col }}>
                    {dates.format(new Date(day.date)).slice(0, 3)}
                  </span>
                ) : null;
              })}
            </div>
            <div className={s.labels}>
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>
            <div
              className={s.days}
              data-counts={counts}
              role="group"
              aria-label="Daily contributions. Use arrow keys to browse."
              onPointerLeave={() => setInspected(null)}
              onBlur={() => setInspected(null)}
            >
              {days.map((day, i) => (
                <button
                  type="button"
                  key={day.date}
                  style={
                    {
                      gridRow: i === 0 ? offset + 1 : undefined,
                      "--delay":
                        Math.floor((i + offset) / 7) * 15 +
                        ((i + offset) % 7) * 19 +
                        "ms",
                    } as CSSProperties
                  }
                  data-level={intensity(day.count)}
                  aria-label={label(day)}
                  tabIndex={i === focus ? 0 : -1}
                  onFocus={() => {
                    setFocus(i);
                    setInspected(i);
                  }}
                  onPointerEnter={() => setInspected(i)}
                  onClick={() => setInspected(i)}
                  onKeyDown={(e) => {
                    const delta: Record<string, number> = {
                      ArrowLeft: -7,
                      ArrowRight: 7,
                      ArrowUp: -1,
                      ArrowDown: 1,
                      Home: -i,
                      End: days.length - i - 1,
                    };
                    if (!(e.key in delta)) return;
                    e.preventDefault();
                    const index = Math.max(
                      0,
                      Math.min(i + delta[e.key], days.length - 1),
                    );
                    (
                      e.currentTarget.parentElement?.children[
                        index
                      ] as HTMLButtonElement
                    )?.focus();
                  }}
                >
                  {counts && day.count > 0 ? day.count : null}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={s.key}>
          <span data-active={!!active}>
            {active
              ? label(active)
              : stale
                ? "Through " + dates.format(new Date(stale))
                : dates.format(new Date(days[0].date)) +
                  " – " +
                  dates.format(new Date(last.date))}
          </span>
          <span data-counts={counts}>
            Less{" "}
            {[0, 1, 2, 3, 4].map((level) => (
              <i key={level} data-level={level} />
            ))}{" "}
            More
          </span>
        </div>
      </div>
      <Highlights days={days} />
    </section>
  );
}
