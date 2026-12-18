"use client";

import React, { useState } from "react";
import { CARD_TYPES, type CardType, type LessonCard } from "@/lib/validate";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  cards: LessonCard[];
  generationKey: number;
  onUpdateCard: (id: string, patch: Partial<LessonCard>) => void;
  onToggleApprove: (id: string) => void;
}

const TYPE_LABELS: Record<CardType, string> = {
  do: "Do",
  dont: "Don't",
  fact: "Fact",
  step: "Step",
  vocab: "Word",
};

export function CardGrid({
  cards,
  generationKey,
  onUpdateCard,
  onToggleApprove,
}: CardGridProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftType, setDraftType] = useState<CardType>("fact");
  const [draftEmoji, setDraftEmoji] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftText, setDraftText] = useState("");

  function startEdit(card: LessonCard) {
    setEditingId(card.id);
    setDraftType(card.type);
    setDraftEmoji(card.emoji);
    setDraftTitle(card.title);
    setDraftText(card.text);
  }

  function saveEdit(id: string) {
    onUpdateCard(id, {
      type: draftType,
      emoji: draftEmoji.trim() || "📘",
      title: draftTitle.trim() || "Lesson point",
      text: draftText.trim() || "Check your lesson note.",
    });
    setEditingId(null);
  }

  return (
    <div key={generationKey} className={styles.grid}>
      {cards.map((card, index) => {
        const isEditing = editingId === card.id;
        return (
          <article
            key={card.id}
            className={`${styles.card} ${card.approved ? styles.cardApproved : ""}`}
            style={{ "--card-index": index } as React.CSSProperties}
            tabIndex={0}
          >
            <div className={`${styles.band} ${styles[`band_${card.type}`]}`}>
              <span className={styles.typeTag}>{TYPE_LABELS[card.type]}</span>
              <span
                className={`${styles.statusPill} ${
                  card.approved ? styles.statusApproved : styles.statusDraft
                }`}
              >
                {card.approved ? "Approved" : "Check before use"}
              </span>
            </div>

            {isEditing ? (
              <form
                className={styles.editForm}
                onSubmit={(e) => {
                  e.preventDefault();
                  saveEdit(card.id);
                }}
              >
                <div className={styles.editRow}>
                  <label className={styles.editLabel}>
                    Type
                    <select
                      value={draftType}
                      onChange={(e) => setDraftType(e.target.value as CardType)}
                      className={styles.editInput}
                    >
                      {CARD_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {TYPE_LABELS[t]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.editLabel}>
                    Icon
                    <input
                      type="text"
                      value={draftEmoji}
                      onChange={(e) => setDraftEmoji(e.target.value)}
                      maxLength={8}
                      className={styles.editInput}
                    />
                  </label>
                </div>

                <label className={styles.editLabel}>
                  Title
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    maxLength={60}
                    required
                    className={styles.editInput}
                  />
                </label>

                <label className={styles.editLabel}>
                  Card text
                  <textarea
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    rows={3}
                    maxLength={200}
                    required
                    className={styles.editTextarea}
                  />
                </label>

                <div className={styles.editActions}>
                  <button type="submit" className={styles.btnSave}>
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className={styles.btnGhost}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className={styles.body}>
                  <div className={styles.emojiRow}>
                    <span className={styles.emoji} aria-hidden="true">
                      {card.emoji}
                    </span>
                    <span className={styles.cardNum}>#{index + 1}</span>
                  </div>
                  <h3 className={styles.title}>{card.title}</h3>
                  <p className={styles.text}>{card.text}</p>
                </div>

                <div className={styles.footer}>
                  <p className={styles.quote} title={`From your note: "${card.source_quote}"`}>
                    From note: &ldquo;{card.source_quote}&rdquo;
                  </p>
                  <div className={styles.actions}>
                    <button
                      type="button"
                      onClick={() => startEdit(card)}
                      className={styles.btnEdit}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleApprove(card.id)}
                      className={card.approved ? styles.btnApprovedDone : styles.btnApprove}
                      aria-pressed={card.approved}
                    >
                      {card.approved ? "Approved ✓" : "Approved"}
                    </button>
                  </div>
                </div>
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}
