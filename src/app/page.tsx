import type { Metadata } from "next";
import { ContactSlot } from "@/components/ContactSlot";
import { EpicCta } from "@/components/EpicCta";
import { HudClock } from "@/components/HudClock";
import { JsonLd } from "@/components/JsonLd";
import { LightboxGallery } from "@/components/LightboxGallery";
import { GAME_TITLE, STUDIO_NAME, siteConfig } from "@/config/siteConfig";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  SITE_URL,
  absoluteUrl,
} from "@/config/seo";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const shots = [
  {
    src: "/media/screenshot_rainy_street.webp",
    full: "/media/screenshot_rainy_street-lg.webp",
    alt: "Actioncam view of a rainy Kyiv street lit by a flashlight and an amber lamp",
    caption: "Rainy street",
  },
  {
    src: "/media/screenshot_glowing_eyed_enemy.webp",
    full: "/media/screenshot_glowing_eyed_enemy-lg.webp",
    alt: "A mutated figure with a glowing eye approaching through rain",
    caption: "The approach",
  },
  {
    src: "/media/screenshot_library.webp",
    full: "/media/screenshot_library-lg.webp",
    alt: "Flashlight beam across bookshelves in a dark interior",
    caption: "Library",
  },
  {
    src: "/media/screenshot_park_night.webp",
    full: "/media/screenshot_park_night-lg.webp",
    alt: "Night park with rain, apartment windows, and a distant green glow",
    caption: "Park at night",
  },
  {
    src: "/media/screenshot_red_street.webp",
    full: "/media/screenshot_red_street-lg.webp",
    alt: "Street bathed in red light, with barricades and a truck",
    caption: "Red street",
  },
  {
    src: "/media/screenshot_underground_temple.webp",
    full: "/media/screenshot_underground_temple-lg.webp",
    alt: "Candlelit underground temple with a stone altar",
    caption: "The Temple",
  },
];

const xboxPlatform = siteConfig.platforms.xbox.replace(/\s+planned$/i, "");

function buyOrWishlistAnswer(): string {
  if (siteConfig.epicStoreUrl) {
    return `${GAME_TITLE} is available on the Epic Games Store at ${siteConfig.epicStoreUrl}.`;
  }
  return `${GAME_TITLE} is coming to the Epic Games Store, and the link will appear on this site.`;
}

