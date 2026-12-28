import type { Metadata } from "next";
import { COPYRIGHT, STUDIO_DOMAIN, STUDIO_NAME } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy notice for ${STUDIO_DOMAIN}. Placeholder pending final legal text.`,
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="wrap legal">
        <p className="kicker">Legal</p>
        <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)" }}>Privacy</h1>
        <hr className="rule" />
        <div className="placeholder-box">
          <h2 style={{ marginTop: 0 }}>Placeholder notice</h2>
          <p>
            This page is a clean, honest placeholder. Final privacy-policy text
            for {STUDIO_NAME} has not been published yet and will replace this
            notice when it is ready.
          </p>
        </div>
        <h2>What this site does today</h2>
        <p>
          {STUDIO_DOMAIN} is a public studio and game website. It does not
          currently offer user accounts, a newsletter, a contact form, or a
          shop.
        </p>
        <p>
          The site does not set advertising cookies and does not ask visitors
          for personal information.
        </p>
        <h2>Hosting</h2>
        <p>
          The hosting provider that delivers this website may process standard
          technical data, such as IP address and browser type, in order to serve
          pages and keep the service running. That processing is controlled by
          the host, not by a form on this site.
        </p>
        <h2>Press and inquiries</h2>
        <p>
          A public contact address is not listed yet. When a studio mailbox is
          ready, it will appear on the press page and in the site configuration.
        </p>
        <h2>Updates</h2>
        <p>
          When final legal text is approved, this placeholder will be replaced.
          Until then, treat this page as incomplete legal copy.
        </p>
        <p>{COPYRIGHT}</p>
      </div>
    </main>
  );
}
