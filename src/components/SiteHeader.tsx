"use client";

import Link from "next/link";
import { useState } from "react";
import { STUDIO_NAME } from "@/config/siteConfig";

const links = [
  { href: "/#game", label: "Game" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/press", label: "Press" },
  { href: "/privacy", label: "Privacy" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="inner">
        <Link className="brand" href="/" aria-label={`${STUDIO_NAME} home`}>
          <img
            src="/brand/ninthvandal_logo_nav.png"
            alt={STUDIO_NAME}
            width={132}
            height={88}
          />
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav
        id="mobile-nav"
        className={`nav-mobile${open ? " open" : ""}`}
        aria-label="Mobile"
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
