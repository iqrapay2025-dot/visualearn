"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, Wordmark } from "@/components/Logo";
import { ArrowUpRightIcon } from "@/components/Icons";
import styles from "./SiteHeader.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/samples", label: "Samples" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className={`${styles.header} no-print`}>
      <div className={styles.inner}>
        <Link href="/" className={`${styles.brand} vl-brand-link`}>
          <Logo className={styles.logo} decorative />
          <Wordmark className={styles.wordmark} />
        </Link>

        <nav className={styles.navPill} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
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
          <Link href="/studio?sample=offline" className={styles.textLink}>
            Try sample
          </Link>
          <Link href="/studio" className={styles.ctaWrap}>
            <span className={styles.primaryPill}>Make cards</span>
            <span className={styles.arrowCircle} aria-hidden="true">
              <ArrowUpRightIcon size={15} />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
