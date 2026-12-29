import type { Metadata } from "next";
import { ContactSlot } from "@/components/ContactSlot";
import { GAME_TITLE, STUDIO_NAME, siteConfig } from "@/config/siteConfig";
import { OG_IMAGE } from "@/config/seo";

const PRESS_TITLE = `Press Kit for ${GAME_TITLE}`;
const PRESS_DESCRIPTION = `Official press kit for ${GAME_TITLE}, the actioncam survival horror FPS from ${STUDIO_NAME}: logos, key art, screenshots, and fact sheet.`;

export const metadata: Metadata = {
  title: PRESS_TITLE,
  description: PRESS_DESCRIPTION,
  alternates: {
    canonical: "/press/",
  },
  openGraph: {
    type: "website",
    url: "/press/",
    title: `${PRESS_TITLE} — ${STUDIO_NAME}`,
    description: PRESS_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRESS_TITLE} — ${STUDIO_NAME}`,
    description: PRESS_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const logos = [
  {
    src: "/press/downloads/ninthvandal_logo_transparent.png",
    preview: "/brand/ninthvandal_logo_transparent.png",
    title: "Logo, transparent",
    file: "ninthvandal_logo_transparent.png",
  },
  {
    src: "/press/downloads/ninthvandal_logo.png",
    preview: "/press/downloads/ninthvandal_logo.png",
    title: "Logo on black",
    file: "ninthvandal_logo.png",
  },
  {
    src: "/press/downloads/NinthVandal_1920x1080.png",
    preview: "/media/studio-logo.webp",
    title: "Logo, 1920×1080",
    file: "NinthVandal_1920x1080.png",
  },
  {
    src: "/press/downloads/ninthvandal_icon.png",
    preview: "/brand/ninthvandal_icon.png",
    title: "Studio icon",
    file: "ninthvandal_icon.png",
  },
];

const keyArt = [
  {
    src: "/press/downloads/WhereSaintsSleep_Epic_2560x1440.png",
    preview: "/media/hero.webp",
    title: "Key art, 2560×1440",
    file: "WhereSaintsSleep_Epic_2560x1440.png",
  },
  {
    src: "/press/downloads/WhereSaintsSleep_Epic_1200x1600.png",
    preview: "/media/cover.webp",
    title: "Portrait cover, 1200×1600",
    file: "WhereSaintsSleep_Epic_1200x1600.png",
  },
  {
    src: "/press/downloads/WhereSaintsSleep_1920x1080.png",
    preview: "/media/keyart-wide.webp",
    title: "Key art, 1920×1080",
    file: "WhereSaintsSleep_1920x1080.png",
  },
  {
    src: "/press/downloads/WhereSaintsSleep_Banner_1920x620.png",
    preview: "/media/banner.webp",
    title: "Banner, 1920×620",
    file: "WhereSaintsSleep_Banner_1920x620.png",
  },
  {
    src: "/press/downloads/WhereSaintsSleep_512x512.png",
    preview: "/media/icon-game.webp",
    title: "Game icon, 512×512",
    file: "WhereSaintsSleep_512x512.png",
  },
];

const screenshots = [
  {
    name: "screenshot_rainy_street",
    alt: "Gameplay screenshot of a rainy Kyiv street in Where Saints Sleep",
  },
  {
    name: "screenshot_glowing_eyed_enemy",
    alt: "Gameplay screenshot of a mutated figure with a glowing eye approaching through rain",
  },
  {
    name: "screenshot_library",
    alt: "Gameplay screenshot of a flashlight beam across bookshelves in a dark interior",
  },
  {
    name: "screenshot_park_night",
    alt: "Gameplay screenshot of a night park with rain, apartment windows, and a distant green glow",
  },
  {
    name: "screenshot_red_street",
    alt: "Gameplay screenshot of a street bathed in red light, with barricades and a truck",
  },
  {
    name: "screenshot_underground_temple",
    alt: "Gameplay screenshot of a candlelit underground temple with a stone altar",
  },
] as const;

const promo = [
  {
    name: "gen_kyiv_rain_street",
    alt: "Promotional art of a rainy cobblestone street in Kyiv",
  },
  {
    name: "gen_metro_station",
    alt: "Promotional art of an ornate underground metro station",
  },
  {
    name: "gen_underground_temple",
    alt: "Promotional art of a candlelit underground temple",
  },
  {
    name: "gen_coop_survivors",
    alt: "Promotional art of two armed figures in a ruined library corridor",
  },
] as const;

export default function PressPage() {
  return (
    <main className="section">
      <div className="wrap">
        <p className="kicker">Media</p>
        <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)" }}>Press kit</h1>
        <hr className="rule" />
        <p className="lede">
          Official {STUDIO_NAME} logos, {GAME_TITLE} key art, gameplay
          screenshots, and a fact sheet for the survival horror FPS.
          Full-resolution files are available below.
        </p>

        <section className="section" style={{ paddingBottom: 24 }}>
          <h2>Fact sheet</h2>
          <hr className="rule" />
          <dl className="fact-list fact-card">
            <div>
              <dt>Studio</dt>
              <dd>{STUDIO_NAME}</dd>
            </div>
            <div>
              <dt>Game</dt>
              <dd>{GAME_TITLE}</dd>
            </div>
            <div>
              <dt>Genre</dt>
              <dd>Actioncam survival-horror FPS</dd>
            </div>
            <div>
              <dt>Protagonist</dt>
              <dd>Emma, a reporter</dd>
            </div>
            <div>
              <dt>Setting</dt>
              <dd>Kyiv — 18 locations: 12 districts, 5 parks, and the Temple</dd>
            </div>
            <div>
              <dt>Co-op</dt>
              <dd>
                Two-player co-op, online with a code or local network / LAN. No
                split screen.
              </dd>
            </div>
            <div>
              <dt>Friend Pass</dt>
              <dd>Only one player needs to own the game.</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>
                {siteConfig.platforms.pc}. {siteConfig.platforms.xbox}.
              </dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{siteConfig.price} on PC</dd>
            </div>
            <div>
              <dt>Release</dt>
              <dd>
                {siteConfig.storeReleaseLabel}. Planned {siteConfig.plannedReleaseDate}.
              </dd>
            </div>
            <div>
              <dt>Store</dt>
              <dd>{siteConfig.epicCtaLabel}</dd>
            </div>
          </dl>
          <p style={{ marginTop: 16 }}>
            <a className="btn btn-ghost" href="/press/where-saints-sleep-fact-sheet.txt" download>
              Download fact sheet
            </a>
          </p>
        </section>

        <section>
          <h2>Studio logos</h2>
          <hr className="rule" />
          <div className="download-grid">
            {logos.map((item) => (
              <article className="download-card" key={item.file}>
                <img src={item.preview} alt={item.title} />
                <div className="meta">
                  <h3>{item.title}</h3>
                  <a href={item.src} download={item.file}>
                    Download PNG
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingBottom: 24 }}>
          <h2>Key art</h2>
          <hr className="rule" />
          <div className="download-grid">
            {keyArt.map((item) => (
              <article className="download-card" key={item.file}>
                <img src={item.preview} alt={item.title} />
                <div className="meta">
                  <h3>{item.title}</h3>
                  <a href={item.src} download={item.file}>
                    Download PNG
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Gameplay screenshots</h2>
          <hr className="rule" />
          <div className="download-grid">
            {screenshots.map((item) => (
              <article className="download-card" key={item.name}>
                <img src={`/media/${item.name}.webp`} alt={item.alt} />
                <div className="meta">
                  <h3>{item.name.replaceAll("_", " ")}</h3>
                  <a
                    href={`/press/downloads/${item.name}.png`}
                    download={`${item.name}.png`}
                  >
                    Download PNG
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" style={{ paddingBottom: 24 }}>
          <h2>Promotional art</h2>
          <hr className="rule" />
          <p>
            These four images are atmospheric promotional art in the actioncam
            style. They are not gameplay screenshots.
          </p>
          <div className="download-grid">
            {promo.map((item) => (
              <article className="download-card" key={item.name}>
                <img src={`/media/${item.name}.webp`} alt={item.alt} />
                <div className="meta">
                  <h3>{item.name.replaceAll("_", " ")}</h3>
                  <a
                    href={`/press/downloads/${item.name}.png`}
                    download={`${item.name}.png`}
                  >
                    Download PNG
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactSlot />
      </div>
    </main>
  );
}
