import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "./home.module.css";

const STRIP_ITEMS = [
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
        {/* Hero Section (Swiss vertical hairline grid + asymmetric editorial composition) */}
        <section className={styles.heroSection} aria-labelledby="home-h1">
          <div className={styles.heroContainer}>
            <div className={styles.heroLeft}>
              <h1 id="home-h1" className={styles.h1}>
                Turn Any Lesson Note Into Visual{" "}
                <span className={styles.h1Line}>
                  Picture Cards{" "}
                  <span className={styles.inlinePill}>14 NERDC Subjects</span>
                </span>
              </h1>

              <div className={styles.heroCtas}>
                <Link href="/studio" className={styles.btnDark}>
                  Open Studio <span aria-hidden="true">→</span>
                </Link>
                <Link href="/studio?sample=offline" className={styles.btnHairline}>
                  Try sample <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <div className={styles.heroStatRow}>
                <div className={styles.heroDots} aria-hidden="true">
                  <span className={styles.dotNavy}>👀</span>
                  <span className={styles.dotYellow}>🌱</span>
                  <span className={styles.dotOrange}>🕌</span>
                </div>
                <div>
                  <div className={styles.statBig}>4–8 Cards</div>
                  <p className={styles.statSub}>
                    Grounded strictly in your note and reviewed by you before class.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.heroRight}>
              <p className={styles.heroIntro}>
                Built for Nigerian primary and secondary classrooms—paste a note once,
                review every card, and project on one screen or print on A4.
              </p>

              <div className={styles.heroArtStage} aria-hidden="true">
                {/* Subtle curved dashed accent & sparkles */}
                <svg
                  className={styles.heroSwoosh}
                  viewBox="0 0 120 90"
                  fill="none"
                >
                  <path
                    d="M8 72 C 42 86, 56 32, 96 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx="98" cy="23" r="4" fill="#EC664B" />
                </svg>

                <div className={styles.peachBackdrop}>
                  <div className={styles.cardFan}>
                    <div className={`${styles.fanCard} ${styles.fanYellow}`}>
                      <span className={styles.fanTag}>FACT</span>
                      <span className={styles.fanEmoji}>🌱</span>
                      <strong>Roots Take Water</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanSoft}`}>
                      <span className={styles.fanTag}>STEP</span>
                      <span className={styles.fanEmoji}>👀</span>
                      <strong>Look Left &amp; Right</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanOrange}`}>
                      <span className={styles.fanTag}>DO</span>
                      <span className={styles.fanEmoji}>🦓</span>
                      <strong>Zebra Crossing</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanNavy}`}>
                      <span className={styles.fanTagLight}>DON&apos;T</span>
                      <span className={styles.fanEmoji}>🚫</span>
                      <strong>Play on Road</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Crisp 1px-bordered horizontal strip */}
        <section className={styles.stripSection} aria-label="Classroom highlights">
          <div className={styles.stripInner}>
            {STRIP_ITEMS.map((item, i) => (
              <React.Fragment key={item}>
                <span className={styles.stripItem}>{item}</span>
                {i < STRIP_ITEMS.length - 1 && (
                  <span className={styles.stripStar} aria-hidden="true">
                    ✦
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Bento Features Section (2 + 1 + 3 Finex Grid) */}
        <section className={styles.featuresSection} aria-labelledby="features-h2">
          <div className={styles.watermarkHeader}>
            <span className={styles.watermark} aria-hidden="true">
              FEATURES
            </span>
            <div className={styles.splitHeader}>
              <h2 id="features-h2" className={styles.h2}>
                Feel the best workflow for classroom notes
              </h2>
              <p className={styles.splitDesc}>
                Empower teachers to turn any scheme-of-work note into verified,
                projector-ready picture cards in seconds.
              </p>
            </div>
          </div>

          <div className={styles.bentoWrap}>
            {/* Row 1: Two large pastel cards */}
            <div className={styles.bentoRowTwo}>
              <article className={`${styles.bentoTile} ${styles.tileYellow}`}>
                <span className={styles.tileIcon} aria-hidden="true">
                  ✓
                </span>
                <h3 className={styles.tileTitle}>
                  Source-checked cards from your note
                </h3>
                <p className={styles.tileBody}>
                  Every card copies a short phrase from your text as{" "}
                  <code>source_quote</code>. Anything outside your note is dropped before
                  reaching your screen.
                </p>

                <div className={styles.tileVisualCards} aria-hidden="true">
                  <div className={styles.mockDarkCard}>
                    <span className={styles.mockLabel}>VERIFIED QUOTE</span>
                    <strong>&ldquo;Use the zebra crossing.&rdquo;</strong>
                    <span>Matched in teacher&apos;s note</span>
                  </div>
                  <div className={styles.mockLightCard}>
                    <span className={styles.mockEmoji}>🦓</span>
                    <strong>Use zebra crossing</strong>
                    <span>Civic Education · Primary 4-6</span>
                  </div>
                </div>
              </article>

              <article className={`${styles.bentoTile} ${styles.tileBlue}`}>
                <span className={styles.tileIcon} aria-hidden="true">
                  ✎
                </span>
                <h3 className={styles.tileTitle}>
                  Teacher edits and approves every card
                </h3>
                <p className={styles.tileBody}>
                  Every card starts as &ldquo;Check before use&rdquo; so you stay in control
                  of wording, icons, and classroom accuracy before pupils see anything.
                </p>

                <div className={styles.tileStatusMock} aria-hidden="true">
                  <div className={styles.mockStatusHeader}>
                    <span className={styles.mockPillActive}>Approved ✓</span>
                    <span className={styles.mockPillMuted}>Check before use</span>
                  </div>
                  <div className={styles.mockBigNum}>4 of 4 Cards</div>
                  <div className={styles.mockBars}>
                    <span style={{ height: "44%" }} />
                    <span style={{ height: "68%" }} />
                    <span style={{ height: "54%" }} />
                    <span style={{ height: "86%" }} />
                    <span style={{ height: "100%" }} />
                  </div>
                </div>
              </article>
            </div>

            {/* Row 2: Full-width horizontal pastel banner */}
            <article className={`${styles.bentoWide} ${styles.tilePeach}`}>
              <div className={styles.bentoWideLeft}>
                <span className={styles.tileIcon} aria-hidden="true">
                  ⎙
                </span>
                <h3 className={styles.tileTitle}>
                  Project full-screen or print on A4 paper
                </h3>
                <p className={styles.tileBody}>
                  Switch to 40px+ Present mode for one shared projector or laptop, or print
                  clean 4-up A4 sheets with zero browser clutter.
                </p>
              </div>
              <div className={styles.bentoWideVisual} aria-hidden="true">
                <div className={styles.wideSlideCard}>
                  <span className={styles.wideSlideTag}>PRESENT MODE · 40PX+</span>
                  <strong>👀 Look Before Crossing</strong>
                  <span>Arrow keys or swipe to advance</span>
                </div>
                <div className={styles.widePrintMini}>
                  <span>A4 · 1</span>
                  <span>A4 · 2</span>
                  <span>A4 · 3</span>
                  <span>A4 · 4</span>
                </div>
              </div>
            </article>

            {/* Row 3: Three compact colour cards */}
            <div className={styles.bentoRowThree}>
              <article className={`${styles.bentoSmall} ${styles.tileSoftYellow}`}>
                <h3 className={styles.smallTitle}>14 NERDC subjects ready</h3>
                <p className={styles.smallBody}>
                  From Primary 1–3 to SSS 1–3, using your own scheme of work.
                </p>
                <div className={styles.subjectChips} aria-hidden="true">
                  <span>Civic Ed</span>
                  <span>Basic Science</span>
                  <span>Maths</span>
                  <span>Islamic Studies</span>
                </div>
              </article>

              <article className={`${styles.bentoSmall} ${styles.tileOrange}`}>
                <h3 className={styles.smallTitle}>Zero pupil phones needed</h3>
                <p className={styles.smallBody}>
                  One teacher device serves the entire classroom—no student logins.
                </p>
                <div className={styles.orangeInnerCard} aria-hidden="true">
                  <span>Teacher check</span>
                  <strong>Approved ✓</strong>
                </div>
              </article>

              <article className={`${styles.bentoSmall} ${styles.tileNavy}`}>
                <h3 className={styles.smallTitleLight}>
                  Test our offline sample anytime
                </h3>
                <p className={styles.smallBodyLight}>
                  No Wi-Fi at the board? Load pre-verified Road Safety cards in one click.
                </p>
                <Link href="/studio?sample=offline" className={styles.whitePillBtn}>
                  Load sample <span aria-hidden="true">→</span>
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Centered About & Ribbon Showcase (Finex Middle Band) */}
        <section className={styles.aboutBand} aria-labelledby="about-h2">
          <div className={styles.watermarkCenter}>
            <span className={styles.watermark} aria-hidden="true">
              ABOUT
            </span>
            <h2 id="about-h2" className={styles.h2Center}>
              Get To Know More About VisualLearn
            </h2>
            <p className={styles.centerLead}>
              Designed to save teachers prep time while keeping every classroom card
              strictly faithful to the teacher&apos;s own lesson note.
            </p>
          </div>

          <div className={styles.ribbonStage}>
            <div className={styles.uprightFan} aria-hidden="true">
              <div className={`${styles.upCard} ${styles.upYellow}`}>
                <span>👀</span>
                <strong>Look left &amp; right</strong>
              </div>
              <div className={`${styles.upCard} ${styles.upBlue}`}>
                <span>🦓</span>
                <strong>Zebra crossing</strong>
              </div>
              <div className={`${styles.upCard} ${styles.upWhite}`}>
                <span>🌱</span>
                <strong>Roots take water</strong>
              </div>
              <div className={`${styles.upCard} ${styles.upOrange}`}>
                <span>🦺</span>
                <strong>Bright clothes</strong>
              </div>
            </div>
            <div className={styles.orangeRibbon}>
              <span>Source-Checked Cards</span>
              <span aria-hidden="true">·</span>
              <span>Teacher Approved</span>
              <span aria-hidden="true">·</span>
              <span>Built at Kwara AI Summit 2.0 Hackathon</span>
            </div>
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <div className={styles.metricNum}>14</div>
              <p className={styles.metricLabel}>NERDC subjects supported</p>
            </div>
            <div className={styles.metricItem}>
              <div className={styles.metricNum}>&lt; 10s</div>
              <p className={styles.metricLabel}>Note to illustrated cards</p>
            </div>
            <div className={styles.metricItem}>
              <div className={styles.metricNum}>100%</div>
              <p className={styles.metricLabel}>Source-quote verified</p>
            </div>
          </div>
        </section>

        {/* Bottom 3-Column Editorial Strip (Finex Bottom Row) */}
        <section className={styles.modesSection} aria-labelledby="modes-h2">
          <div className={styles.modesTop}>
            <div>
              <h2 id="modes-h2" className={styles.h2}>
                Ready to use in every classroom
              </h2>
              <p className={styles.modesSub}>
                Start free with no sign-up, sample notes ready, and offline fallback built
                in.
              </p>
            </div>
            <div className={styles.dashedChecklist}>
              <span>✓ No pupil phones needed</span>
              <span>✓ No accounts or logins</span>
              <span>✓ Works offline via sample</span>
              <span>✓ Free-tier friendly</span>
            </div>
          </div>

          <div className={styles.modesGrid}>
            <article className={styles.modeCard}>
              <div className={styles.modeLabel}>Step 01</div>
              <h3 className={styles.modeTitle}>Paste or Upload</h3>
              <p className={styles.modeDesc}>
                Paste your lesson note or upload a <code>.txt</code> file, then pick class
                level and subject.
              </p>
              <Link href="/studio" className={styles.modeBtn}>
                Open Studio <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={styles.modeCard}>
              <div className={styles.modeLabel}>Step 02</div>
              <h3 className={styles.modeTitle}>Review &amp; Present</h3>
              <p className={styles.modeDesc}>
                Edit any card inline, tap Approved, and launch 40px+ full-screen Present
                mode.
              </p>
              <Link href="/samples" className={styles.modeBtn}>
                View Samples <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className={styles.modeCard}>
              <div className={styles.modeLabel}>Step 03</div>
              <h3 className={styles.modeTitle}>Print on A4</h3>
              <p className={styles.modeDesc}>
                Print clean 4-cards-per-page A4 handouts with zero browser chrome.
              </p>
              <Link href="/about" className={styles.modeBtnOutline}>
                Safety &amp; Docs <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
