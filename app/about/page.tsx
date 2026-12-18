import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon, LayersIcon, ShieldCheckIcon } from "@/components/Icons";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About & Safety — VisualLearn",
  description:
    "How VisualLearn turns teacher lesson notes into simple, checked classroom cards for Nigerian schools.",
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
            Why we built VisualLearn for classrooms
          </h1>
          <p className={styles.lead}>
            In many classrooms, students share one screen or board and do not have phones.
            Teachers need clear picture cards quickly, without spending time writing long
            AI instructions or worrying about wrong facts.
          </p>
        </section>

        <section className={styles.safeguardsGrid} aria-label="Safety rules">
          <Reveal delayMs={0}>
            <article className={styles.card}>
              <span className={styles.num}>001</span>
              <h2 className={styles.h2}>Only uses your own note</h2>
              <p>
                Every card must quote a short line from the note you pasted. If the AI adds
                an outside fact or tries to follow a hidden command, the server removes that
                card automatically.
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={80}>
            <article className={styles.card}>
              <span className={styles.num}>002</span>
              <h2 className={styles.h2}>Teacher checks every card</h2>
              <p>
                Cards never go straight to students without a check. Every card shows{" "}
                <strong>Check before use</strong> until you edit it or tap{" "}
                <strong>Approved</strong>.
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={160}>
            <article className={styles.card}>
              <span className={styles.num}>003</span>
              <h2 className={styles.h2}>No student data needed</h2>
              <p>
                Teachers do not need an account, and no student names or scores are ever
                collected or saved. You can also test cards offline and print on A4 paper.
              </p>
            </article>
          </Reveal>
        </section>

        <Reveal delayMs={60}>
          <section className={styles.comparisonBox} aria-labelledby="why-not-chat">
            <h2 id="why-not-chat" className={styles.h2}>
              How VisualLearn differs from a normal AI chat
            </h2>
            <ul className={styles.list}>
              <li>
                <strong>No special prompts needed:</strong> pick your class level, pick your
                subject, paste your note, and tap <em>Make cards</em>.
              </li>
              <li>
                <strong>Made for the classroom:</strong> every card gives a clear icon, a
                short title, and one simple sentence suited for Primary 1 to SSS 3.
              </li>
              <li>
                <strong>Big screen &amp; A4 print built in:</strong> show one large card at
                a time on a screen, or print 4 cards neatly on one A4 sheet.
              </li>
              <li>
                <strong>Ready for weak internet:</strong> tries a faster backup model if the
                main one is busy, and includes a built-in offline sample.
              </li>
            </ul>
          </section>
        </Reveal>

        <section className={styles.linksRow} aria-label="Subjects and hackathon build">
          <Reveal delayMs={0}>
            <article className={styles.infoPanel}>
              <div className={styles.panelIcon}>
                <LayersIcon size={20} />
                <h2 className={styles.h2}>Works for 13+ Nigerian school subjects</h2>
              </div>
              <p>
                Pick from English Studies, Mathematics, Basic Science and Technology,
                Intermediate Science, Civic Education, Social Studies, Christian Religious
                Studies, Islamic Studies, Arabic Language, Business Studies,
                Computer/Digital Literacy, Physical and Health Education, Agricultural
                Science, or Other. Because your own note is the source, VisualLearn fits any
                state or school lesson plan.
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={90}>
            <article className={styles.infoPanelDark}>
              <div className={styles.panelIconLight}>
                <ShieldCheckIcon size={20} />
                <h2 className={styles.h2Light}>Hackathon build</h2>
              </div>
              <p className={styles.darkText}>
                Built at the Kwara AI Summit 2.0 AI Hackathon (Work track). Powered by Next.js
                and the Google Gemini API.
              </p>
              <Link href="/studio" className={styles.primaryPill}>
                <span>Open Card Studio</span>
                <ArrowRightIcon size={15} />
              </Link>
            </article>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
