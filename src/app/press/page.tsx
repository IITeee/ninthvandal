import type { Metadata } from "next";
import { ContactSlot } from "@/components/ContactSlot";
import { GAME_TITLE, STUDIO_NAME, siteConfig } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Press Kit",
  description: `Press kit for ${STUDIO_NAME} and ${GAME_TITLE}: logos, key art, screenshots, and fact sheet.`,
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
  "screenshot_rainy_street",
  "screenshot_glowing_eyed_enemy",
  "screenshot_library",
  "screenshot_park_night",
  "screenshot_red_street",
  "screenshot_underground_temple",
] as const;

const promo = [
  "gen_kyiv_rain_street",
  "gen_metro_station",
  "gen_underground_temple",
  "gen_coop_survivors",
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
          screenshots, and a fact sheet. Full-resolution files are available
          below.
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
            {screenshots.map((name) => (
              <article className="download-card" key={name}>
                <img src={`/media/${name}.webp`} alt={name.replaceAll("_", " ")} />
                <div className="meta">
                  <h3>{name.replaceAll("_", " ")}</h3>
                  <a href={`/press/downloads/${name}.png`} download={`${name}.png`}>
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
            {promo.map((name) => (
              <article className="download-card" key={name}>
                <img src={`/media/${name}.webp`} alt={`Promotional art: ${name.replaceAll("_", " ")}`} />
                <div className="meta">
                  <h3>{name.replaceAll("_", " ")}</h3>
                  <a href={`/press/downloads/${name}.png`} download={`${name}.png`}>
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
