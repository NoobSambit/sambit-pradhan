"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import {
  LuArrowUpRight,
  LuChevronsLeftRight,
  LuRotateCcw,
} from "react-icons/lu";
import w from "./Work.module.css";
import s from "./Bench.module.css";

const stops = ["Park", "Lake", "School", "Market", "College"];
const runs = [
  [0, 2],
  [1, 4],
  [2, 4],
];
function Route() {
  const [run, setRun] = useState(2);
  const [reserved, setReserved] = useState(false);
  const [from, to] = runs[run];
  const overlap = from < 2;
  return (
    <article id="seats" className={s.experiment}>
      <a href="#hoplane">
        HopLane <LuArrowUpRight />
      </a>
      <h3>Can two students share one seat?</h3>
      <p>
        On this sample route, one student rides from Park to School. Pick the
        second trip and see where the two bookings would overlap.
      </p>
      <div className={s.route}>
        <div className={s.line}>
          {stops.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div className={s.tracks}>
          <div className={s.first}>Booked</div>
          <div
            className={s.second}
            data-solid={reserved}
            style={{ gridColumn: from + 1 + " / " + (to + 1) }}
          >
            {reserved ? "Booked" : "Request"}
          </div>
          {overlap && (
            <div className={s.conflict} style={{ gridColumnStart: from + 1 }} />
          )}
        </div>
        <div
          className={s.choose}
          role="group"
          aria-label="Choose a second trip"
        >
          {runs.map(([a, b], i) => (
            <button
              key={a}
              aria-pressed={run === i}
              onClick={() => {
                setRun(i);
                setReserved(false);
              }}
            >
              {stops[a]} → {stops[b]}
            </button>
          ))}
        </div>
      </div>
      <div className={s.result}>
        <span role="status">
          {reserved
            ? "Both trips fit. The seat changes hands at School."
            : overlap
              ? "Seat taken from " +
                stops[from] +
                " to School. Try a later pickup."
              : "Seat available. The first rider gets off at School."}
        </span>
        <button disabled={overlap} onClick={() => setReserved(!reserved)}>
          {reserved ? (
            <>
              <LuRotateCcw /> Reset
            </>
          ) : (
            "Book sample trip"
          )}
        </button>
      </div>
    </article>
  );
}
function Compare() {
  const [position, setPosition] = useState(50);
  return (
    <article id="comparison" className={s.experiment}>
      <a href="#pixelproof">
        PixelProof <LuArrowUpRight />
      </a>
      <h3>How close did the code get?</h3>
      <p>
        Drag the divider across the original mockup and the working page. Look
        at the chart, the spacing between cards and the type in the sidebar.
      </p>
      <div
        className={s.compare}
        style={{ "--split": position + "%" } as CSSProperties}
      >
        <Image
          src="/ink/projects/pixelproof.webp"
          alt="The dashboard built with PixelProof"
          fill
          unoptimized
        />
        <Image
          src="/ink/projects/reference.webp"
          alt="Original dashboard design"
          fill
          unoptimized
        />
        <i>
          <LuChevronsLeftRight />
        </i>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label="Compare PixelProof with the mockup"
          aria-valuetext={position + " percent reference"}
          onChange={(e) => setPosition(e.currentTarget.valueAsNumber)}
        />
      </div>
      <div className={s.legend}>
        <span>← Reference</span>
        <span>PixelProof →</span>
      </div>
      <p>
        In this test, mean RGB error fell from 6.80 in the unaided build to 6.04
        with PixelProof. Both builds passed the four interaction checks. The
        images here use grayscale. The benchmark measured the original colors.
      </p>
    </article>
  );
}
export function Bench() {
  return (
    <section id="lab">
      <div className={w.heading}>
        <h2>Under the hood</h2>
        <span>2 live demos</span>
      </div>
      <Route />
      <Compare />
    </section>
  );
}
