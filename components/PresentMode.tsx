"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "@/components/LanguageProvider";
import { prefetchSpeech, speakText, stopSpeaking } from "@/lib/ttsClient";
import type { CardType, LessonCard } from "@/lib/validate";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CardVisualIcon,
  VolumeIcon,
} from "@/components/Icons";
import styles from "./PresentMode.module.css";

interface PresentModeProps {
  cards: LessonCard[];
  subject: string;
  level: string;
  onClose: () => void;
}

export function PresentMode({ cards, subject, level, onClose }: PresentModeProps) {
  const { locale, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [voiceState, setVoiceState] = useState<"idle" | "loading" | "playing">("idle");
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const stopCardVoice = useCallback(() => {
    stopSpeaking();
    setVoiceState("idle");
  }, []);

  const goNext = useCallback(() => {
    stopCardVoice();
    setDirection("next");
    setIndex((prev) => (prev + 1 < cards.length ? prev + 1 : prev));
  }, [cards.length, stopCardVoice]);

  const goPrev = useCallback(() => {
    stopCardVoice();
    setDirection("prev");
    setIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  }, [stopCardVoice]);

  const handleClose = useCallback(() => {
    stopCardVoice();
    onClose();
  }, [onClose, stopCardVoice]);

  useEffect(() => {
    dialogRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      stopSpeaking();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goNext, goPrev, handleClose]);

  const card = cards[index];

  // Quietly prefetch the current and next card audio so Read aloud starts immediately
  useEffect(() => {
    const active = cards[index];
    if (active) {
      prefetchSpeech(`${active.title}. ${active.text}`, locale);
    }
    const next = cards[index + 1];
    if (next) {
      prefetchSpeech(`${next.title}. ${next.text}`, locale);
    }
  }, [cards, index, locale]);

  if (!card || typeof document === "undefined") return null;

  const badgeByType: Record<CardType, string> = {
    do: t.studio.badgeDo,
    dont: t.studio.badgeDont,
    fact: t.studio.badgeFact,
    step: t.studio.badgeStep,
    vocab: t.studio.badgeWord,
  };

  return createPortal(
    <div
      ref={dialogRef}
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Present lesson cards"
      tabIndex={-1}
      onTouchStart={(e) => {
        touchStartX.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = endX - touchStartX.current;
        if (diff < -45) goNext();
        if (diff > 45) goPrev();
        touchStartX.current = null;
      }}
    >
      <div className={styles.topBar}>
        <div className={styles.meta}>
          <span className={styles.subject}>{subject}</span>
          <span className={styles.level}>{level}</span>
        </div>
        <div className={styles.topRight}>
          <span className={styles.counter}>
            {t.studio.presentCardPrefix} {index + 1} {t.studio.presentOf} {cards.length}
          </span>
          <button
            type="button"
            onClick={() => {
              if (voiceState !== "idle") {
                stopCardVoice();
                return;
              }
              void speakText({
                text: `${card.title}. ${card.text}`,
                language: locale,
                onLoading: () => setVoiceState("loading"),
                onPlaying: () => setVoiceState("playing"),
                onEnd: () => setVoiceState("idle"),
                onError: () => setVoiceState("idle"),
              });
            }}
            className={`${styles.speakBtn} ${voiceState !== "idle" ? styles.speakBtnActive : ""}`}
          >
            <VolumeIcon size={16} />
            <span>
              {voiceState === "loading"
                ? t.tour.loadingVoice
                : voiceState === "playing"
                  ? t.tour.stopVoice
                  : t.tour.readAloud}
            </span>
          </button>
          <button type="button" onClick={handleClose} className={styles.closeBtn}>
            {t.studio.presentExit}
          </button>
        </div>
      </div>

      <div className={styles.stage}>
        <div
          key={`${card.id}-${index}`}
          className={`${styles.slideCard} ${
            direction === "next" ? styles.slideNext : styles.slidePrev
          }`}
        >
          <div className={styles.slideHeader}>
            <span className={styles.slideBadge}>{badgeByType[card.type]}</span>
            {!card.approved && (
              <span className={styles.unapprovedWarn}>{t.studio.checkBeforeUse}</span>
            )}
          </div>
          <div className={styles.slideIconWrap} aria-hidden="true">
            <CardVisualIcon
              type={card.type}
              title={card.title}
              iconKey={card.emoji}
              size={56}
            />
          </div>
          <h2 className={styles.slideTitle}>{card.title}</h2>
          <p className={styles.slideText}>{card.text}</p>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          className={styles.navBtn}
        >
          <ArrowLeftIcon size={18} />
          <span>{t.studio.presentPrev}</span>
        </button>
        <div className={styles.dots} aria-hidden="true">
          {cards.map((c, i) => (
            <span
              key={c.id}
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          disabled={index === cards.length - 1}
          className={styles.navBtn}
        >
          <span>{t.studio.presentNext}</span>
          <ArrowRightIcon size={18} />
        </button>
      </div>
    </div>,
    document.body
  );
}
