"use client";

import React from "react";
import Link from "next/link";
import { Logo, Wordmark } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { triggerTeacherTour } from "@/components/TeacherTour";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className={`${styles.footer} no-print`}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <Link href="/" className={`${styles.brand} vl-brand-link`}>
            <Logo className={styles.logo} decorative />
            <Wordmark className={styles.wordmark} />
          </Link>

          <nav className={styles.linksCol} aria-label="Footer navigation">
            <Link href="/">{t.common.navHome}</Link>
            <Link href="/studio">{t.common.navStudio}</Link>
            <Link href="/samples">{t.common.navSamples}</Link>
            <Link href="/about">{t.common.navAbout}</Link>
            <button
              type="button"
              onClick={triggerTeacherTour}
              className={styles.guideFooterBtn}
            >
              {t.common.guideBtn}
            </button>
          </nav>
        </div>

        <div className={styles.bottomRow}>
          <p>{t.common.footerDisclaimer}</p>
          <p>{t.common.footerEvent}</p>
        </div>
      </div>
    </footer>
  );
}
