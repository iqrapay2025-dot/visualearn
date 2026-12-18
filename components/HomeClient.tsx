"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeShowcase } from "@/components/HomeShowcase";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  EditIcon,
  LayersIcon,
  MonitorIcon,
  PrinterIcon,
  ShieldCheckIcon,
  UploadIcon,
} from "@/components/Icons";
import styles from "../app/home.module.css";

const STEP_TONES = ["stepYellow", "stepBlue", "stepPeach"] as const;
const FEATURE_ICONS = [
  UploadIcon,
  LayersIcon,
  ShieldCheckIcon,
  EditIcon,
  MonitorIcon,
  PrinterIcon,
];

export function HomeClient() {
  const { t } = useLanguage();

  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* Hero Overview with Picture & Live Sample Preview */}
        <section className={styles.heroSection} aria-labelledby="home-h1">
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>{t.home.eyebrow}</span>
            <h1 id="home-h1" className={styles.h1}>
              {t.home.h1}
            </h1>
            <p className={styles.subLine}>{t.home.subLine}</p>

            <div className={styles.heroActions}>
              <Link
                href="/studio"
                className={styles.primaryCta}
                data-tour="home-make-cards"
              >
                <span>{t.common.makeCards}</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link href="/studio?sample=offline" className={styles.secondaryCta}>
                <span>{t.common.tryOfflineSample}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>

            <ul className={styles.trustRow} aria-label="Core safeguards">
              <li>
                <CheckIcon size={14} />
                <span>{t.home.trustNoLogin}</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>{t.home.trustOwnNote}</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>{t.home.trustNotSaved}</span>
              </li>
            </ul>
          </div>

          <HomeShowcase />
        </section>

        {/* How it works (3 simple steps) */}
        <Reveal>
          <section className={styles.sectionBlock} aria-labelledby="how-heading">
            <div className={styles.sectionHead}>
              <span className={styles.sectionTag}>{t.home.howEyebrow}</span>
              <h2 id="how-heading" className={styles.h2}>
                {t.home.howTitle}
              </h2>
            </div>
            <ol className={styles.stepsGrid}>
              {t.home.steps.map((step, idx) => (
                <li
                  key={step.num}
                  className={`${styles.stepCard} ${styles[STEP_TONES[idx] || "stepYellow"]}`}
                >
                  <span className={styles.stepNum}>{step.num}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* Visual Showcase 1: Teacher review & upload */}
        <Reveal delayMs={40}>
          <section className={styles.spotlightRow} aria-labelledby="spotlight-review">
            <div className={styles.spotlightMedia}>
              <Image
                src="/images/teacher-studio.webp"
                alt="A Nigerian teacher reviewing colourful visual lesson cards on a laptop beside her lesson notebook"
                width={960}
                height={640}
                sizes="(max-width: 860px) 100vw, 520px"
                className={styles.spotlightImg}
              />
            </div>
            <div className={styles.spotlightCopy}>
              <span className={styles.sectionTag}>{t.home.spotlight1Tag}</span>
              <h2 id="spotlight-review" className={styles.h2}>
                {t.home.spotlight1Title}
              </h2>
              <p className={styles.bodyText}>{t.home.spotlight1Body}</p>
              <Link href="/studio" className={styles.inlineBtn}>
                <span>{t.home.spotlight1Btn}</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </section>
        </Reveal>

        {/* Visual Showcase 2: Present or Print A4 */}
        <Reveal delayMs={60}>
          <section
            className={`${styles.spotlightRow} ${styles.spotlightReverse}`}
            aria-labelledby="spotlight-print"
          >
            <div className={styles.spotlightMedia}>
              <Image
                src="/images/cards-desk.webp"
                alt="Four cleanly printed A4 classroom flashcards with leaf, sun, water droplet and road safety icons laid on a wooden desk"
                width={960}
                height={640}
                sizes="(max-width: 860px) 100vw, 520px"
                className={styles.spotlightImg}
              />
            </div>
            <div className={styles.spotlightCopy}>
              <span className={styles.sectionTag}>{t.home.spotlight2Tag}</span>
              <h2 id="spotlight-print" className={styles.h2}>
                {t.home.spotlight2Title}
              </h2>
              <p className={styles.bodyText}>{t.home.spotlight2Body}</p>
              <Link href="/samples" className={styles.inlineBtn}>
                <span>{t.home.spotlight2Btn}</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </section>
        </Reveal>

        {/* Why not just use a chatbot? */}
        <Reveal delayMs={60}>
          <section className={styles.chatbotSection} aria-labelledby="chatbot-heading">
            <div className={styles.chatbotCard}>
              <div className={styles.chatbotIcon} aria-hidden="true">
                <LayersIcon size={20} />
              </div>
              <div>
                <h2 id="chatbot-heading" className={styles.h2Light}>
                  {t.home.chatbotTitle}
                </h2>
                <p className={styles.chatbotText}>{t.home.chatbotBody}</p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Features list */}
        <Reveal delayMs={80}>
          <section className={styles.sectionBlock} aria-labelledby="features-heading">
            <div className={styles.sectionHead}>
              <span className={styles.sectionTag}>{t.home.featuresEyebrow}</span>
              <h2 id="features-heading" className={styles.h2}>
                {t.home.featuresTitle}
              </h2>
            </div>
            <ul className={styles.featuresGrid}>
              {t.home.featuresList.map((label, idx) => {
                const Icon = FEATURE_ICONS[idx] || LayersIcon;
                return (
                  <li key={idx} className={styles.featureItem}>
                    <span className={styles.featureIcon} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </Reveal>

        {/* Closing Call to Action */}
        <Reveal delayMs={90}>
          <section className={styles.ctaBand} aria-labelledby="closing-cta-heading">
            <div className={styles.ctaBandCopy}>
              <h2 id="closing-cta-heading" className={styles.h2}>
                {t.home.closingTitle}
              </h2>
              <p className={styles.bodyText}>{t.home.closingBody}</p>
            </div>
            <div className={styles.ctaBandActions}>
              <Link href="/studio" className={styles.primaryCta}>
                <span>{t.home.closingPrimary}</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link href="/about" className={styles.secondaryCta}>
                <span>{t.home.closingSecondary}</span>
              </Link>
            </div>
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
