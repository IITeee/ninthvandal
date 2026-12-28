"use client";

import { useEffect, useId, useState } from "react";
import {
  epicCtaHref,
  isEpicStoreLive,
  siteConfig,
} from "@/config/siteConfig";

type EpicCtaProps = {
  variant?: "primary" | "ghost";
};

export function EpicCta({ variant = "primary" }: EpicCtaProps) {
  const live = isEpicStoreLive();
  const href = epicCtaHref();
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (live) {
    return (
      <a
        className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {siteConfig.epicCtaLabel}
      </a>
    );
  }

  return (
    <>
      <a
        className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"}`}
        href={href}
        title="The Epic Games Store page is currently in review and will link directly once live."
        onClick={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        {siteConfig.epicCtaLabel}
      </a>
      {open ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id={titleId}>Epic Games Store</h2>
            <hr className="rule" />
            <p>
              The Epic Games Store page for {siteConfig.gameTitle} is currently
              in review and is not public yet. This button will link directly to
              the store once the page is live.
            </p>
            <p>
              Planned release: {siteConfig.plannedReleaseDate}. Store listing:
              {` ${siteConfig.storeReleaseLabel}`}. PC price: {siteConfig.price}.
            </p>
            <button className="close" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
