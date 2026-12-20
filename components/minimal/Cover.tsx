"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./Portfolio.module.css";

// Sample the source once. Pointer movement only updates the mask on the cached print.
function printAscii(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const columns = 192,
    rows = 52;
  const sample = document.createElement("canvas");
  sample.width = columns;
  sample.height = rows;
  const context = sample.getContext("2d");
  const out = canvas.getContext("2d");
  if (!context || !out) return;
  context.drawImage(image, 0, 0, columns, rows);
  const pixels = context.getImageData(0, 0, columns, rows).data;
  const glyphs = "  .:;-~+=ox%8#@";
  out.fillStyle = "#060606";
  out.fillRect(0, 0, canvas.width, canvas.height);
  out.font = "bold 17px monospace";
  out.fillStyle = "#fff";
  for (let row = 0; row < rows; row++) {
    let line = "";
    for (let col = 0; col < columns; col++) {
      const luma = pixels[4 * (row * columns + col)];
      line += glyphs[Math.floor((luma * glyphs.length) / 256)];
    }
    out.fillText(line, 0, row * 16 + 14, canvas.width);
  }
}

export function Cover() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ascii, setAscii] = useState(false);
  return (
    <button
      className={s.cover}
      aria-label="ASCII landscape"
      title={ascii ? "Show artwork" : "Show ASCII landscape"}
      aria-pressed={ascii}
      onClick={() => setAscii(!ascii)}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const el = event.currentTarget,
          box = el.getBoundingClientRect();
        el.style.setProperty("--x", `${event.clientX - box.left}px`);
        el.style.setProperty("--y", `${event.clientY - box.top}px`);
      }}
    >
      <Image
        src="/ink/shrine.webp"
        width={1902}
        height={827}
        unoptimized
        preload
        alt="Samurai overlooking a waterfall and a distant torii gate in moonlight"
        onLoad={(event) => {
          if (canvas.current) printAscii(event.currentTarget, canvas.current);
        }}
      />
      <canvas ref={canvas} width="1920" height="832" aria-hidden="true" />
      <span className={s.wind} aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 43) % 100) + "%",
              top: ((i * 29) % 94) + "%",
              animationDelay: -((i * 3.7) % 9) + "s",
              animationDuration: 6 + (i % 6) + "s",
            }}
          />
        ))}
      </span>
    </button>
  );
}
