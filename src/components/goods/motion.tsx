"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "lucide-react";

const clips = Array.from({ length: 8 }, (_, i) => ({
  video: `/home/motion-${i}.mp4`,
  poster: `/home/poster-${i}.jpg`,
}));

export type MediaClip = { video: string; poster: string; mobileVideo?: string; containOn?: string };

type MotionState = { enabled: boolean; initialized: boolean };
let state: MotionState = { enabled: false, initialized: false };
const listeners = new Set<() => void>();

function setState(next: MotionState) {
  state = next;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-artwork-motion", next.enabled ? "playing" : "paused");
  }
  listeners.forEach((l) => l());
}

function ensureInitialized() {
  if (state.initialized || typeof window === "undefined") return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setState({ enabled: !prefersReduced, initialized: true });
}

const serverState: MotionState = { enabled: false, initialized: false };

export function useMotion() {
  const snapshot = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
    () => serverState,
  );
  useEffect(ensureInitialized, []);
  return {
    ...snapshot,
    toggle: () => setState({ ...state, enabled: !state.enabled }),
  };
}

export function MotionToggle({ className = "" }: { className?: string }) {
  const { enabled, toggle } = useMotion();
  const title = enabled ? "Pause all animations" : "Play all animations";
  return (
    <button className={`gz-b gz-b-ghost gz-b-icon ${className}`} aria-label={title} title={title} onClick={toggle}>
      {enabled ? <Pause /> : <Play />}
    </button>
  );
}

export function ReferenceMedia({ index = 0, source, className = "", alt }: { index?: number; source?: MediaClip; className?: string; alt: string }) {
  const clip: MediaClip = source ?? clips[index % clips.length] ?? clips[0];
  const { enabled, initialized } = useMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const preload = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setNear(true);
        preload.disconnect();
      }
    }, { rootMargin: "200px" });
    const view = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.05 });
    preload.observe(frame);
    view.observe(frame);
    return () => {
      preload.disconnect();
      view.disconnect();
    };
  }, []);

  const load = near && initialized && (enabled || ready) && !failed;
  const play = load && enabled && visible;
  // load only turns true in the browser, so matchMedia is safe here
  const videoSrc = load
    ? clip.mobileVideo && window.matchMedia("(max-width: 767px)").matches
      ? clip.mobileVideo
      : clip.video
    : undefined;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!play) {
      video.pause();
      return;
    }
    video.play().catch(() => {});
  }, [play]);

  return (
    <div ref={frameRef} className={`reference-media ${clip.containOn ? "media-contain" : ""} ${className}`} style={clip.containOn ? { background: clip.containOn } : undefined} role="img" aria-label={alt}>
      <img src={clip.poster} alt="" loading={className.includes("cover") ? "eager" : "lazy"} />
      <video
        ref={videoRef}
        src={videoSrc}
        poster={clip.poster}
        className={ready && !failed ? "is-ready" : ""}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setReady(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

/** Adds `is-visible` to every `.goods-reveal` element as it scrolls into view, including ones rendered later. */
export function useRevealAll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.1 },
    );
    const scan = () => document.querySelectorAll(".goods-reveal:not(.is-visible)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
