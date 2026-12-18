"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CardVisualIcon, CheckIcon } from "@/components/Icons";
import type { CardType } from "@/lib/validate";
import styles from "./HomeShowcase.module.css";

interface PreviewDeck {
  id: string;
  tabLabel: string;
  sampleHref: string;
  subject: string;
  level: string;
  cards: Array<{
    type: CardType;
    badge: string;
    iconKey: string;
    title: string;
    text: string;
    quote: string;
  }>;
}

const PREVIEW_DECKS: PreviewDeck[] = [
  {
    id: "road-safety",
    tabLabel: "Road Safety",
    sampleHref: "/studio?sample=offline",
    subject: "Civic Education",
    level: "Primary 4-6",
    cards: [
      {
        type: "do",
        badge: "DO",
        iconKey: "eye",
        title: "Look Left and Right",
        text: "Look left and right before you cross any road.",
        quote: "Look left and right before crossing.",
      },
      {
        type: "dont",
        badge: "DO NOT",
        iconKey: "road",
        title: "No Playing on Road",
        text: "Keep games in the compound, never on the road.",
        quote: "Do not play on the road.",
      },
    ],
  },
  {
    id: "plants",
    tabLabel: "Plants",
    sampleHref: "/studio?sample=plants",
    subject: "Basic Science",
    level: "Primary 4-6",
    cards: [
      {
        type: "fact",
        badge: "FACT",
        iconKey: "water",
        title: "Roots Take Water",
        text: "Plant roots pull in water from the soil to help the plant grow.",
        quote: "Roots take in water.",
      },
      {
        type: "fact",
        badge: "FACT",
        iconKey: "sun",
        title: "Leaves Use Sunlight",
        text: "Green leaves use sunlight and air to make food for the plant.",
        quote: "Leaves make food using sunlight.",
      },
    ],
  },
  {
    id: "five-pillars",
    tabLabel: "Five Pillars",
    sampleHref: "/studio?sample=five-pillars",
    subject: "Islamic Studies",
    level: "JSS 1-3",
    cards: [
      {
        type: "vocab",
        badge: "WORD",
        iconKey: "book",
        title: "Shahadah & Salah",
        text: "Two of the five pillars of Islam learned in class.",
        quote: "The five pillars of Islam are Shahadah, Salah, Zakah, Sawm and Hajj.",
      },
      {
        type: "step",
        badge: "STEP",
        iconKey: "steps",
        title: "Zakah, Sawm & Hajj",
        text: "Charity, fasting, and pilgrimage complete the five pillars.",
        quote: "The five pillars of Islam are Shahadah, Salah, Zakah, Sawm and Hajj.",
      },
    ],
  },
];

export function HomeShowcase() {
  const [activeId, setActiveId] = useState<string>(PREVIEW_DECKS[0].id);
  const activeDeck =
    PREVIEW_DECKS.find((d) => d.id === activeId) || PREVIEW_DECKS[0];

  return (
    <div className={styles.wrap}>
      <div className={styles.photoFrame}>
        <Image
          src="/images/hero-classroom.webp"
          alt="A Nigerian primary teacher standing beside a projected classroom screen showing colourful lesson picture cards while pupils watch with notebooks"
          width={1200}
          height={800}
          priority
          sizes="(max-width: 900px) 100vw, 560px"
          className={styles.heroImg}
        />
        <div className={styles.photoCaption}>
          <span className={styles.captionDot} aria-hidden="true" />
          <span>One screen for the whole class. Zero pupil phones needed.</span>
        </div>
      </div>

      <div
        className={styles.deckBox}
        aria-label="Interactive sample card preview"
        data-tour="home-preview"
      >
        <div className={styles.deckTop}>
          <span className={styles.deckTitle}>Preview sample cards</span>
          <div className={styles.tabs} role="tablist" aria-label="Sample lesson topics">
            {PREVIEW_DECKS.map((deck) => {
              const selected = deck.id === activeDeck.id;
              return (
                <button
                  key={deck.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(deck.id)}
                  className={`${styles.tabBtn} ${selected ? styles.tabBtnActive : ""}`}
                >
                  {deck.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div key={activeDeck.id} className={styles.cardsPair} role="tabpanel">
          {activeDeck.cards.map((card) => (
            <article key={card.title} className={styles.miniCard}>
              <div className={styles.miniTop}>
                <span className={`${styles.typePill} ${styles[`type_${card.type}`]}`}>
                  {card.badge}
                </span>
                <span className={styles.approvedTag}>
                  <CheckIcon size={12} />
                  <span>Approved</span>
                </span>
              </div>
              <div className={styles.miniBody}>
                <span className={`${styles.iconChip} ${styles[`chip_${card.type}`]}`} aria-hidden="true">
                  <CardVisualIcon
                    type={card.type}
                    title={card.title}
                    iconKey={card.iconKey}
                    size={22}
                  />
                </span>
                <div>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardText}>{card.text}</p>
                </div>
              </div>
              <p className={styles.cardQuote}>From note: &ldquo;{card.quote}&rdquo;</p>
            </article>
          ))}
        </div>

        <div className={styles.deckFooter}>
          <span className={styles.deckMeta}>
            {activeDeck.subject} · {activeDeck.level}
          </span>
          <Link href={activeDeck.sampleHref} className={styles.tryLink}>
            <span>Open in Studio</span>
            <ArrowRightIcon size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
