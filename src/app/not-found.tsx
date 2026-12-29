import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Signal lost",
  description: "This page is not on the Ninth Vandal site.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="section">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)" }}>Signal lost</h1>
        <hr className="rule" />
        <p className="lede">This page is not on the tape.</p>
        <Link className="btn btn-primary" href="/">
          Return to Ninth Vandal
        </Link>
      </div>
    </main>
  );
}
