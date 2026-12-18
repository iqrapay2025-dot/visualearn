"use client";

import React, { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  EditIcon,
  LayersIcon,
} from "@/components/Icons";
import {
  MAX_CARDS_PER_SET,
  MAX_SLIDES_PER_SET,
  splitSelectedPointsIntoSets,
  type OutlinePoint,
  type OutlineSection,
} from "@/lib/outline";
import type { LessonTemplate } from "@/lib/templates";
import type { SelectedPoint } from "@/lib/validate";
import styles from "./OutlineSelector.module.css";

interface OutlineSelectorProps {
  sections: OutlineSection[];
  selectedIds: Set<string>;
  templateKind: LessonTemplate["kind"];
  lowPointNotice?: string | null;
  generating: boolean;
  onChangeSections: (sections: OutlineSection[]) => void;
  onChangeSelectedIds: (nextIds: Set<string>) => void;
  onGenerateFromPoints: (points: SelectedPoint[], setLabel?: string) => void;
  onBackToNote: () => void;
}

export function OutlineSelector({
  sections,
  selectedIds,
  templateKind,
  lowPointNotice,
  generating,
  onChangeSections,
  onChangeSelectedIds,
  onGenerateFromPoints,
  onBackToNote,
}: OutlineSelectorProps) {
  const { t } = useLanguage();
  const maxLimit = templateKind === "slides" ? MAX_SLIDES_PER_SET : MAX_CARDS_PER_SET;
  const itemNoun = templateKind === "slides" ? "slides" : "cards";

  const [editingPointId, setEditingPointId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftSummary, setDraftSummary] = useState("");
  const [draggedRef, setDraggedRef] = useState<{ sectionId: string; index: number } | null>(
    null
  );
  const [splitIntoSets, setSplitIntoSets] = useState(false);
  const [activeSetIdx, setActiveSetIdx] = useState(0);

  const totalPoints = useMemo(
    () => sections.reduce((acc, s) => acc + s.points.length, 0),
    [sections]
  );

  const selectedCount = useMemo(() => {
    let count = 0;
    for (const s of sections) {
      for (const p of s.points) {
        if (selectedIds.has(p.id)) count++;
      }
    }
    return count;
  }, [sections, selectedIds]);

  const pointSets = useMemo(() => {
    if (!splitIntoSets) return [];
    return splitSelectedPointsIntoSets(sections, selectedIds, maxLimit);
  }, [splitIntoSets, sections, selectedIds, maxLimit]);

  const safeSetIdx =
    pointSets.length > 0 ? Math.min(activeSetIdx, pointSets.length - 1) : 0;
  const activeSet = pointSets[safeSetIdx] || null;

  function togglePoint(id: string) {
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    onChangeSelectedIds(next);
  }

  function handleSelectCore() {
    const coreIds = new Set<string>();
    for (const s of sections) {
      for (const p of s.points) {
        if (p.importance === "core") coreIds.add(p.id);
      }
    }
    // Fallback if all points were flagged extra
    if (coreIds.size === 0) {
      for (const s of sections) {
        for (const p of s.points.slice(0, 3)) {
          coreIds.add(p.id);
        }
      }
    }
    onChangeSelectedIds(coreIds);
    setSplitIntoSets(false);
  }

  function handleSelectAll() {
    const allIds = new Set<string>();
    for (const s of sections) {
      for (const p of s.points) allIds.add(p.id);
    }
    onChangeSelectedIds(allIds);
  }

  function handleClear() {
    onChangeSelectedIds(new Set());
    setSplitIntoSets(false);
  }

  function movePoint(sectionId: string, fromIdx: number, toIdx: number) {
    if (fromIdx === toIdx) return;
    const nextSections = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      if (toIdx < 0 || toIdx >= sec.points.length) return sec;
      const reordered = [...sec.points];
      const [moved] = reordered.splice(fromIdx, 1);
      reordered.splice(toIdx, 0, moved);
      return { ...sec, points: reordered };
    });
    onChangeSections(nextSections);
  }

  function startEditPoint(pt: OutlinePoint) {
    setEditingPointId(pt.id);
    setDraftTitle(pt.title);
    setDraftSummary(pt.summary);
  }

  function saveEditPoint(sectionId: string, pointId: string) {
    const cleanTitle = draftTitle.trim();
    const cleanSummary = draftSummary.trim();
    const nextSections = sections.map((sec) => {
      if (sec.id !== sectionId) return sec;
      return {
        ...sec,
        points: sec.points.map((pt) =>
          pt.id === pointId
            ? {
                ...pt,
                title: cleanTitle || pt.title,
                summary: cleanSummary || pt.summary,
              }
            : pt
        ),
      };
    });
    onChangeSections(nextSections);
    setEditingPointId(null);
  }

  function handleGenerate() {
    if (splitIntoSets && activeSet) {
      const payload: SelectedPoint[] = activeSet.points.map((pt) => ({
        id: pt.id,
        sectionTitle: pt.sectionTitle,
        title: pt.title,
        summary: pt.summary,
        source_quote: pt.source_quote,
        importance: pt.importance,
      }));
      onGenerateFromPoints(payload, activeSet.label);
      return;
    }

    const chosen: SelectedPoint[] = [];
    for (const sec of sections) {
      for (const pt of sec.points) {
        if (selectedIds.has(pt.id)) {
          chosen.push({
            id: pt.id,
            sectionTitle: sec.title,
            title: pt.title,
            summary: pt.summary,
            source_quote: pt.source_quote,
            importance: pt.importance,
          });
        }
      }
    }
    if (chosen.length === 0) return;
    onGenerateFromPoints(chosen);
  }

  const activePointCount = splitIntoSets && activeSet ? activeSet.points.length : selectedCount;
  const overLimit = selectedCount > maxLimit;

  return (
    <section
      className={styles.wrap}
      aria-labelledby="outline-heading"
    >
      <div className={styles.headerRow}>
        <div>
          <span className={styles.eyebrow}>{t.outline.eyebrow}</span>
          <h2 id="outline-heading" className={styles.h2}>
            {t.outline.heading}
          </h2>
          <p className={styles.counter} aria-live="polite">
            {totalPoints}{" "}
            {totalPoints === 1 ? t.outline.pointSingular : t.outline.pointPlural}{" "}
            {t.outline.foundSuffix}{" "}
            <strong>
              {selectedCount} {t.outline.selectedSuffix}
            </strong>
          </p>
        </div>

        <div className={styles.toolbar}>
          <button
            type="button"
            onClick={handleSelectCore}
            className={styles.coreBtn}
          >
            <CheckIcon size={15} />
            <span>{t.outline.selectCoreBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleSelectAll}
            className={styles.ghostBtn}
          >
            {t.outline.selectAllBtn}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className={styles.ghostBtn}
          >
            {t.outline.clearBtn}
          </button>
        </div>
      </div>

      {lowPointNotice && (
        <div className={styles.noticeBanner} role="status">
          <p>{lowPointNotice}</p>
        </div>
      )}

      {overLimit && (
        <div className={styles.limitBanner} role="status">
          <div className={styles.limitCopy}>
            <strong>
              {selectedCount} points selected (recommended max {maxLimit} {itemNoun} per set).
            </strong>
            <p>
              Large sets are harder for pupils to read on one screen. Split your chosen points
              into smaller sets or uncheck extra points.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSplitIntoSets((prev) => !prev);
              setActiveSetIdx(0);
            }}
            className={styles.splitBtn}
          >
            <LayersIcon size={15} />
            <span>
              {splitIntoSets ? t.outline.showCombinedBtn : t.outline.splitIntoSetsBtn}
            </span>
          </button>
        </div>
      )}

      {splitIntoSets && pointSets.length > 0 && (
        <div className={styles.setsBar} role="region" aria-label="Split sets">
          <span className={styles.setsLabel}>{t.outline.chooseSetLabel}</span>
          <div className={styles.setTabs} role="tablist" aria-label="Card sets">
            {pointSets.map((set, idx) => {
              const isActive = idx === safeSetIdx;
              return (
                <button
                  key={set.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSetIdx(idx)}
                  className={`${styles.setTab} ${isActive ? styles.setTabActive : ""}`}
                >
                  Set {idx + 1}: {set.label} ({set.points.length})
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className={styles.sectionsList}>
        {sections.map((section) => {
          const secSelected = section.points.filter((p) => selectedIds.has(p.id)).length;
          return (
            <div key={section.id} className={styles.sectionCard}>
              <div className={styles.sectionTop}>
                <h3 className={styles.sectionTitle}>{section.title}</h3>
                <span className={styles.sectionCount}>
                  {secSelected} {t.outline.ofWord} {section.points.length}
                </span>
              </div>

              <ul className={styles.pointsList}>
                {section.points.map((pt, idx) => {
                  const checked = selectedIds.has(pt.id);
                  const isEditing = editingPointId === pt.id;
                  const inActiveSet =
                    splitIntoSets && activeSet
                      ? activeSet.points.some((sp) => sp.id === pt.id)
                      : false;

                  return (
                    <li
                      key={pt.id}
                      draggable={!isEditing}
                      onDragStart={() =>
                        setDraggedRef({ sectionId: section.id, index: idx })
                      }
                      onDragOver={(e) => {
                        if (draggedRef && draggedRef.sectionId === section.id) {
                          e.preventDefault();
                        }
                      }}
                      onDrop={() => {
                        if (draggedRef && draggedRef.sectionId === section.id) {
                          movePoint(section.id, draggedRef.index, idx);
                        }
                        setDraggedRef(null);
                      }}
                      onDragEnd={() => setDraggedRef(null)}
                      className={`${styles.pointItem} ${checked ? styles.pointChecked : ""} ${
                        inActiveSet ? styles.pointInActiveSet : ""
                      }`}
                    >
                      <div className={styles.pointMain}>
                        <label className={styles.checkboxWrap}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => togglePoint(pt.id)}
                            className={styles.checkbox}
                            aria-label={`Select ${pt.title}`}
                          />
                        </label>

                        {isEditing ? (
                          <div className={styles.editBlock}>
                            <label className={styles.editLabel}>
                              {t.outline.pointTitleLabel}
                              <input
                                type="text"
                                value={draftTitle}
                                onChange={(e) => setDraftTitle(e.target.value)}
                                maxLength={90}
                                className={styles.editInput}
                              />
                            </label>
                            <label className={styles.editLabel}>
                              {t.outline.pointSummaryLabel}
                              <textarea
                                value={draftSummary}
                                onChange={(e) => setDraftSummary(e.target.value)}
                                rows={2}
                                maxLength={260}
                                className={styles.editTextarea}
                              />
                            </label>
                            <div className={styles.editBtns}>
                              <button
                                type="button"
                                onClick={() => saveEditPoint(section.id, pt.id)}
                                className={styles.saveBtn}
                              >
                                {t.common.save}
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingPointId(null)}
                                className={styles.cancelBtn}
                              >
                                {t.common.cancel}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className={styles.pointCopy}>
                            <div className={styles.pointHead}>
                              <span className={styles.pointTitle}>{pt.title}</span>
                              <span
                                className={
                                  pt.importance === "core"
                                    ? styles.badgeCore
                                    : styles.badgeExtra
                                }
                              >
                                {pt.importance === "core"
                                  ? t.outline.coreBadge
                                  : t.outline.extraBadge}
                              </span>
                            </div>
                            <p className={styles.pointSummary}>{pt.summary}</p>
                            <p className={styles.pointQuote}>
                              {t.outline.fromNotePrefix} &ldquo;{pt.source_quote}&rdquo;
                            </p>
                          </div>
                        )}
                      </div>

                      {!isEditing && (
                        <div className={styles.pointControls}>
                          <button
                            type="button"
                            onClick={() => startEditPoint(pt)}
                            className={styles.iconBtn}
                            aria-label={`Edit ${pt.title}`}
                            title="Edit title and summary"
                          >
                            <EditIcon size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePoint(section.id, idx, idx - 1)}
                            disabled={idx === 0}
                            className={styles.iconBtn}
                            aria-label={`Move ${pt.title} up`}
                            title="Move up"
                          >
                            <ArrowUpIcon size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => movePoint(section.id, idx, idx + 1)}
                            disabled={idx === section.points.length - 1}
                            className={styles.iconBtn}
                            aria-label={`Move ${pt.title} down`}
                            title="Move down"
                          >
                            <ArrowDownIcon size={15} />
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <div className={styles.footerRow}>
        <button
          type="button"
          onClick={onBackToNote}
          disabled={generating}
          className={styles.backBtn}
        >
          {t.common.backToNote}
        </button>

        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating || activePointCount === 0}
          className={styles.generateBtn}
        >
          {generating
            ? templateKind === "slides"
              ? t.outline.makingSlides
              : t.outline.makingCards
            : splitIntoSets && activeSet
              ? `${
                  templateKind === "slides"
                    ? t.outline.makeSlidesFromSelected
                    : t.outline.makeCardsFromSelected
                } (Set ${safeSetIdx + 1}: ${activePointCount})`
              : `${
                  templateKind === "slides"
                    ? t.outline.makeSlidesFromSelected
                    : t.outline.makeCardsFromSelected
                } (${activePointCount})`}
        </button>
      </div>
    </section>
  );
}
