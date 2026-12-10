"use client";

import { useEffect, useRef, useState } from "react";

const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A silent looping clip of the studio's own work (public/media, built by scripts/build-media.sh).
 * It plays only while on screen and never under reduced motion. Its pause button is FilmPause,
 * placed wherever the frame's layout wants it and tied to the video by id.
 */
export function Film({
  id,
  src,
  poster,
  className,
  width,
  height,
  priority = false,
}: {
  id: string;
  src: string;
  poster: string;
  className?: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (still()) {
      v.dataset.held = "1";
      v.dispatchEvent(new Event("pause"));
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (v.dataset.held) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      id={id}
      className={className}
      src={src}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload={priority ? "auto" : "none"}
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}

/** The pause button every loop longer than five seconds needs, for the Film with this id. */
export function FilmPause({ target, className = "" }: { target: string; className?: string }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const v = document.getElementById(target) as HTMLVideoElement | null;
    if (!v) return;
    const sync = () => setPaused(!!v.dataset.held);
    v.addEventListener("play", sync);
    v.addEventListener("pause", sync);
    if (still()) setPaused(true);
    return () => {
      v.removeEventListener("play", sync);
      v.removeEventListener("pause", sync);
    };
  }, [target]);
  const toggle = () => {
    const v = document.getElementById(target) as HTMLVideoElement | null;
    if (!v) return;
    if (v.dataset.held) {
      delete v.dataset.held;
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.dataset.held = "1";
      v.pause();
      setPaused(true);
    }
  };
  return (
    <button
      type="button"
      className={`loop-pause film__pause ${className}`}
      aria-controls={target}
      aria-label={paused ? "Play the video" : "Pause the video"}
      aria-pressed={paused}
      onClick={toggle}
    >
      {paused ? (
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>
      ) : (
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3.5h2.5v9H4.5zM9 3.5h2.5v9H9z" fill="currentColor" /></svg>
      )}
    </button>
  );
}

/**
 * The reels wall's hover preview: every reel card in the list plays its six-second clip while the
 * pointer or the keyboard focus is on it, and rests on its Instagram cover otherwise.
 */
export function ReelHover({ list }: { list: string }) {
  useEffect(() => {
    if (still()) return;
    const root = document.querySelector(list);
    if (!root) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-reel]")];
    const offs: (() => void)[] = [];
    for (const card of cards) {
      const v = card.querySelector("video");
      if (!v) continue;
      const on = () => {
        card.classList.add("is-playing");
        v.play().catch(() => card.classList.remove("is-playing"));
      };
      const off = () => {
        card.classList.remove("is-playing");
        v.pause();
        v.currentTime = 0;
      };
      card.addEventListener("pointerenter", on);
      card.addEventListener("pointerleave", off);
      card.addEventListener("focusin", on);
      card.addEventListener("focusout", off);
      offs.push(() => {
        card.removeEventListener("pointerenter", on);
        card.removeEventListener("pointerleave", off);
        card.removeEventListener("focusin", on);
        card.removeEventListener("focusout", off);
      });
    }
    return () => offs.forEach((f) => f());
  }, [list]);
  return null;
}
