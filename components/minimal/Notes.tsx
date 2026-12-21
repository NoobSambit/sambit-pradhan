"use client";
import { useState } from "react";
import { LuArrowRight, LuArrowLeft } from "react-icons/lu";
import s from "./Portfolio.module.css";

const notes = [
  [
    "ArmyVerse",
    "I thought the playlist builder was obvious. Then people tried it, and I spent launch week writing a guided tour.",
  ],
  [
    "Kirana Corner",
    "Drawing the checkout flow was easy. Turning the page around and thinking like the shopkeeper took longer.",
  ],
  [
    "Blender Reference Fidelity",
    "The window looked perfect from the front. It took one look from above to see that I’d built a flat wall.",
  ],
  [
    "Agent Playground",
    "When an agent remembers something I never said, I want to be able to follow that sentence all the way back to where it started.",
  ],
];
export function Notes() {
  const [index, setIndex] = useState(0);
  function move(by: number) {
    setIndex((index + by + notes.length) % notes.length);
  }
  return (
    <section id="notes" className={s.journal} aria-label="Notes from building">
      <header>
        <h2>Notes from building</h2>
        <span>
          0{index + 1} / 0{notes.length}
        </span>
      </header>
      <div key={index} aria-live="polite">
        <p>{notes[index][1]}</p>
        <span>{notes[index][0]}</span>
      </div>
      <footer>
        <button aria-label="Previous note" onClick={() => move(-1)}>
          <LuArrowLeft />
        </button>
        <button aria-label="Next note" onClick={() => move(1)}>
          <LuArrowRight />
        </button>
      </footer>
    </section>
  );
}
