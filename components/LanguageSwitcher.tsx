"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "@/components/Icons";
import { useLanguage } from "@/components/LanguageProvider";
import { LOCALE_META, LOCALES } from "@/lib/i18n";
import styles from "./LanguageSwitcher.module.css";

interface LanguageSwitcherProps {
  variant?: "dropdown" | "pills";
}

export function LanguageSwitcher({ variant = "dropdown" }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;

    function onMouseDown(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, variant]);

  if (variant === "pills") {
    return (
      <div className={styles.pillsBox} role="group" aria-label={t.common.languageLabel}>
        <span className={styles.pillsLabel}>
          <GlobeIcon size={14} />
          <span>{t.common.languageLabel}</span>
        </span>
        <div className={styles.pillsRow}>
          {LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                aria-pressed={active}
                className={`${styles.langPill} ${active ? styles.langPillActive : ""}`}
              >
                {meta.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = LOCALE_META[locale];

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.common.languageLabel}: ${current.nativeLabel}`}
      >
        <GlobeIcon size={14} />
        <span className={styles.shortCode}>{current.shortLabel}</span>
        <ChevronDownIcon size={13} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.common.languageLabel}
          className={styles.menu}
        >
          {LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const selected = locale === code;
            return (
              <button
                key={code}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  setLocale(code);
                  setOpen(false);
                }}
                className={`${styles.option} ${selected ? styles.optionSelected : ""}`}
              >
                <span>{meta.nativeLabel}</span>
                {selected && (
                  <span className={styles.check} aria-hidden="true">
                    <CheckIcon size={13} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
