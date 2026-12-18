import React from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeShowcase } from "@/components/HomeShowcase";
import { Reveal } from "@/components/Reveal";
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
import styles from "./home.module.css";

const HOW_IT_WORKS = [
  {
    num: "01",
    title: "Paste or upload your note.",
    desc: "Type or upload a PDF, Word file, PowerPoint, text file, or clear photo of your handwritten note.",
    tone: "stepYellow" as const,
  },
  {
    num: "02",
    title: "Pick class level and a template.",
    desc: "Choose Primary or Secondary class level, subject, and a card or slide style.",
    tone: "stepBlue" as const,
  },
  {
    num: "03",
    title: "Check, present or print.",
    desc: "Edit any line, approve each card, then present full-screen, print on A4, or save slides.",
    tone: "stepPeach" as const,
  },
];

const VERIFIED_FEATURES = [
  { label: "Upload PDF, DOCX, PPTX, TXT or photos", icon: UploadIcon },
  { label: "Built-in or uploaded templates", icon: LayersIcon },
  { label: "Cards checked against your note", icon: ShieldCheckIcon },
  { label: "Edit and approve every card", icon: EditIcon },
  { label: "Present full-screen or print A4", icon: MonitorIcon },
  { label: "Download PowerPoint (.pptx) slides", icon: PrinterIcon },
];

export default function HomePage() {
  return (
    <div className={styles.pageWrap}>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* Hero Overview with Picture & Live Sample Preview */}
        <section className={styles.heroSection} aria-labelledby="home-h1">
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>FOR TEACHERS & CLASSROOMS</span>
            <h1 id="home-h1" className={styles.h1}>
              Turn lesson notes into picture cards.
            </h1>
            <p className={styles.subLine}>
              Paste or upload a note. Get cards to project or print. Pupils need no phone.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/studio"
                className={styles.primaryCta}
                data-tour="home-make-cards"
              >
                <span>Make cards</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link href="/studio?sample=offline" className={styles.secondaryCta}>
                <span>Try offline sample</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>

            <ul className={styles.trustRow} aria-label="Core safeguards">
              <li>
                <CheckIcon size={14} />
                <span>No login needed</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>Uses only your note</span>
              </li>
              <li>
                <CheckIcon size={14} />
                <span>Files are not saved</span>
              </li>
            </ul>
          </div>

          <HomeShowcase />
        </section>

        {/* How it works (3 simple steps) */}
        <Reveal>
          <section className={styles.sectionBlock} aria-labelledby="how-heading">
            <div className={styles.sectionHead}>
              <span className={styles.sectionTag}>SIMPLE WORKFLOW</span>
              <h2 id="how-heading" className={styles.h2}>
                How it works
              </h2>
            </div>
            <ol className={styles.stepsGrid}>
              {HOW_IT_WORKS.map((step) => (
                <li key={step.num} className={`${styles.stepCard} ${styles[step.tone]}`}>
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
              <span className={styles.sectionTag}>TEACHER CHECKED</span>
              <h2 id="spotlight-review" className={styles.h2}>
                Cards built only from your lesson note
              </h2>
              <p className={styles.bodyText}>
                Upload PDF, Word, PowerPoint, text, or a clear photo of your note. Pick a
                template, review the exact quote from your note on every card, edit any wording,
                and tap Approve before class begins.
              </p>
              <Link href="/studio" className={styles.inlineBtn}>
                <span>Open Card Studio</span>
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
              <span className={styles.sectionTag}>PROJECT OR PRINT</span>
              <h2 id="spotlight-print" className={styles.h2}>
                Share on one screen or print on A4 paper
              </h2>
              <p className={styles.bodyText}>
                Use full-screen Present mode on a classroom projector or laptop, print four
                clean cards per A4 page, or download PowerPoint slides so your lesson works even
                when data goes off.
              </p>
              <Link href="/samples" className={styles.inlineBtn}>
                <span>Explore ready samples</span>
                <ArrowRightIcon size={15} />
              </Link>
            </div>
          </section>
        </Reveal>

        {/* Why not just use a chatbot? (Section 24 verbatim copy) */}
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

        {/* Features list (verified working features only) */}
        <Reveal delayMs={80}>
          <section className={styles.sectionBlock} aria-labelledby="features-heading">
            <div className={styles.sectionHead}>
              <span className={styles.sectionTag}>WHAT WORKS TODAY</span>
              <h2 id="features-heading" className={styles.h2}>
                Features
              </h2>
            </div>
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

        {/* Closing Call to Action */}
        <Reveal delayMs={90}>
          <section className={styles.ctaBand} aria-labelledby="closing-cta-heading">
            <div className={styles.ctaBandCopy}>
              <h2 id="closing-cta-heading" className={styles.h2}>
                Ready to turn your next note into cards?
              </h2>
              <p className={styles.bodyText}>
                Start in the Card Studio with your own lesson note or test the offline sample.
              </p>
            </div>
            <div className={styles.ctaBandActions}>
              <Link href="/studio" className={styles.primaryCta}>
                <span>Make cards in Studio</span>
                <ArrowUpRightIcon size={17} />
              </Link>
              <Link href="/about" className={styles.secondaryCta}>
                <span>How cards are checked</span>
              </Link>
            </div>
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
