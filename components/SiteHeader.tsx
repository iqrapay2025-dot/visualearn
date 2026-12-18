"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, Wordmark } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { triggerTeacherTour } from "@/components/TeacherTour";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  CompassIcon,
  MenuIcon,
} from "@/components/Icons";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.common.navHome },
    { href: "/studio", label: t.common.navStudio },
    { href: "/samples", label: t.common.navSamples },
    { href: "/about", label: t.common.navAbout },
  ] as const;

  // Escape key & scroll lock while drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`${styles.header} no-print`}
        aria-hidden={drawerOpen || undefined}
        inert={drawerOpen}
      >
        <div className={styles.inner}>
          <Link href="/" className={`${styles.brand} vl-brand-link`}>
            <Logo className={styles.logo} decorative />
            <Wordmark className={styles.wordmark} />
          </Link>

          <nav className={styles.navPill} aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.ctaGroup}>
            <LanguageSwitcher variant="dropdown" />
            <button
              type="button"
              onClick={triggerTeacherTour}
              className={styles.guideBtn}
              aria-label={t.tour.launcherLabel}
            >
              <CompassIcon size={15} />
              <span>{t.common.guideBtn}</span>
            </button>
            <Link href="/studio?sample=offline" className={styles.textLink}>
              {t.common.trySample}
            </Link>
            <Link href="/studio" className={styles.ctaWrap}>
              <span className={styles.primaryPill}>{t.common.makeCards}</span>
              <span className={styles.arrowCircle} aria-hidden="true">
                <ArrowUpRightIcon size={15} />
              </span>
            </Link>

            <button
              type="button"
              className={styles.menuBtn}
              aria-label={drawerOpen ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-in / Slide-out Mobile Navigation Drawer */}
      <div
        className={`${styles.drawerRoot} ${drawerOpen ? styles.drawerRootOpen : ""} no-print`}
        aria-hidden={!drawerOpen}
      >
        <div
          className={styles.backdrop}
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          id="mobile-nav-drawer"
          className={styles.drawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className={styles.drawerTop}>
            <Link
              href="/"
              className={`${styles.brand} vl-brand-link`}
              onClick={() => setDrawerOpen(false)}
              tabIndex={drawerOpen ? 0 : -1}
            >
              <Logo className={styles.logo} decorative />
              <Wordmark className={styles.wordmark} />
            </Link>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => setDrawerOpen(false)}
              aria-label={t.common.closeMenu}
              tabIndex={drawerOpen ? 0 : -1}
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav className={styles.drawerNav} aria-label="Mobile navigation">
            {navItems.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.drawerLink} ${active ? styles.drawerLinkActive : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setDrawerOpen(false)}
                  tabIndex={drawerOpen ? 0 : -1}
                >
                  <span>{item.label}</span>
                  <ArrowRightIcon size={16} />
                </Link>
              );
            })}
          </nav>

          <LanguageSwitcher variant="pills" />

          <div className={styles.drawerActions}>
            <button
              type="button"
              className={styles.drawerGuide}
              onClick={() => {
                setDrawerOpen(false);
                triggerTeacherTour();
              }}
              tabIndex={drawerOpen ? 0 : -1}
            >
              <CompassIcon size={16} />
              <span>{t.common.guideDrawerBtn}</span>
            </button>
            <Link
              href="/studio?sample=offline"
              className={styles.drawerSecondary}
              onClick={() => setDrawerOpen(false)}
              tabIndex={drawerOpen ? 0 : -1}
            >
              {t.common.tryOfflineSample}
            </Link>
            <Link
              href="/studio"
              className={styles.drawerPrimary}
              onClick={() => setDrawerOpen(false)}
              tabIndex={drawerOpen ? 0 : -1}
            >
              <span>{t.common.makeCards}</span>
              <ArrowUpRightIcon size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
