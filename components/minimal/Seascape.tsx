"use client";

import { useEffect, useRef } from "react";
import s from "./Seascape.module.css";

// Each character is one pixel, from ink to paper. The ship and its reflection
// move together on a separate canvas so steering doesn't repaint the coastline.
const ship = [
  "                 *",
  "       .+##++*####",
  "         .--++## *",
  "                 #",
  "                -#-",
  "             ..+###*          *",
  "           --    #  -       +##",
  "         -  +#########+    . *",
  "        .  +#*########*.  -  *-",
  "       .   #*##########+ .   * .",
  "      *    *############   ++###*+",
  "    +#*+   *############  .#######.",
  "   +###*   -###########*  *########",
  "    . * .   *+++####++*   *#######* .",
  "   -  * .   .    #    .   +*+++#*+.  .",
  "  -   *  .###############*   *   .    .",
  "  . +###-  *#############-########-   #.",
  "   +#####  +############# *########   #-.",
  "  .######  *############# *########  +## *",
  "  .######  *############# *########  ###  .",
  "   *##*#+  *############# +#######* *###*  -",
  " -  . *  . +#*+----++*##* .#*+++*#-+#####. -",
  " .   .* .-  .    #     #   . *  . *##*#*#   *",
  "     -*. . . +   # .+   .    * +   .  .  . *###*",
  " +#####*#***--+--#++-------+++--+**######***",
  "  #      .--+++**###############*+++--- -**",
  "  *  # #    .     ..  .    .   .   .   +#",
  "  -#+++---  .#  #  #  #  #  #  #  #  .+#",
  "    *########*********++++*********####+",
  "     -#     .  .  --.. .  .    . . .#+",
  "       +###########################*",
];
function vessel(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const palette: Record<string, string> = {
    ".": "#565656",
    "-": "#888",
    "+": "#aaa",
    "*": "#ccc",
    "#": "#fff",
  };
  ship.forEach((line, y) => {
    for (let x = 0; x < line.length; x++) {
      if (line[x] === " ") continue;
      ctx.fillStyle = palette[line[x]];
      ctx.fillRect(x, y, 1, 1);
      if (y % 2 === 0) {
        ctx.globalAlpha = 0.15;
        ctx.fillRect(
          x + Math.round(Math.sin(y) * 3),
          ship.length + 1 + Math.floor((ship.length - y) * 0.45),
          1,
          1,
        );
        ctx.globalAlpha = 1;
      }
    }
  });
}

// Paint a fixed, seeded screen print in the available space at two CSS pixels per dot.
function coast(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = (canvas.width = Math.round(canvas.clientWidth / 2));
  let seed = 404;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const dot = (x: number, y: number, light: number, length = 1) => {
    const gray = Math.round(Math.min(255, light));
    ctx.fillStyle = `rgb(${gray} ${gray} ${gray})`;
    ctx.fillRect(Math.round(x), Math.round(y), length, 1);
  };
  const moon = w * 0.7;
  const horizon = 58;
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < horizon; y++) {
      const distance = Math.hypot(x - moon, y - 35);
      const glow = Math.max(0, 1 - distance / 52);
      const mist = Math.pow(y / horizon, 4) * 94 + glow * 58;
      if (distance < 15) dot(x, y, 250);
      else if (random() < mist / 110) dot(x, y, Math.min(180, 60 + mist * 0.6));
    }
  }
  for (let i = 0; i < w / 3; i++)
    dot(random() * w, random() * 39, 80 + random() * 140);
  for (let i = 0; i < 40; i++)
    dot(
      moon + random() * 80 - 45,
      39 + random() * 15,
      62 + random() * 68,
      2 + Math.floor(random() * 18),
    );
  for (let layer = 0; layer < 3; layer++) {
    let noise = 0;
    for (let x = 0; x < w; x++) {
      noise = noise * 0.85 + (random() - 0.5) * 2.4;
      const side = Math.abs((2 * x) / w - 1);
      const ridge =
        side ** 3 * 24 +
        3 * Math.sin(x * 0.14 + layer) +
        2 * Math.cos(x * 0.28) +
        noise;
      const top = Math.round(horizon - 12 + layer * 9 - ridge);
      for (let y = top; y <= horizon; y++)
        dot(
          x,
          y,
          layer === 2
            ? 0
            : Math.floor(random() * 4) === 0
              ? 8
              : 46 - 20 * layer,
        );
    }
  }
  for (let y = horizon + 1; y < canvas.height; y++) {
    const depth = y - horizon;
    for (let i = 0; i < w / 6; i++) {
      const x = random() * w;
      const reflection = Math.max(
        0,
        1 - Math.abs(x - moon) / (12 + depth * 0.9),
      );
      dot(
        x,
        y,
        (42 * random() + 215 * reflection) * (1 - depth / 36),
        1 + Math.floor(random() * depth * 0.25),
      );
    }
  }
}

export function Seascape() {
  const sky = useRef<HTMLCanvasElement>(null);
  const boat = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    vessel(boat.current!);
    const canvas = sky.current!;
    const observer = new ResizeObserver(() => coast(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return (
    <figure className={s.scene}>
      <canvas ref={sky} height={84} aria-hidden="true" />
      <canvas
        ref={boat}
        width={50}
        height={46}
        aria-hidden="true"
        className={s.ship}
      />
      <figcaption>← steer the ship →</figcaption>
      <input
        type="range"
        aria-label="Steer the ship"
        min="0"
        max="100"
        defaultValue="32"
        onInput={(e) =>
          boat.current?.style.setProperty("--position", e.currentTarget.value)
        }
      />
    </figure>
  );
}
