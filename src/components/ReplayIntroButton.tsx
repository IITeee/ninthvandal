"use client";

import { INTRO_REPLAY_EVENT } from "@/components/StudioIntro";

export function ReplayIntroButton() {
  return (
    <button
      className="replay-intro"
      type="button"
      onClick={() => window.dispatchEvent(new Event(INTRO_REPLAY_EVENT))}
    >
      Replay Intro
    </button>
  );
}