const faqs = [
  {
    question: "What kind of game is Where Saints Sleep?",
    answer:
      "Where Saints Sleep is an actioncam survival horror FPS from Ninth Vandal. It is a first-person shooter set in Kyiv, following reporter Emma with the camera at head height.",
  },
  {
    question: "Who do you play as?",
    answer:
      "You play as Emma, a reporter. You explore, fight, use a flashlight, search what you find, film evidence, and get the footage out.",
  },
  {
    question: "Is the game co-op?",
    answer:
      "Yes. Two players can play online with a code or over a local network / LAN. There is no split screen, and each player needs their own computer. Friend Pass means only one player needs to own the game.",
  },
  {
    question: "When does it release, and what does it cost?",
    answer: `${GAME_TITLE} is planned to release on ${siteConfig.plannedReleaseDate} for ${siteConfig.price} on PC.`,
  },
  {
    question: "Where can I buy or wishlist it?",
    answer: buyOrWishlistAnswer(),
  },
  {
    question: "Which platforms is it on?",
    answer: `It launches on PC through the Epic Games Store, and an ${xboxPlatform} version is planned.`,
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: STUDIO_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/ninthvandal_logo_transparent.png`,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: STUDIO_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "VideoGame",
      "@id": `${SITE_URL}/#game`,
      name: GAME_TITLE,
      url: absoluteUrl("/"),
      description: HOME_DESCRIPTION,
      image: `${SITE_URL}/og.jpg`,
      genre: ["Survival horror", "Actioncam", "FPS", "First-person shooter"],
      gamePlatform: ["PC"],
      playMode: "https://schema.org/CoOp",
      applicationCategory: "Game",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        price: "24.99",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={structuredData} />
      <section className="hero" aria-label={`${GAME_TITLE} key art`}>
        <img
          className="hero-art"
          src="/media/hero.webp"
          alt="Where Saints Sleep key art: a gaunt figure with a glowing eye in the rain"
        />
        <div className="hero-scrim" />
        <HudClock />
        <div className="hero-copy">
          <p className="kicker hero-kicker">{STUDIO_NAME}</p>
          <h1 className="hero-title">{GAME_TITLE}</h1>
          <hr className="rule hero-rule" />
          <p className="lede" style={{ color: "var(--offwhite)" }}>
            An actioncam survival-horror FPS. You are Emma, a reporter in Kyiv.
          </p>
          <div className="hero-meta">
            <span>{siteConfig.storeReleaseLabel}</span>
            <span>{siteConfig.price} PC</span>
            <span>{siteConfig.platforms.xbox}</span>
          </div>
          <div className="btn-row">
            <EpicCta />
            <a className="btn btn-ghost" href="#game">
              Game dossier
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">The studio</p>
            <h2>{STUDIO_NAME}</h2>
            <hr className="rule" />
            <p className="lede">
              Ninth Vandal is an independent studio. Our debut game is{" "}
              <em>{GAME_TITLE}</em> — a first-person horror shooter built around
              a head-mounted camera, a city under rain, and the feeling that
              something is already watching.
            </p>
            <p>
              The work on this site stays with this studio and this game. Press
              materials, key art, and screenshots are collected on the press
              page.
            </p>
            <p className="note" lang="sv">
              Where Saints Sleep är ett FPS-spel i genren survival horror, där
              du som reportern Emma kämpar för att överleva i Kiev.
            </p>
          </div>
          <div className="cover-frame">
            <img
              src="/media/gen_kyiv_rain_street.webp"
              alt="Promotional art: a rainy cobblestone street in Kyiv, flashlight on wet pavement"
            />
          </div>
        </div>
      </section>

      <section className="section section-dark" id="game">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Debut title</p>
            <h2>{GAME_TITLE}</h2>
            <hr className="rule" />
          </div>
          <div className="dossier">
            <div className="cover-frame">
              <img
                src="/media/cover.webp"
                alt="Where Saints Sleep portrait key art"
              />
            </div>
            <div>
              <p className="lede">
                Follow reporter Emma through Kyiv with the camera at head
                height in this first-person survival horror shooter. Explore,
                fight, use a flashlight, search what you find, film evidence,
                and get the footage out.
              </p>
              <dl className="fact-list fact-card">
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
                    Two players, online with a code or over local network / LAN.
                    No split screen; each player needs their own computer.
                  </dd>
                </div>
                <div>
                  <dt>Friend Pass</dt>
                  <dd>Only one player needs to own the game. The friend plays for free.</dd>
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
              </dl>
              <div className="btn-row" style={{ marginTop: 24 }} id="epic-coming-soon">
                <EpicCta />
                <a className="btn btn-ghost" href="/press">
                  Press kit
                </a>
              </div>
              <p className="note">
                The Epic Games Store page is currently in review and will link
                directly once live.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Through the lens</p>
            <h2>The city, then the dark</h2>
            <hr className="rule" />
            <p className="lede">
              Each district holds six missions. Finish them and the metro opens.
              The game saves after every mission. Enemies do not arrive as a
              constant horde — they come when you are unprepared.
            </p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <img
                src="/media/gen_kyiv_rain_street.webp"
                alt="Promotional art of a rain-soaked Kyiv street"
              />
              <div className="veil" />
              <div className="body">
                <p className="promo-label">Promotional art</p>
                <h3>Actioncam</h3>
                <p>
                  Head-height camera, wide field of view, rain on the lens.
                  Camera shake can be turned off.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <img
                src="/media/gen_metro_station.webp"
                alt="Promotional art of an ornate underground metro station"
              />
              <div className="veil" />
              <div className="body">
                <p className="promo-label">Promotional art</p>
                <h3>Kyiv</h3>
                <p>
                  Twelve districts, five parks, and the Temple. Streets, interiors,
                  and the lines beneath the city.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <img
                src="/media/gen_underground_temple.webp"
                alt="Promotional art of a candlelit underground temple"
              />
              <div className="veil" />
              <div className="body">
                <p className="promo-label">Promotional art</p>
                <h3>Survival horror</h3>
                <p>
                  Flashlight, bandages, items to search, evidence to film, and
                  survivors to reach.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <img
                src="/media/gen_coop_survivors.webp"
                alt="Promotional art of two armed figures in a ruined library corridor"
              />
              <div className="veil" />
              <div className="body">
                <p className="promo-label">Promotional art</p>
                <h3>Co-op & Friend Pass</h3>
                <p>
                  Play with one other person online or on a local network. Friend
                  Pass lets a friend join if only one of you owns the game.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="banner-break" aria-label="Where Saints Sleep banner">
        <img
          src="/media/banner.webp"
          alt="Where Saints Sleep banner: coming to PC and console"
        />
      </section>

      <section className="section section-dark" id="gallery">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Gameplay</p>
            <h2>Captured in camera</h2>
            <hr className="rule" />
            <p className="lede">
              Actual gameplay screenshots from the survival horror FPS. Select a
              frame to open the lightbox.
            </p>
          </div>
          <LightboxGallery shots={shots} />
          <p className="note">
            The Temple frame shows a later location. Promotional images elsewhere
            on this site are atmospheric art, not gameplay captures. The camera
            look is bodycam-style first-person footage.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Field specs</p>
            <h2>Built for the lens</h2>
            <hr className="rule" />
          </div>
          <div className="specs">
            <div className="spec">
              <strong>DLSS 4.5</strong>
              <span>NVIDIA upscaling support</span>
            </div>
            <div className="spec">
              <strong>FSR 4</strong>
              <span>AMD upscaling support</span>
            </div>
            <div className="spec">
              <strong>Ray tracing</strong>
              <span>Supported in the PC build</span>
            </div>
            <div className="spec">
              <strong>Controller</strong>
              <span>Controller support included</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark" id="faq">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">FAQ</p>
            <h2>Questions about the game</h2>
            <hr className="rule" />
            <p className="lede">
              Short answers about {GAME_TITLE}, the debut game from {STUDIO_NAME}.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <article className="faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">Release</p>
            <h2>Coming soon</h2>
            <hr className="rule" />
            <p className="lede">
              {GAME_TITLE} is planned for {siteConfig.plannedReleaseDate}. The
              Epic Games Store listing shows {siteConfig.storeReleaseLabel}. PC
              price: {siteConfig.price}. {siteConfig.platforms.xbox}.
            </p>
            <div className="btn-row">
              <EpicCta />
            </div>
          </div>
          <ContactSlot />
        </div>
      </section>
    </main>
  );
}
