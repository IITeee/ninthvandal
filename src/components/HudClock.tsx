"use client";

import { useEffect, useState } from "react";

function stamp(date: Date) {
  return date.toISOString().slice(11, 19);
}

export function HudClock() {
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    const tick = () => setTime(stamp(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hud" aria-hidden="true">
      <span className="rec-dot" />
      <span>REC</span>
      <span>{time}</span>
    </div>
  );
}
