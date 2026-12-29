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
import { STUDIO_NAME } from "@/config/siteConfig";
import { HOME_DESCRIPTION, HOME_TITLE, OG_IMAGE, SITE_URL } from "@/config/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s — ${STUDIO_NAME}`,
  },
  description: HOME_DESCRIPTION,
  applicationName: STUDIO_NAME,
  authors: [{ name: STUDIO_NAME, url: SITE_URL }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  category: "games",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: STUDIO_NAME,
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
