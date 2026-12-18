import React from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CheckIcon,
  EditIcon,
  EyeIcon,
  LeafIcon,
  MonitorIcon,
  PrinterIcon,
  RoadIcon,
  ShieldCheckIcon,
  XCircleIcon,
} from "@/components/Icons";
import styles from "./home.module.css";

const STRIP_ITEMS = [
  "Only uses what you wrote",
  "You check every card first",
  "Big text for one screen",
  "4 cards per A4 page",
  "Works without internet",
  "No student phones needed",
];

export default function HomePage() {
  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* Hero Section: Clean canvas (no vertical grid lines) */}
        <section className={styles.heroSection} aria-labelledby="home-h1">
          <div className={styles.heroContainer}>
            <div className={styles.heroLeft}>
              <h1 id="home-h1" className={styles.h1}>
                Turn Your Lesson Note Into{" "}
                <span className={styles.h1Line}>
                  Picture Cards{" "}
                  <span className={styles.inlinePill}>13+ School Subjects</span>
                </span>
              </h1>

              <p className={styles.heroSub}>
                Paste what you want to teach. Get simple cards you can check, show on one
                screen, or print on A4 paper. Students do not need phones.
              </p>

              <div className={styles.heroCtas}>
                <Link href="/studio" className={styles.btnDark}>
                  <span>Open Studio</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href="/studio?sample=offline" className={styles.btnHairline}>
                  <span>Try sample</span>
                  <ArrowUpRightIcon size={16} />
                </Link>
              </div>

              <div className={styles.heroStatRow}>
                <div className={styles.heroDots} aria-hidden="true">
                  <span className={styles.dotNavy}>
                    <EyeIcon size={15} />
                  </span>
                  <span className={styles.dotYellow}>
                    <LeafIcon size={15} />
                  </span>
                  <span className={styles.dotOrange}>
                    <BookOpenIcon size={15} />
                  </span>
                </div>
                <div>
                  <div className={styles.statBig}>4 to 8 Cards</div>
                  <p className={styles.statSub}>
                    Every card uses only facts from your note, checked by you before class.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.heroRight}>
              <div className={styles.heroArtStage} aria-hidden="true">
                <div className={styles.peachBackdrop}>
                  <div className={styles.cardFan}>
                    <div className={`${styles.fanCard} ${styles.fanYellow}`}>
                      <span className={styles.fanTag}>FACT</span>
                      <span className={styles.fanIconWrap}>
                        <LeafIcon size={26} />
                      </span>
                      <strong>Roots Take Water</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanSoft}`}>
                      <span className={styles.fanTag}>STEP</span>
                      <span className={styles.fanIconWrap}>
                        <EyeIcon size={26} />
                      </span>
                      <strong>Look Left &amp; Right</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanOrange}`}>
                      <span className={styles.fanTag}>DO</span>
                      <span className={styles.fanIconWrap}>
                        <RoadIcon size={26} />
                      </span>
                      <strong>Use Zebra Crossing</strong>
                    </div>
                    <div className={`${styles.fanCard} ${styles.fanNavy}`}>
                      <span className={styles.fanTagLight}>DO NOT</span>
                      <span className={styles.fanIconWrapLight}>
                        <XCircleIcon size={26} />
                      </span>
                      <strong>Play on Road</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Clean 1px-bordered horizontal strip (no sparkles) */}
        <section className={styles.stripSection} aria-label="Classroom benefits">
          <div className={styles.stripInner}>
            {STRIP_ITEMS.map((item, i) => (
              <React.Fragment key={item}>
                <span className={styles.stripItem}>{item}</span>
                {i < STRIP_ITEMS.length - 1 && (
                  <span className={styles.stripDot} aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* Bento Features Section */}
        <section className={styles.featuresSection} aria-labelledby="features-h2">
          <Reveal>
            <div className={styles.watermarkHeader}>
              <span className={styles.watermark} aria-hidden="true">
                FEATURES
              </span>
              <div className={styles.splitHeader}>
                <h2 id="features-h2" className={styles.h2}>
                  Everything a teacher needs before class
                </h2>
                <p className={styles.splitDesc}>
                  No hard AI words to learn. Just paste your note, check the cards, and
                  teach.
                </p>
              </div>
            </div>
          </Reveal>

          <div className={styles.bentoWrap}>
            {/* Row 1: Two tall pastel cards */}
            <div className={styles.bentoRowTwo}>
              <Reveal delayMs={0}>
                <article className={`${styles.bentoTile} ${styles.tileYellow}`}>
                  <span className={styles.tileIcon} aria-hidden="true">
                    <ShieldCheckIcon size={18} />
                  </span>
                  <h3 className={styles.tileTitle}>
                    Uses only what is in your note
                  </h3>
                  <p className={styles.tileBody}>
                    Each card copies a short line from your own note. If the AI tries to add
                    outside facts, the server removes it automatically.
                  </p>

                  <div className={styles.tileVisualCards} aria-hidden="true">
                    <div className={styles.mockDarkCard}>
                      <span className={styles.mockLabel}>FROM YOUR NOTE</span>
                      <strong>&ldquo;Use the zebra crossing.&rdquo;</strong>
                      <span>Found word-for-word in note</span>
                    </div>
                    <div className={styles.mockLightCard}>
                      <span className={styles.mockFlatIcon}>
                        <RoadIcon size={22} />
                      </span>
                      <strong>Use zebra crossing</strong>
                      <span>Civic Education · Primary 4-6</span>
                    </div>
                  </div>
                </article>
              </Reveal>

              <Reveal delayMs={90}>
                <article className={`${styles.bentoTile} ${styles.tileBlue}`}>
                  <span className={styles.tileIcon} aria-hidden="true">
                    <EditIcon size={18} />
                  </span>
                  <h3 className={styles.tileTitle}>
                    You edit and approve every card
                  </h3>
                  <p className={styles.tileBody}>
                    Every card shows &ldquo;Check before use&rdquo; until you fix any word
                    you want and tap Approved.
                  </p>

                  <div className={styles.tileStatusMock} aria-hidden="true">
                    <div className={styles.mockStatusHeader}>
                      <span className={styles.mockPillActive}>Approved</span>
                      <span className={styles.mockPillMuted}>Check before use</span>
                    </div>
                    <div className={styles.mockBigNum}>4 of 4 Cards Ready</div>
                    <div className={styles.mockBars}>
                      <span style={{ height: "44%" }} />
                      <span style={{ height: "68%" }} />
                      <span style={{ height: "54%" }} />
                      <span style={{ height: "86%" }} />
                      <span style={{ height: "100%" }} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>

            {/* Row 2: Full-width horizontal pastel banner */}
            <Reveal delayMs={60}>
              <article className={`${styles.bentoWide} ${styles.tilePeach}`}>
                <div className={styles.bentoWideLeft}>
                  <span className={styles.tileIcon} aria-hidden="true">
                    <MonitorIcon size={18} />
                  </span>
                  <h3 className={styles.tileTitle}>
                    Show on one big screen or print on A4 paper
                  </h3>
                  <p className={styles.tileBody}>
                    Turn on Present mode to show one big card at a time on a laptop or
                    projector, or print 4 clean cards on one A4 sheet.
                  </p>
                </div>
                <div className={styles.bentoWideVisual} aria-hidden="true">
                  <div className={styles.wideSlideCard}>
                    <span className={styles.wideSlideTag}>BIG SCREEN MODE</span>
                    <strong className={styles.wideSlideHeading}>
                      <EyeIcon size={18} />
                      <span>Look Before Crossing</span>
                    </strong>
                    <span>Use arrow keys or swipe left and right</span>
                  </div>
                  <div className={styles.widePrintMini}>
                    <span>A4 · 1</span>
                    <span>A4 · 2</span>
                    <span>A4 · 3</span>
                    <span>A4 · 4</span>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Row 3: Three compact colour cards */}
            <div className={styles.bentoRowThree}>
              <Reveal delayMs={0}>
                <article className={`${styles.bentoSmall} ${styles.tileSoftYellow}`}>
                  <h3 className={styles.smallTitle}>Works for any subject</h3>
                  <p className={styles.smallBody}>
                    Pick from 13 Nigerian school subjects plus Other, from Primary 1 to SSS 3.
                  </p>
                  <div className={styles.subjectChips} aria-hidden="true">
                    <span>Civic Ed</span>
                    <span>Basic Science</span>
                    <span>Maths</span>
                    <span>Islamic Studies</span>
                  </div>
                </article>
              </Reveal>

              <Reveal delayMs={80}>
                <article className={`${styles.bentoSmall} ${styles.tileOrange}`}>
                  <h3 className={styles.smallTitle}>Students need no phones</h3>
                  <p className={styles.smallBody}>
                    One teacher phone or laptop is enough for the whole class—no student
                    sign-in.
                  </p>
                  <div className={styles.orangeInnerCard} aria-hidden="true">
                    <span>Teacher review</span>
                    <strong className={styles.inlineCheck}>
                      <CheckIcon size={14} />
                      <span>Approved</span>
                    </strong>
                  </div>
                </article>
              </Reveal>

              <Reveal delayMs={160}>
                <article className={`${styles.bentoSmall} ${styles.tileNavy}`}>
                  <h3 className={styles.smallTitleLight}>
                    Works even without internet
                  </h3>
                  <p className={styles.smallBodyLight}>
                    Tap Load sample anytime to test cards, Present mode, and A4 print
                    offline.
                  </p>
                  <Link href="/studio?sample=offline" className={styles.whitePillBtn}>
                    <span>Try offline sample</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Centered About & Ribbon Showcase */}
        <section className={styles.aboutBand} aria-labelledby="about-h2">
          <Reveal>
            <div className={styles.watermarkCenter}>
              <span className={styles.watermark} aria-hidden="true">
                ABOUT
              </span>
              <h2 id="about-h2" className={styles.h2Center}>
                Simple for teachers, safe for students
              </h2>
              <p className={styles.centerLead}>
                VisualLearn saves teachers prep time while making sure every card matches
                what the teacher wrote.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80} className={styles.ribbonReveal}>
            <div className={styles.ribbonStage}>
              <div className={styles.uprightFan} aria-hidden="true">
                <div className={`${styles.upCard} ${styles.upYellow}`}>
                  <EyeIcon size={24} />
                  <strong>Look left &amp; right</strong>
                </div>
                <div className={`${styles.upCard} ${styles.upBlue}`}>
                  <RoadIcon size={24} />
                  <strong>Zebra crossing</strong>
                </div>
                <div className={`${styles.upCard} ${styles.upWhite}`}>
                  <LeafIcon size={24} />
                  <strong>Roots take water</strong>
                </div>
                <div className={`${styles.upCard} ${styles.upOrange}`}>
                  <ShieldCheckIcon size={24} />
                  <strong>Bright clothes</strong>
                </div>
              </div>
              <div className={styles.orangeRibbon}>
                <span>Checked against your note</span>
                <span aria-hidden="true">·</span>
                <span>Teacher approves first</span>
                <span aria-hidden="true">·</span>
                <span>Built at Kwara AI Summit 2.0 Hackathon</span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120} className={styles.metricsReveal}>
            <div className={styles.metricsRow}>
              <div className={styles.metricItem}>
                <div className={styles.metricNum}>13+</div>
                <p className={styles.metricLabel}>School subjects (plus Other)</p>
              </div>
              <div className={styles.metricItem}>
                <div className={styles.metricNum}>&lt; 10s</div>
                <p className={styles.metricLabel}>From your note to ready cards</p>
              </div>
              <div className={styles.metricItem}>
                <div className={styles.metricNum}>100%</div>
                <p className={styles.metricLabel}>Checked against your note</p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Bottom 3-Column Steps Section */}
        <section className={styles.modesSection} aria-labelledby="modes-h2">
          <Reveal>
            <div className={styles.modesTop}>
              <div>
                <h2 id="modes-h2" className={styles.h2}>
                  Three easy steps before class
                </h2>
                <p className={styles.modesSub}>
                  Free to use, no account needed, and built for real Nigerian classrooms.
                </p>
              </div>
              <div className={styles.dashedChecklist}>
                <span className={styles.checkRow}>
                  <CheckCircleIcon size={16} /> No student phones needed
                </span>
                <span className={styles.checkRow}>
                  <CheckCircleIcon size={16} /> No sign-up or password
                </span>
                <span className={styles.checkRow}>
                  <CheckCircleIcon size={16} /> Offline sample ready
                </span>
                <span className={styles.checkRow}>
                  <CheckCircleIcon size={16} /> Free to use
                </span>
              </div>
            </div>
          </Reveal>

          <div className={styles.modesGrid}>
            <Reveal delayMs={0}>
              <article className={styles.modeCard}>
                <div className={styles.modeTopIcon}>
                  <EditIcon size={18} />
                  <span>Step 01</span>
                </div>
                <h3 className={styles.modeTitle}>Paste or upload note</h3>
                <p className={styles.modeDesc}>
                  Paste your lesson note or pick a <code>.txt</code> file, choose your class
                  level and subject, and tap Make cards.
                </p>
                <Link href="/studio" className={styles.modeBtn}>
                  <span>Open Studio</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </article>
            </Reveal>

            <Reveal delayMs={80}>
              <article className={styles.modeCard}>
                <div className={styles.modeTopIcon}>
                  <MonitorIcon size={18} />
                  <span>Step 02</span>
                </div>
                <h3 className={styles.modeTitle}>Check and show in class</h3>
                <p className={styles.modeDesc}>
                  Edit any card if needed, tap Approved, then tap Present to show big cards
                  one by one on your screen.
                </p>
                <Link href="/samples" className={styles.modeBtn}>
                  <span>See sample lessons</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </article>
            </Reveal>

            <Reveal delayMs={160}>
              <article className={styles.modeCard}>
                <div className={styles.modeTopIcon}>
                  <PrinterIcon size={18} />
                  <span>Step 03</span>
                </div>
                <h3 className={styles.modeTitle}>Print on A4 paper</h3>
                <p className={styles.modeDesc}>
                  Tap Print cards to print 4 clean cards on each A4 page with no buttons or
                  extra clutter.
                </p>
                <Link href="/about" className={styles.modeBtnOutline}>
                  <span>How we keep it safe</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </article>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
