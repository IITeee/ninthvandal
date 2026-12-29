import type { Metadata } from "next";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/500.css";
import "@fontsource/source-sans-3/600.css";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StudioIntro } from "@/components/StudioIntro";
import { GAME_TITLE, STUDIO_NAME } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: {
    default: `${STUDIO_NAME} — ${GAME_TITLE}`,
    template: `%s — ${STUDIO_NAME}`,
  },
  description:
    "Ninth Vandal is the studio behind Where Saints Sleep, an actioncam survival-horror FPS following reporter Emma through Kyiv. Available Jan 2027.",
  icons: {
    icon: "/favicon.png",
    apple: "/brand/apple-touch-icon.png",
  },
};

const introBootScript = `try{if(location.pathname==='/'&&sessionStorage.getItem('ninthvandal-intro-seen')!=='1'){document.documentElement.classList.add('intro-pending');setTimeout(function(){document.documentElement.classList.remove('intro-pending')},9000)}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:title" content="Ninth Vandal" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <div className="scanlines" aria-hidden="true" />
        <StudioIntro />
        <SiteHeader />
        <div id="content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
