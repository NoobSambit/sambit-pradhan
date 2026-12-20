"use client";

import { useEffect, useRef } from "react";
import { LuRotateCcw } from "react-icons/lu";
import s from "./Opening.module.css";

export function Monogram() {
  return <span aria-hidden="true">sp.</span>;
}

type Shape = { x: number; y: number; w: number; h: number; kind: string };
const clamp = (value: number) => Math.max(0, Math.min(value, 1));

// Use the browser's line breaks so the drawing follows the same layout on mobile.
function measure(profile: HTMLElement) {
  const frame = profile.getBoundingClientRect();
  const shapes: Shape[] = [];
  function add(box: DOMRect, kind: string) {
    shapes.push({
      kind,
      x: Math.round(box.left - frame.left) - 1,
      y: Math.round(box.top - frame.top) - 1,
      w: Math.round(box.width),
      h: Math.round(box.height),
    });
  }
  profile.querySelectorAll<HTMLElement>("[data-draw]").forEach((el) => {
    const kind = el.dataset.draw!;
    if (kind === "icons") {
      for (const icon of el.children) add(icon.getBoundingClientRect(), "icon");
    } else if (kind === "text") {
      const range = document.createRange();
      range.selectNodeContents(el);
      for (const rect of range.getClientRects())
        if (rect.width > 6) add(rect, kind);
    } else add(el.getBoundingClientRect(), kind);
  });
  return shapes;
}

function draft(profile: HTMLElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = profile.clientWidth,
    height = profile.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = (width + 12) * scale;
  canvas.height = (height + 34) * scale;
  ctx.scale(scale, scale);
  ctx.translate(6.5, 27.5);
  const shapes = measure(profile);
  const style = getComputedStyle(profile);
  const paper = style.getPropertyValue("--bg");
  const ink = style.getPropertyValue("--text");
  ctx.font = "9px monospace";
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1;
  const handles = (
    x: number,
    y: number,
    w: number,
    h: number,
    size: number,
  ) => {
    for (const left of [x, x + w])
      for (const top of [y, y + h]) {
        ctx.fillStyle = paper;
        ctx.fillRect(left - size, top - size, 2 * size, 2 * size);
        ctx.strokeRect(left - size, top - size, 2 * size, 2 * size);
      }
    ctx.fillStyle = ink;
  };

  return (t: number) => {
    const progress = clamp((t - 630) / 1040);
    const wipe = clamp((t - 1830) / 700);
    const edge = height * (1 - Math.pow(1 - wipe, 1.7));
    ctx.clearRect(-7, -28, width + 15, height + 36);
    ctx.globalAlpha = 1;
    ctx.fillStyle = paper;
    ctx.fillRect(0, Math.floor(edge), width, height - edge);
    ctx.fillStyle = ink;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-5, edge - 1, width + 10, height - edge + 6);
    ctx.clip();
    for (let y = 15; y < height; y += 15)
      for (let x = 15; x < width; x += 15) {
        const spark = Math.sin(x * 171.45 + y * 49.83 + x * y * 0.03 + t / 186);
        const bright = spark > 0.987;
        ctx.globalAlpha =
          clamp(progress * 3 - y / height) * (0.15 + (bright ? 0.58 : 0));
        ctx.fillRect(x - 0.5, y - 0.5, bright ? 2.5 : 1.3, bright ? 2.5 : 1.3);
      }
    // Each stroke grows from its origin as the drafting line travels down.
    for (const { x, y, w, h, kind } of shapes) {
      const amount = clamp((progress - (y / height) * 0.78) * 5);
      if (!amount) continue;
      ctx.globalAlpha = 0.66 * amount;
      ctx.setLineDash([1.5, 3.5]);
      ctx.beginPath();
      if (kind === "text" || kind === "panel") {
        const lineY = y + Math.round(h * (kind === "panel" ? 1 : 0.66));
        ctx.moveTo(x, lineY);
        ctx.lineTo(x + w * amount, lineY);
        ctx.stroke();
        ctx.fillRect(x + w * amount - 2, lineY - 2, 4, 4);
        continue;
      }
      ctx.strokeRect(x, y, w * amount, h);
      if (kind === "circle") {
        ctx.beginPath();
        ctx.arc(x + w / 2, y + h / 2, w / 2, 0, 2 * Math.PI * amount);
        ctx.stroke();
      } else if (kind === "icon") {
        ctx.strokeRect(x + w / 2 - 7, y + h / 2 - 7, 14, 14);
      } else {
        ctx.beginPath();
        ctx.moveTo(x + 10, y + h / 2);
        ctx.lineTo(x + (w - 10) * amount, y + h / 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      handles(x, y, w * amount, h, 1.5);
      ctx.fillText(w + " × " + h, x, y - 6);
    }
    ctx.restore();
    ctx.globalAlpha = (1 - wipe) * 0.62;
    ctx.setLineDash([2, 3]);
    ctx.strokeRect(0, 0, width, height);
    ctx.setLineDash([]);
    handles(0, 0, width, height, 2.5);
    ctx.fillText(
      width + " × " + height + "  t+" + (t / 1000).toFixed(2) + "s",
      0,
      -10,
    );
  };
}

export function Opening() {
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const seal = veil.current!;
    const home = document.getElementById("top")!;
    const profile = home.querySelector<HTMLElement>("[data-profile]")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    canvas.className = s.draft;
    canvas.setAttribute("aria-hidden", "true");
    let frame = 0;
    let cancel: AbortController;
    const stop = () => {
      cancel?.abort();
      cancelAnimationFrame(frame);
      canvas.remove();
      delete home.dataset.intro;
      seal.hidden = true;
    };
    const play = () => {
      if (reduce.matches) {
        stop();
        return;
      }
      cancel = new AbortController();
      const { signal } = cancel;
      for (const event of [
        "pointerdown",
        "keydown",
        "wheel",
        "touchstart",
        "resize",
        "hashchange",
      ]) {
        window.addEventListener(event, stop, { signal, passive: true });
      }
      reduce.addEventListener("change", stop, { signal });
      const started = performance.now();
      seal.hidden = false;
      home.dataset.intro = "true";
      profile.append(canvas);
      let draw: ReturnType<typeof draft>;
      const tick = (now: number) => {
        const time = now - started;
        if (time >= 2550 || scrollY > 1) {
          stop();
          return;
        }
        if (time > 400) {
          draw ??= draft(profile, canvas);
          draw?.(time);
        }
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (
      !location.hash &&
      !scrollY &&
      !document.referrer.startsWith(location.origin + "/")
    )
      play();
    else stop();
    document.addEventListener("replay-intro", play);
    return () => {
      document.removeEventListener("replay-intro", play);
      stop();
    };
  }, []);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#main > section:nth-child(n + 3)",
      ),
    );
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.boundingClientRect.top > 80)
            entry.target.setAttribute("data-arrived", "");
          watch.unobserve(entry.target);
        }),
      { threshold: 0.01 },
    );
    sections.forEach((section) => watch.observe(section));
    return () => watch.disconnect();
  }, []);
  return (
    <div className={s.seal} aria-hidden="true" ref={veil}>
      <Monogram />
    </div>
  );
}
export function Replay() {
  return (
    <button
      className={s.replay}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.dispatchEvent(new Event("replay-intro"));
      }}
    >
      <LuRotateCcw />
      Replay intro
    </button>
  );
}
