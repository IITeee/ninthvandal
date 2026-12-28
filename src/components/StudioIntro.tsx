"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const INTRO_STORAGE_KEY = "ninthvandal-intro-seen";
export const INTRO_REPLAY_EVENT = "ninthvandal-replay-intro";

type IntroMode = "video" | "fallback";

function markSeen() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Ignore private-mode storage failures; the overlay must still dismiss.
  }
}

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function StudioIntro() {
  const pathname = usePathname();
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishingRef = useRef(false);
  const [active, setActive] = useState(false);
  const [mode, setMode] = useState<IntroMode>("video");
  const [fading, setFading] = useState(false);

  const finish = useCallback(() => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    setFading(true);
    markSeen();
    window.setTimeout(() => {
      setActive(false);
      setFading(false);
      finishingRef.current = false;
      document.documentElement.classList.remove("intro-pending", "intro-lock");
    }, 700);
  }, []);

  const startIntro = useCallback((forceFallback = false) => {
    finishingRef.current = false;
    setFading(false);
    setMode(forceFallback || prefersReducedMotion() ? "fallback" : "video");
    setActive(true);
    document.documentElement.classList.add("intro-lock");
    document.documentElement.classList.remove("intro-pending");
  }, []);

  useEffect(() => {
    const onReplay = () => startIntro(false);
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
  }, [startIntro]);

  useEffect(() => {
    if (pathname !== "/") {
      document.documentElement.classList.remove("intro-pending");
      return;
    }
    if (hasSeenIntro()) {
      document.documentElement.classList.remove("intro-pending");
      return;
    }
    startIntro(false);
  }, [pathname, startIntro]);

  useEffect(() => {
    if (!active) return;

    const safety = window.setTimeout(() => finish(), mode === "fallback" ? 2200 : 8500);

    if (mode === "fallback") {
      const reveal = window.setTimeout(() => finish(), 1200);
      return () => {
        window.clearTimeout(safety);
        window.clearTimeout(reveal);
      };
    }

    const video = videoRef.current;
    if (!video) {
      setMode("fallback");
      return () => window.clearTimeout(safety);
    }

    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => setMode("fallback"));
    }

    return () => window.clearTimeout(safety);
  }, [active, mode, finish]);

  if (!active) return null;

  return (
    <div
      className={`studio-intro${fading ? " is-fading" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Ninth Vandal studio intro"
    >
      <div className="studio-intro-frame" aria-hidden="true">
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
        <span className="studio-intro-rec">
          <span className="rec-dot" />
          REC
        </span>
      </div>

      {mode === "video" ? (
        <video
          ref={videoRef}
          className="studio-intro-video"
          src="/media/ninthvandal_intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={() => setMode("fallback")}
        />
      ) : (
        <div className="studio-intro-fallback">
          <img
            src="/brand/ninthvandal_logo_transparent.png"
            alt="Ninth Vandal"
          />
        </div>
      )}

      <button className="studio-intro-skip" type="button" onClick={finish}>
        Skip Intro
      </button>
    </div>
  );
}
