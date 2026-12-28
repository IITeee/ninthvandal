import Link from "next/link";
import { ContactSlot } from "@/components/ContactSlot";
import { ReplayIntroButton } from "@/components/ReplayIntroButton";
import { COPYRIGHT, GAME_TITLE, STUDIO_DOMAIN, STUDIO_NAME } from "@/config/siteConfig";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img
            src="/brand/ninthvandal_logo_transparent.png"
            alt={STUDIO_NAME}
            width={180}
            height={118}
          />
          <p>
            {STUDIO_NAME} · {STUDIO_DOMAIN}
          </p>
        </div>
        <div className="footer-links">
          <Link href="/#game">{GAME_TITLE}</Link>
          <Link href="/press">Press kit</Link>
          <Link href="/privacy">Privacy</Link>
          <ReplayIntroButton />
        </div>
        <ContactSlot compact />
      </div>
      <div className="wrap fineprint">
        <p>{COPYRIGHT}</p>
        <p>
          A work of fiction. Any likeness to real people is a coincidence. Map
          data © OpenStreetMap contributors, available under the Open Database
          License. Textures and props: Poly Haven (CC0). Characters and
          movement: Quaternius (CC0). Typeface: Barlow, The Barlow Project
          Authors (SIL Open Font License 1.1). Unreal Engine is a trademark of
          Epic Games, Inc.
        </p>
      </div>
    </footer>
  );
}
