"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "./Controls";
import s from "./Portfolio.module.css";

export function Cover() {
  const { light } = useTheme();
  const scene = light ? "wano" : "water7";
  const video = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotion(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    let visible = false;
    function sync() {
      if (!clip) return;
      if (visible && !document.hidden) {
        // Autoplay may be blocked by power saving settings. Keep the poster.
        clip.play().catch(() => {});
      } else clip.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(clip);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clip.pause();
    };
  }, [light, motion]);

  return (
    <div className={s.cover}>
      <Image
        key={scene}
        src={`/ink/${scene}.webp`}
        width={960}
        height={408}
        unoptimized
        loading="eager"
        alt={
          light
            ? "Luffy and Zoro under cherry blossoms in Wano"
            : "Luffy and Zoro overlooking Water Seven at sunset"
        }
      />
      {motion && light !== null && (
        <video
          key={scene + "-clip"}
          ref={video}
          src={`/ink/${scene}.mp4`}
          preload="none"
          muted
          loop
          playsInline
          aria-hidden="true"
          style={{ opacity: 0 }}
          onPlaying={(event) => {
            event.currentTarget.style.opacity = "1";
          }}
          onError={(event) => {
            event.currentTarget.style.opacity = "0";
          }}
        />
      )}
    </div>
  );
}
