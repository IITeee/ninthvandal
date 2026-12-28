"use client";

import { useEffect, useState } from "react";

export type GalleryShot = {
  src: string;
  full: string;
  alt: string;
  caption: string;
};

type LightboxGalleryProps = {
  shots: GalleryShot[];
};

export function LightboxGallery({ shots }: LightboxGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = open ? shots[index] : null;

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") {
        setIndex((value) => (value === null ? value : (value + 1) % shots.length));
      }
      if (event.key === "ArrowLeft") {
        setIndex((value) =>
          value === null ? value : (value - 1 + shots.length) % shots.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, shots.length]);

  return (
    <>
      <div className="gallery-grid">
        {shots.map((shot, shotIndex) => (
          <button
            key={shot.src}
            className="gallery-item"
            type="button"
            onClick={() => setIndex(shotIndex)}
          >
            <img src={shot.src} alt={shot.alt} />
            <span className="gallery-caption">{shot.caption}</span>
          </button>
        ))}
      </div>
      {current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
        >
          <div className="lightbox-bar">
            <p className="display" style={{ fontSize: "1.2rem", margin: 0 }}>
              {current.caption}
            </p>
            <button type="button" onClick={() => setIndex(null)}>
              Close
            </button>
          </div>
          <img src={current.full} alt={current.alt} />
          <div className="lightbox-bar">
            <button
              type="button"
              onClick={() =>
                setIndex((value) =>
                  value === null ? value : (value - 1 + shots.length) % shots.length,
                )
              }
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setIndex((value) =>
                  value === null ? value : (value + 1) % shots.length,
                )
              }
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
