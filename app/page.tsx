import React, { Suspense } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioClient } from "@/components/StudioClient";
import { Reveal } from "@/components/Reveal";
import {
  CheckCircleIcon,
  EditIcon,
  LayersIcon,
  MonitorIcon,
  PrinterIcon,
  ShieldCheckIcon,
  UploadIcon,
} from "@/components/Icons";
import styles from "./home.module.css";

const HOW_IT_WORKS = [
  "1. Paste or upload your note.",
  "2. Pick class level and a template.",
  "3. Check, present or print.",
];

const VERIFIED_FEATURES = [
  { label: "Paste notes or upload .txt files", icon: UploadIcon },
  { label: "Cards checked against your note", icon: ShieldCheckIcon },
  { label: "Edit and approve every card", icon: EditIcon },
  { label: "Full-screen Present mode", icon: MonitorIcon },
  { label: "Print 4 cards per A4 page", icon: PrinterIcon },
  { label: "Offline sample works without internet", icon: CheckCircleIcon },
];

export default function HomePage() {
  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* Compact Header + Working Tool First (above the fold on phone and laptop) */}
        <section className={styles.toolFirstSection} aria-labelledby="home-h1">
          <div className={styles.heroIntro}>
            <h1 id="home-h1" className={styles.h1}>
              Turn lesson notes into picture cards.
            </h1>
            <p className={styles.subLine}>
              Paste or upload a note. Get cards to project or print. Pupils need no phone.
            </p>
          </div>

          <Suspense fallback={<div className={styles.loadingBox}>Loading tool...</div>}>
            <StudioClient embedded />
          </Suspense>
        </section>

        {/* Below-the-tool Copy Sections (under 150 words total) */}
        <Reveal>
          <section className={styles.sectionBlock} aria-labelledby="how-heading">
            <h2 id="how-heading" className={styles.h2}>
              How it works
            </h2>
            <ol className={styles.stepsGrid}>
              {HOW_IT_WORKS.map((step, idx) => (
                <li
                  key={step}
                  className={`${styles.stepCard} ${
                    idx === 0
                      ? styles.stepYellow
                      : idx === 1
                        ? styles.stepBlue
                        : styles.stepPeach
                  }`}
                >
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal delayMs={60}>
          <section className={styles.chatbotSection} aria-labelledby="chatbot-heading">
            <div className={styles.chatbotCard}>
              <div className={styles.chatbotIcon} aria-hidden="true">
                <LayersIcon size={20} />
              </div>
              <div>
                <h2 id="chatbot-heading" className={styles.h2Light}>
                  Why not just use a chatbot?
                </h2>
                <p className={styles.chatbotText}>
                  A chatbot can write text. VisualLearn gives teachers finished classroom
                  cards: no prompt writing, the same layout every time, cards that use
                  only your note, and a check from you before pupils see them.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal delayMs={80}>
          <section className={styles.sectionBlock} aria-labelledby="features-heading">
            <h2 id="features-heading" className={styles.h2}>
              Features
            </h2>
            <ul className={styles.featuresGrid}>
              {VERIFIED_FEATURES.map(({ label, icon: Icon }) => (
                <li key={label} className={styles.featureItem}>
                  <span className={styles.featureIcon} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
