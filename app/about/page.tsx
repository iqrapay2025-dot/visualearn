import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About & Safety — VisualLearn",
  description:
    "How VisualLearn turns teacher lesson notes into source-checked classroom cards for Nigerian schools.",
};

export default function AboutPage() {
  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <section className={styles.heroBlock} aria-labelledby="about-h1">
          <span className={styles.watermark} aria-hidden="true">
            ABOUT
          </span>
          <h1 id="about-h1" className={styles.h1}>
            Why we built VisualLearn for Nigerian classrooms
          </h1>
          <p className={styles.lead}>
            Many pupils share one classroom screen or chalkboard and have no personal phones.
            Teachers need visual teaching aids fast—without spending hours writing AI prompts
            or worrying about made-up facts.
          </p>
        </section>

        <section className={styles.safeguardsGrid} aria-label="Safety and grounding rules">
          <article className={styles.card}>
            <span className={styles.num}>001</span>
            <h2 className={styles.h2}>Source-of-truth guarantee</h2>
            <p>
              Every generated card must quote a short phrase verbatim from the teacher&apos;s
              note. The server checks each quote case-insensitively and drops any card that
              adds outside facts or ignores instructions.
            </p>
          </article>

          <article className={styles.card}>
            <span className={styles.num}>002</span>
            <h2 className={styles.h2}>Human teacher approval</h2>
            <p>
              AI drafts are never shown straight to pupils unreviewed. Every card displays{" "}
              <strong>Check before use</strong> until the teacher edits it or taps{" "}
              <strong>Approved</strong>.
            </p>
          </article>

          <article className={styles.card}>
            <span className={styles.num}>003</span>
            <h2 className={styles.h2}>Zero pupil personal data</h2>
            <p>
              No student names, scores, or accounts are required or stored. Teachers can test
              with sample notes, run offline demos, and print A4 cards directly from the
              browser.
            </p>
          </article>
        </section>

        <section className={styles.comparisonBox} aria-labelledby="why-not-chat">
          <h2 id="why-not-chat" className={styles.h2}>
            Why not just paste notes into a general AI chat?
          </h2>
          <ul className={styles.list}>
            <li>
              <strong>No prompting skill needed:</strong> pick a class level, pick a subject,
              paste your note, and tap <em>Make cards</em>.
            </li>
            <li>
              <strong>Fixed classroom format:</strong> consistent emoji + title + one short
              sentence built for Primary 1–3 up to SSS 1–3.
            </li>
            <li>
              <strong>Built-in projector &amp; A4 print:</strong> 40px+ full-screen slides and
              4-up printable sheets ready in one click.
            </li>
            <li>
              <strong>Resilient on weak internet:</strong> automatic retry/fallback plus an
              offline sample button that works with zero network.
            </li>
          </ul>
        </section>

        <section className={styles.linksRow} aria-label="Curriculum and event context">
          <article className={styles.infoPanel}>
            <h2 className={styles.h2}>Subject-agnostic NERDC support</h2>
            <p>
              VisualLearn supports 14 Nigerian school subjects using the teacher&apos;s own
              scheme-of-work note as content. For openly licensed Nigerian-context teaching
              materials, explore the{" "}
              <a
                href="https://oer4nosp.col.org"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.extLink}
              >
                Nigeria Open Schooling OER repository
              </a>
              .
            </p>
          </article>

          <article className={styles.infoPanelDark}>
            <h2 className={styles.h2Light}>Hackathon build</h2>
            <p className={styles.darkText}>
              Built at the Kwara AI Summit 2.0 AI Hackathon (Work track). Powered by Next.js
              and the Google Gemini API (<code>gemini-3.8-flash</code> with{" "}
              <code>gemini-3.5-flash-lite</code> fallback).
            </p>
            <Link href="/studio" className={styles.primaryPill}>
              Open Card Studio →
            </Link>
          </article>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
