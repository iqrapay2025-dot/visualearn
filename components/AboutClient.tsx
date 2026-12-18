"use client";

import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { ArrowRightIcon, LayersIcon, ShieldCheckIcon } from "@/components/Icons";
import styles from "../app/about/about.module.css";

export function AboutClient() {
  const { t } = useLanguage();

  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <section className={styles.heroBlock} aria-labelledby="about-h1">
          <span className={styles.watermark} aria-hidden="true">
            ABOUT
          </span>
          <h1 id="about-h1" className={styles.h1}>
            {t.about.h1}
          </h1>
          <p className={styles.lead}>{t.about.lead}</p>
        </section>

        <section className={styles.safeguardsGrid} aria-label="Safety rules">
          {t.about.rules.map((rule, idx) => (
            <Reveal key={rule.num} delayMs={idx * 80}>
              <article className={styles.card}>
                <span className={styles.num}>{rule.num}</span>
                <h2 className={styles.h2}>{rule.title}</h2>
                <p>
                  {rule.bodyBefore}
                  {rule.bold1 ? <strong>{rule.bold1}</strong> : null}
                  {rule.bodyMid || null}
                  {rule.bold2 ? <strong>{rule.bold2}</strong> : null}
                  {rule.bodyAfter || null}
                </p>
              </article>
            </Reveal>
          ))}
        </section>

        <Reveal delayMs={60}>
          <section className={styles.comparisonBox} aria-labelledby="why-not-chat">
            <h2 id="why-not-chat" className={styles.h2}>
              {t.about.chatbotTitle}
            </h2>
            <p className={styles.lead}>{t.about.chatbotBody}</p>
          </section>
        </Reveal>

        <section className={styles.linksRow} aria-label="Subjects and hackathon build">
          <Reveal delayMs={0}>
            <article className={styles.infoPanel}>
              <div className={styles.panelIcon}>
                <LayersIcon size={20} />
                <h2 className={styles.h2}>{t.about.subjectsTitle}</h2>
              </div>
              <p>{t.about.subjectsBody}</p>
            </article>
          </Reveal>

          <Reveal delayMs={90}>
            <article className={styles.infoPanelDark}>
              <div className={styles.panelIconLight}>
                <ShieldCheckIcon size={20} />
                <h2 className={styles.h2Light}>{t.about.hackathonTitle}</h2>
              </div>
              <p className={styles.darkText}>{t.about.hackathonBody}</p>
              <Link href="/studio" className={styles.primaryPill}>
                <span>{t.about.openCardStudio}</span>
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
