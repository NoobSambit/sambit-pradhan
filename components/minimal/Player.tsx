"use client";

import { useRef, useState } from "react";
import {
  FaBackwardStep,
  FaPause,
  FaPlay,
  FaForwardStep,
} from "react-icons/fa6";
import { LuListMusic, LuVolume2, LuVolumeX } from "react-icons/lu";
import tracks from "@/data/soundtracks.json";
import s from "./Player.module.css";

const titles = ["Moonlit Pass", "Paper Lanterns", "Last Ferry"];
const time = (sec: number) =>
  Math.floor(sec / 60) + ":" + String(Math.floor(sec % 60)).padStart(2, "0");
const source = (i: number) => "/ink/sound/" + tracks[i].id + ".mp3";

export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [muted, setMuted] = useState(false);
  const [list, setList] = useState(false);
  const [error, setError] = useState(false);
  const track = tracks[current];
  function load(i: number) {
    const el = audio.current!;
    if (el.getAttribute("src") !== source(i)) el.src = source(i);
    return el;
  }
  function play(i = current) {
    setError(false);
    load(i)
      .play()
      .catch((e) => {
        if (e.name !== "AbortError") setError(true);
      });
  }
  function select(i: number) {
    const idx = (i + tracks.length) % tracks.length;
    setCurrent(idx);
    setElapsed(0);
    setList(false);
    if (current === idx) load(idx).currentTime = 0;
    play(idx);
  }
  return (
    <aside aria-label="Music player" id="music" className={s.player}>
      <audio
        ref={audio}
        preload="none"
        muted={muted}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onEnded={() => select(current + 1)}
      />
      <div className={s.info}>
        <div className={s.disc} data-playing={playing} aria-hidden="true">
          <i />
        </div>
        <div>
          <strong>{titles[current]}</strong>
          <span>
            {error ? "Playback unavailable" : `Ronin FM  /  0${current + 1}`}
          </span>
        </div>
        <button
          aria-label="Playlist"
          aria-expanded={list}
          onClick={() => setList(!list)}
        >
          <LuListMusic />
        </button>
      </div>
      <div className={s.wave}>
        {track.bars.map((height, i) => (
          <i
            key={i}
            style={{ height: height * 3 - 1 }}
            data-lit={i / track.bars.length <= elapsed / track.duration}
          />
        ))}
        <input
          aria-label="Track position"
          type="range"
          min={0}
          max={track.duration}
          step=".1"
          value={elapsed}
          aria-valuetext={time(elapsed)}
          onChange={(e) => {
            const position = e.currentTarget.valueAsNumber;
            load(current).currentTime = position;
            setElapsed(position);
          }}
        />
      </div>
      <div className={s.controls}>
        <time>{time(elapsed)}</time>
        <button aria-label="Previous track" onClick={() => select(current - 1)}>
          <FaBackwardStep />
        </button>
        <button
          className={s.play}
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => (playing ? audio.current?.pause() : play())}
        >
          {playing ? <FaPause /> : <FaPlay />}
        </button>
        <button aria-label="Next track" onClick={() => select(current + 1)}>
          <FaForwardStep />
        </button>
        <time>{time(track.duration)}</time>
        <button
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => setMuted(!muted)}
        >
          {muted ? <LuVolumeX /> : <LuVolume2 />}
        </button>
      </div>
      {list && (
        <div className={s.list}>
          {tracks.map((item, i) => (
            <button
              key={item.id}
              aria-current={current === i ? "true" : undefined}
              onClick={() => select(i)}
            >
              {titles[i]} <span>{time(item.duration)}</span>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}
