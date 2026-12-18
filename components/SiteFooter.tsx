import React from "react";
import Link from "next/link";
import { Logo, Wordmark } from "@/components/Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brandCol}>
            <Link href="/" className={`${styles.brand} vl-brand-link`}>
              <Logo className={styles.logo} decorative />
              <Wordmark className={styles.wordmark} />
            </Link>
            <p className={styles.tagline}>
              Turn lesson notes into picture cards for Nigerian classrooms. Project or print on
              A4—no pupil phones needed.
            </p>
          </div>

          <nav className={styles.linksCol} aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/studio">Card Studio</Link>
            <Link href="/samples">Sample Lessons</Link>
            <Link href="/about">About &amp; Safety</Link>
          </nav>
        </div>

        <div className={styles.bottomRow}>
          <p>Cards are drafts made by AI from your note.</p>
          <p>Built at the Kwara AI Summit 2.0 AI Hackathon</p>
        </div>
      </div>
    </footer>
  );
}
