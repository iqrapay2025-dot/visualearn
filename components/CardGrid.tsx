"use client";

import React, { useState } from "react";
import { CustomSelect, type CustomSelectOption } from "@/components/CustomSelect";
import { useLanguage } from "@/components/LanguageProvider";
import { CARD_TYPES, type CardType, type LessonCard } from "@/lib/validate";
import { CardVisualIcon, CheckIcon, EditIcon, ICON_CHOICES } from "@/components/Icons";
import styles from "./CardGrid.module.css";

interface CardGridProps {
  cards: LessonCard[];
  generationKey: number;
  onUpdateCard: (id: string, patch: Partial<LessonCard>) => void;
  onToggleApprove: (id: string) => void;
}

const TYPE_LABELS: Record<CardType, string> = {
  do: "Do",
  dont: "Do not",
  fact: "Fact",
  step: "Step",
  vocab: "Word",
};

const TYPE_OPTIONS: CustomSelectOption[] = CARD_TYPES.map((t) => ({
  value: t,
  label: TYPE_LABELS[t],
}));

const ICON_OPTIONS: CustomSelectOption[] = ICON_CHOICES.map((opt) => ({
  value: opt.key,
  label: opt.label,
}));

export function CardGrid({
  cards,
  generationKey,
  onUpdateCard,
  onToggleApprove,
}: CardGridProps) {
  const { t } = useLanguage();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftType, setDraftType] = useState<CardType>("fact");
  const [draftIcon, setDraftIcon] = useState("auto");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftText, setDraftText] = useState("");

  const localizedTypes: Record<CardType, string> = {
    do: t.studio.badgeDo,
    dont: t.studio.badgeDont,
    fact: t.studio.badgeFact,
    step: t.studio.badgeStep,
    vocab: t.studio.badgeWord,
  };

  function startEdit(card: LessonCard) {
    setEditingId(card.id);
    setDraftType(card.type);
    const known = ICON_CHOICES.some((c) => c.key === card.emoji);
    setDraftIcon(known ? card.emoji : "auto");
    setDraftTitle(card.title);
    setDraftText(card.text);
  }

  function saveEdit(id: string) {
    onUpdateCard(id, {
      type: draftType,
      emoji: draftIcon,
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
            className={`${styles.card} ${card.approved ? styles.cardApproved : ""} ${
              isEditing ? styles.cardEditing : ""
            }`}
            style={{ "--card-index": index } as React.CSSProperties}
            tabIndex={0}
          >
            <div className={`${styles.band} ${styles[`band_${card.type}`]}`}>
              <span className={styles.typeTag}>{localizedTypes[card.type]}</span>
              <span
                className={`${styles.statusPill} ${
                  card.approved ? styles.statusApproved : styles.statusDraft
                }`}
              >
                {card.approved ? t.studio.approvedBtn : t.studio.checkBeforeUse}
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
                  <CustomSelect
                    id={`card-type-${card.id}`}
                    label={t.studio.cardTypeLabel}
                    value={draftType}
                    options={TYPE_OPTIONS}
                    compact
                    onChange={(val) => setDraftType(val as CardType)}
                  />
                  <CustomSelect
                    id={`card-icon-${card.id}`}
                    label={t.studio.pictureIconLabel}
                    value={draftIcon}
                    options={ICON_OPTIONS}
                    compact
                    onChange={setDraftIcon}
                  />
                </div>

                <label className={styles.editLabel}>
                  {t.studio.cardTitleLabel}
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
                  {t.studio.cardTextLabel}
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
                    {t.common.save}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className={styles.btnGhost}
                  >
                    {t.common.cancel}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className={styles.body}>
                  <div className={styles.emojiRow}>
                    <span className={`${styles.iconBadge} ${styles[`icon_${card.type}`]}`}>
                      <CardVisualIcon
                        type={card.type}
                        title={card.title}
                        iconKey={card.emoji}
                        size={26}
                      />
                    </span>
                    <span className={styles.cardNum}>
                      {card.section ? `${card.section} · ` : ""}#{index + 1}
                    </span>
                  </div>
                  <h3 className={styles.title}>{card.title}</h3>
                  <p className={styles.text}>{card.text}</p>
                  {card.question && (
                    <div className={styles.qaBox}>
                      <strong>{t.studio.checkPrefix}</strong> {card.question}
                      {card.answer ? <span> — {card.answer}</span> : null}
                    </div>
                  )}
                </div>

                <div className={styles.footer}>
                  <p
                    className={styles.quote}
                    title={`${t.studio.fromYourNotePrefix} "${card.source_quote}"`}
                  >
                    {t.studio.fromYourNotePrefix} &ldquo;{card.source_quote}&rdquo;
                  </p>
                  <div className={styles.actions}>
                    <button
                      type="button"
                      onClick={() => startEdit(card)}
                      className={styles.btnEdit}
                    >
                      <EditIcon size={15} />
                      <span>{t.common.edit}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleApprove(card.id)}
                      className={card.approved ? styles.btnApprovedDone : styles.btnApprove}
                      aria-pressed={card.approved}
                    >
                      {card.approved ? (
                        <>
                          <CheckIcon size={15} />
                          <span>{t.studio.approvedBtn}</span>
                        </>
                      ) : (
                        <span>{t.studio.approveBtn}</span>
                      )}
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
