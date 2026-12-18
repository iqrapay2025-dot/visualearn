import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./home.module.css";

const BENEFITS = [
  "Source-Checked Quotes",
  "Teacher Approval Gate",
  "40px+ Projector Mode",
  "A4 4-Up Print Ready",
  "Works Offline",
  "No Pupil Phones Needed",
];

export default function HomePage() {
  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* Hero Section */}
        <section className={styles.heroSection} aria-labelledby="home-h1">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.pillBadge}>
                AI-POWERED · CLASSROOM CARD MAKER
              </span>
              <h1 id="home-h1" className={styles.h1}>
                Turn Lesson Notes Into{" "}
                <span className={styles.h1Accent}>Picture Cards</span>
              </h1>
              <p className={styles.heroSub}>
                Paste any Nigerian classroom lesson note and get clear, source-checked cards
                you can edit, approve, project on one screen, or print on A4—no pupil phones
                needed.
              </p>
              <div className={styles.heroCtas}>
                <Link href="/studio" className={styles.primaryCta}>
                  Make cards free
                </Link>
                <Link href="/studio?sample=offline" className={styles.secondaryCta}>
                  Try offline sample
                </Link>
              </div>
              <p className={styles.heroMicro}>
                Built for weak internet · 14 NERDC subjects · Teacher reviews every card
              </p>
            </div>

            {/* Layered Floating Card Deck Showcase */}
            <div className={styles.heroVisual} aria-hidden="true">
              <div className={`${styles.floatCard} ${styles.floatCardBackLeft}`}>
                <div className={styles.floatBandNavy}>FACT · BASIC SCIENCE</div>
                <div className={styles.floatEmoji}>🌱</div>
                <div className={styles.floatTitle}>What Plants Need</div>
                <p className={styles.floatBody}>
                  Plants need water, sunlight, and air to grow well.
                </p>
                <span className={styles.floatPillApproved}>Approved ✓</span>
              </div>

              <div className={`${styles.floatCard} ${styles.floatCardBackRight}`}>
                <div className={styles.floatBandOrange}>DON&apos;T · CIVIC ED</div>
                <div className={styles.floatEmoji}>🚫</div>
                <div className={styles.floatTitle}>No Playing on Road</div>
                <p className={styles.floatBody}>
                  Do not play games on or near the road.
                </p>
                <span className={styles.floatPillDraft}>Check before use</span>
              </div>

              <div className={`${styles.floatCard} ${styles.floatCardFront}`}>
                <div className={styles.floatBandYellow}>STEP · ROAD SAFETY</div>
                <div className={styles.floatEmoji}>👀</div>
                <div className={styles.floatTitle}>Look Before Crossing</div>
                <p className={styles.floatBody}>
                  Look left and right before you cross any road.
                </p>
                <div className={styles.floatQuote}>
                  From note: &ldquo;Look left and right before crossing.&rdquo;
                </div>
                <span className={styles.floatPillApproved}>Approved ✓</span>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Strip */}
        <section className={styles.stripSection} aria-label="Classroom highlights">
          <div className={styles.stripTrack}>
            {BENEFITS.map((item) => (
              <span key={item} className={styles.stripChip}>
                ✦ {item}
              </span>
            ))}
          </div>
        </section>

        {/* Numbered 001-004 Bento Features */}
        <section className={styles.bentoSection} aria-labelledby="features-heading">
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="features-heading" className={styles.h2}>
                Smart Features That{" "}
                <span className={styles.h2Soft}>Help Teachers Teach</span>
              </h2>
            </div>
            <div className={styles.sectionAside}>
              <p>
                Designed around real Nigerian classrooms: fast generation, strict note
                grounding, and zero prompting skills needed.
              </p>
              <Link href="/samples" className={styles.asideBtn}>
                Explore samples →
              </Link>
            </div>
          </div>

          <div className={styles.bentoGrid}>
            <article className={`${styles.bentoCard} ${styles.bentoYellow}`}>
              <span className={styles.bentoNum}>001</span>
              <h3 className={styles.bentoTitle}>Grounded strictly in your note</h3>
              <p className={styles.bentoDesc}>
                Every card must carry a verbatim quote from your lesson note. Any outside
                fact is automatically dropped on the server.
              </p>
              <div className={styles.miniMock}>
                <span className={styles.miniQuote}>
                  &ldquo;Use the zebra crossing.&rdquo;
                </span>
                <span className={styles.miniVerified}>✓ Matched in note</span>
              </div>
            </article>

            <article className={`${styles.bentoCard} ${styles.bentoOrange}`}>
              <span className={styles.bentoNum}>002</span>
              <h3 className={styles.bentoTitle}>Teacher edits and approves first</h3>
              <p className={styles.bentoDesc}>
                Cards stay marked &ldquo;Check before use&rdquo; until you edit the wording
                or tap Approved before showing pupils.
              </p>
              <div className={styles.miniMock}>
                <span className={styles.miniStatusDraft}>Check before use</span>
                <span aria-hidden="true">→</span>
                <span className={styles.miniStatusOk}>Approved ✓</span>
              </div>
            </article>

            <article className={`${styles.bentoCard} ${styles.bentoNavy}`}>
              <span className={styles.bentoNum}>003</span>
              <h3 className={styles.bentoTitle}>40px+ Classroom Present mode</h3>
              <p className={styles.bentoDesc}>
                Project one giant, high-contrast card at a time on a laptop, TV, or
                projector—navigate with arrow keys or swipe.
              </p>
              <div className={styles.miniProjector}>
                <span>👀 Look Before Crossing</span>
                <span className={styles.miniProjCounter}>1 / 4</span>
              </div>
            </article>

            <article className={`${styles.bentoCard} ${styles.bentoWhite}`}>
              <span className={styles.bentoNum}>004</span>
              <h3 className={styles.bentoTitle}>Clean A4 print &amp; offline sample</h3>
              <p className={styles.bentoDesc}>
                Print 4 cards per A4 sheet with zero browser clutter, and test the full
                workflow anytime with our offline sample.
              </p>
              <div className={styles.miniPrintGrid}>
                <span>Card 1</span>
                <span>Card 2</span>
                <span>Card 3</span>
                <span>Card 4</span>
              </div>
            </article>
          </div>
        </section>

        {/* Deep Navy Showcase Band */}
        <section className={styles.navyShowcase} aria-labelledby="workflow-heading">
          <div className={styles.navyInner}>
            <div className={styles.navyLeft}>
              <span className={styles.navyPill}>3-STEP WORKFLOW</span>
              <h2 id="workflow-heading" className={styles.navyH2}>
                Ready for Class in Under a Minute
              </h2>
              <p className={styles.navyLead}>
                Skip complicated AI chat prompts. VisualLearn turns your exact scheme-of-work
                note into a consistent classroom format.
              </p>
              <ol className={styles.stepList}>
                <li>
                  <strong>1. Pick class &amp; paste note</strong> — choose Primary 1–3 up to
                  SSS 1–3 and paste or upload a <code>.txt</code> note.
                </li>
                <li>
                  <strong>2. Review &amp; approve</strong> — edit any card inline and confirm
                  the quoted source phrase.
                </li>
                <li>
                  <strong>3. Present or print</strong> — project full-screen or print 4-up A4
                  cards for your class.
                </li>
              </ol>
            </div>

            <div className={styles.navyRight}>
              <div className={styles.showcasePreview}>
                <div className={styles.previewTop}>
                  <span>Civic Education · Primary 4-6</span>
                  <span className={styles.previewTag}>4 of 4 Approved</span>
                </div>
                <div className={styles.previewCards}>
                  <div className={styles.previewMiniCard}>
                    <span>👀</span>
                    <strong>Look before crossing</strong>
                  </div>
                  <div className={styles.previewMiniCard}>
                    <span>🦓</span>
                    <strong>Use zebra crossing</strong>
                  </div>
                  <div className={styles.previewMiniCard}>
                    <span>🚫</span>
                    <strong>Never play on road</strong>
                  </div>
                  <div className={styles.previewMiniCard}>
                    <span>🦺</span>
                    <strong>Wear bright clothes</strong>
                  </div>
                </div>
                <Link href="/studio" className={styles.previewBtn}>
                  Open Card Studio →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className={styles.bottomCta} aria-labelledby="cta-heading">
          <h2 id="cta-heading" className={styles.h2}>
            Try VisualLearn with your own lesson note
          </h2>
          <p className={styles.ctaSub}>
            No sign-up, no pupil data collected, and completely free to test.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/studio" className={styles.primaryCta}>
              Launch Card Studio
            </Link>
            <Link href="/about" className={styles.outlineCta}>
              Read Safety &amp; Design
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
