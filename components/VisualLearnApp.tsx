"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CardGrid } from "@/components/CardGrid";
import { CustomSelect, type CustomSelectOption } from "@/components/CustomSelect";
import { useLanguage } from "@/components/LanguageProvider";
import { OutlineSelector } from "@/components/OutlineSelector";
import { PresentMode } from "@/components/PresentMode";
import { TemplatePicker } from "@/components/TemplatePicker";
import { UploadBox } from "@/components/UploadBox";
import {
  BookOpenIcon,
  CardVisualIcon,
  CloseIcon,
  LayersIcon,
  MonitorIcon,
  PrinterIcon,
  UploadIcon,
} from "@/components/Icons";
import {
  countNoteWords,
  SHORT_NOTE_WORD_THRESHOLD,
  type OutlineSection,
} from "@/lib/outline";
import {
  DEFAULT_TEMPLATE_ID,
  getTemplateById,
  loadCustomTemplates,
  saveCustomTemplate,
  type LessonTemplate,
} from "@/lib/templates";
import { downloadCardsAsPptx } from "@/lib/exportPptx";
import {
  LEVELS,
  OFFLINE_SAMPLE_CARDS,
  SAMPLE_NOTES,
  SUBJECTS,
  type LevelOption,
  type SubjectOption,
} from "@/lib/constants";
import type { LessonCard, SelectedPoint } from "@/lib/validate";
import styles from "./VisualLearnApp.module.css";

const STORAGE_KEY = "visuallearn:last-session:v1";

const LEVEL_OPTIONS: CustomSelectOption[] = [
  { value: "Primary 1-3", label: "Primary 1-3", description: "Ages 6–8" },
  { value: "Primary 4-6", label: "Primary 4-6", description: "Ages 9–11" },
  { value: "JSS 1-3", label: "JSS 1-3", description: "Junior Secondary" },
  { value: "SSS 1-3", label: "SSS 1-3", description: "Senior Secondary" },
];

const SUBJECT_OPTIONS: CustomSelectOption[] = SUBJECTS.map((subj) => ({
  value: subj,
  label: subj,
}));

interface ToastMessage {
  id: number;
  kind: "info" | "error";
  text: string;
}

interface VisualLearnAppProps {
  initialSample?: string | null;
  embedded?: boolean;
}

export function VisualLearnApp({ initialSample, embedded = false }: VisualLearnAppProps) {
  const { locale, t } = useLanguage();
  const [level, setLevel] = useState<LevelOption>("Primary 4-6");
  const [subject, setSubject] = useState<SubjectOption>("Civic Education");
  const [note, setNote] = useState("");
  const [cards, setCards] = useState<LessonCard[]>([]);
  const [generationKey, setGenerationKey] = useState(0);
  const [modelUsed, setModelUsed] = useState<string | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(DEFAULT_TEMPLATE_ID);
  const [customTemplates, setCustomTemplates] = useState<LessonTemplate[]>([]);
  const [sectionNames, setSectionNames] = useState<string[] | undefined>(undefined);
  const [showUploads, setShowUploads] = useState(false);
  const [exportingPptx, setExportingPptx] = useState(false);
  const [loading, setLoading] = useState(false);
  const [outlineLoading, setOutlineLoading] = useState(false);
  const [outlineSections, setOutlineSections] = useState<OutlineSection[] | null>(null);
  const [selectedPointIds, setSelectedPointIds] = useState<Set<string>>(() => new Set());
  const [outlineLowPointNotice, setOutlineLowPointNotice] = useState<string | null>(null);
  const [cardLowPointNotice, setCardLowPointNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [toastClosing, setToastClosing] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);

  // Restore last cards or apply requested sample param safely after mount
  useEffect(() => {
    const delay = initialSample ? 0 : 120;
    const timer = window.setTimeout(() => {
      setCustomTemplates(loadCustomTemplates());
      if (initialSample === "offline") {
        const sample = SAMPLE_NOTES[0];
        setLevel(sample.level);
        setSubject(sample.subject);
        setNote(sample.note);
        setCards(OFFLINE_SAMPLE_CARDS.map((c) => ({ ...c, approved: false })));
        setModelUsed("offline-sample");
        setGenerationKey((k) => k + 1);
        setErrorMsg(null);
        setToast({
          id: Date.now(),
          kind: "info",
          text: "Loaded offline Road Safety sample. Review and approve cards before presenting.",
        });
        return;
      }

      if (initialSample) {
        const matched = SAMPLE_NOTES.find((s) => s.id === initialSample);
        if (matched) {
          setLevel(matched.level);
          setSubject(matched.subject);
          setNote(matched.note);
          setCards([]);
          setModelUsed(null);
          setErrorMsg(null);
          return;
        }
      }

      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) return;
        const parsed = JSON.parse(saved) as {
          level?: LevelOption;
          subject?: SubjectOption;
          note?: string;
          cards?: LessonCard[];
        };
        if (parsed.level && LEVELS.includes(parsed.level)) setLevel(parsed.level);
        if (parsed.subject && SUBJECTS.includes(parsed.subject)) setSubject(parsed.subject);
        if (typeof parsed.note === "string") setNote(parsed.note);
        if (Array.isArray(parsed.cards) && parsed.cards.length > 0) {
          setCards(parsed.cards);
        }
      } catch {
        // Ignore storage errors (private browsing or quota)
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [initialSample]);

  // Save changes safely to localStorage
  useEffect(() => {
    try {
      if (cards.length > 0 || note.trim().length > 0) {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ level, subject, note, cards })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [level, subject, note, cards]);

  // Auto-dismiss info toasts with smooth slide-out after 4s
  useEffect(() => {
    if (!toast || toast.kind === "error") return;
    const closeTimer = window.setTimeout(() => setToastClosing(true), 3750);
    const clearTimer = window.setTimeout(() => {
      setToast(null);
      setToastClosing(false);
    }, 4000);
    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(clearTimer);
    };
  }, [toast]);

  const approvedCount = useMemo(
    () => cards.filter((c) => c.approved).length,
    [cards]
  );

  function showInfoToast(text: string) {
    setToastClosing(false);
    setToast({ id: Date.now(), kind: "info", text });
  }

  function dismissToast() {
    setToastClosing(true);
    window.setTimeout(() => {
      setToast(null);
      setToastClosing(false);
    }, 220);
  }

  function handleLoadOfflineSample() {
    const sample = SAMPLE_NOTES[0];
    setLevel(sample.level);
    setSubject(sample.subject);
    setNote(sample.note);
    setCards(OFFLINE_SAMPLE_CARDS.map((c) => ({ ...c, approved: false })));
    setOutlineSections(null);
    setSelectedPointIds(new Set());
    setOutlineLowPointNotice(null);
    setCardLowPointNotice(null);
    setModelUsed("offline-sample");
    setGenerationKey((k) => k + 1);
    setErrorMsg(null);
    showInfoToast("Loaded offline Road Safety sample. Review and approve cards before presenting.");
  }

  function handleFillSampleNote(sampleId: string) {
    const found = SAMPLE_NOTES.find((s) => s.id === sampleId);
    if (!found) return;
    setLevel(found.level);
    setSubject(found.subject);
    setNote(found.note);
    setOutlineSections(null);
    setSelectedPointIds(new Set());
    setOutlineLowPointNotice(null);
    setCardLowPointNotice(null);
    setErrorMsg(null);
  }

  const selectedTemplate = useMemo(
    () => getTemplateById(selectedTemplateId, customTemplates),
    [selectedTemplateId, customTemplates]
  );

  const wordCount = useMemo(() => countNoteWords(note), [note]);
  const isLongNote = wordCount >= SHORT_NOTE_WORD_THRESHOLD;

  async function handleFindKeyPoints() {
    setErrorMsg(null);
    setOutlineLowPointNotice(null);

    if (note.trim().length < 15) {
      setErrorMsg("Please paste or upload at least one short paragraph of your lesson note.");
      return;
    }

    setOutlineLoading(true);
    try {
      const res = await fetch("/api/outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          level,
          note,
          language: locale,
        }),
      });

      const data = (await res.json()) as {
        sections?: OutlineSection[];
        totalPoints?: number;
        coreCount?: number;
        chunkCount?: number;
        droppedCount?: number;
        lowPointNotice?: string;
        error?: string;
      };

      if (!res.ok || !data.sections) {
        setErrorMsg(
          data.error || "Could not build a point list from your note right now. Please try again."
        );
        return;
      }

      const nextSelected = new Set<string>();
      for (const sec of data.sections) {
        for (const pt of sec.points) {
          if (pt.importance === "core") nextSelected.add(pt.id);
        }
      }
      if (nextSelected.size === 0) {
        for (const sec of data.sections) {
          for (const pt of sec.points.slice(0, 3)) {
            nextSelected.add(pt.id);
          }
        }
      }

      setOutlineSections(data.sections);
      setSelectedPointIds(nextSelected);
      setOutlineLowPointNotice(data.lowPointNotice || null);
      showInfoToast(
        `${data.totalPoints ?? nextSelected.size} points found, ${nextSelected.size} selected.`
      );
    } catch {
      setErrorMsg(
        "No network connection or server error while outlining your note. Please try again."
      );
    } finally {
      setOutlineLoading(false);
    }
  }

  async function generateCardsRequest(chosenPoints?: SelectedPoint[], setLabel?: string) {
    setErrorMsg(null);
    setCardLowPointNotice(null);

    if (note.trim().length < 15) {
      setErrorMsg("Please paste or upload at least one short paragraph of your lesson note.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          level,
          note,
          template: selectedTemplate,
          sectionNames: setLabel ? [setLabel] : sectionNames,
          ...(chosenPoints && chosenPoints.length > 0 ? { selectedPoints: chosenPoints } : {}),
          language: locale,
        }),
      });

      const data = (await res.json()) as {
        cards?: LessonCard[];
        modelUsed?: string;
        droppedCount?: number;
        fallbackOffline?: boolean;
        warning?: string;
        lowPointNotice?: string;
        error?: string;
      };

      if (!res.ok || !data.cards) {
        setErrorMsg(
          data.error || "Could not make cards right now. Please check your note and try again."
        );
        return;
      }

      setCards(data.cards);
      setModelUsed(data.modelUsed || null);
      setCardLowPointNotice(data.lowPointNotice || null);
      setGenerationKey((k) => k + 1);

      if (data.fallbackOffline && data.warning) {
        setErrorMsg(data.warning);
      } else if (data.lowPointNotice) {
        showInfoToast(data.lowPointNotice);
      } else if (data.droppedCount && data.droppedCount > 0) {
        showInfoToast(
          `Made ${data.cards.length} cards (${data.droppedCount} ungrounded point removed). Review and approve.`
        );
      } else {
        showInfoToast(
          `Made ${data.cards.length} cards${setLabel ? ` for ${setLabel}` : ""}. Check and approve each card.`
        );
      }
    } catch {
      setErrorMsg(
        "No network connection or server error. Try \"Load sample\" to test offline, or check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleMakeCards(e: React.FormEvent) {
    e.preventDefault();
    if (isLongNote) {
      await handleFindKeyPoints();
      return;
    }
    await generateCardsRequest();
  }

  function handleUpdateCard(id: string, patch: Partial<LessonCard>) {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
    showInfoToast("Card updated.");
  }

  function handleToggleApprove(id: string) {
    setCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, approved: !c.approved } : c))
    );
  }

  function handleApproveAll() {
    setCards((prev) => prev.map((c) => ({ ...c, approved: true })));
    showInfoToast("All cards marked as Approved.");
  }

  async function handleDownloadPptx() {
    if (cards.length === 0) return;
    setExportingPptx(true);
    try {
      await downloadCardsAsPptx({
        cards,
        subject,
        level,
        template: selectedTemplate,
      });
      showInfoToast("PowerPoint (.pptx) downloaded.");
    } catch {
      setErrorMsg("Could not create the PowerPoint file. Try Print cards instead.");
    } finally {
      setExportingPptx(false);
    }
  }

  const printPages = useMemo(() => {
    const pages: LessonCard[][] = [];
    for (let i = 0; i < cards.length; i += 4) {
      pages.push(cards.slice(i, i + 4));
    }
    return pages;
  }, [cards]);

  const workspaceContent = (
    <>
      {!embedded && (
        <section className={styles.hero} aria-labelledby="studio-heading">
          <span className={styles.watermark} aria-hidden="true">
            STUDIO
          </span>
          <h1 id="studio-heading" className={styles.h1}>
            {t.studio.h1}
          </h1>
          <p className={styles.subtitle}>{t.studio.subtitle}</p>
        </section>
      )}

      <section className={styles.workspace} aria-label="Lesson note input">
        <form onSubmit={handleMakeCards} className={styles.form}>
          <div className={styles.selectors} data-tour="studio-selectors">
            <CustomSelect
              id="studio-level"
              label={t.studio.classLevelLabel}
              value={level}
              options={LEVEL_OPTIONS}
              onChange={(val) => setLevel(val as LevelOption)}
              leadingIcon={<LayersIcon size={15} />}
            />

            <CustomSelect
              id="studio-subject"
              label={t.studio.subjectLabel}
              value={subject}
              options={SUBJECT_OPTIONS}
              onChange={(val) => setSubject(val as SubjectOption)}
              leadingIcon={<BookOpenIcon size={15} />}
            />
          </div>

          <label className={styles.field} data-tour="studio-note">
            <span className={styles.labelText}>{t.studio.lessonNoteLabel}</span>
            <textarea
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (outlineSections) {
                  setOutlineSections(null);
                  setSelectedPointIds(new Set());
                  setOutlineLowPointNotice(null);
                }
              }}
              rows={3}
              placeholder={t.studio.lessonNotePlaceholder}
              className={styles.textarea}
            />
          </label>

          {errorMsg && (
            <div className={styles.errorBanner} role="alert">
              <p>{errorMsg}</p>
              <button
                type="button"
                onClick={() => setErrorMsg(null)}
                className={styles.dismissBtn}
                aria-label="Dismiss error"
              >
                {t.common.dismiss}
              </button>
            </div>
          )}

          <div className={styles.actionRow} data-tour="studio-actions">
            <button
              type="submit"
              disabled={loading || outlineLoading}
              className={styles.primaryBtn}
            >
              {isLongNote
                ? outlineLoading
                  ? t.studio.findingPointsBtn
                  : t.studio.chooseImportantBtn
                : loading
                  ? t.studio.makingCardsBtn
                  : t.studio.makeCardsBtn}
            </button>

            {!isLongNote && note.trim().length >= 15 && (
              <button
                type="button"
                onClick={handleFindKeyPoints}
                disabled={outlineLoading || loading}
                className={styles.manualOutlineLink}
              >
                {outlineLoading ? t.studio.findingPointsBtn : t.studio.chooseManuallyLink}
              </button>
            )}

            <button
              type="button"
              onClick={handleLoadOfflineSample}
              className={styles.secondaryBtn}
            >
              {t.studio.loadSampleBtn}
            </button>

            <button
              type="button"
              onClick={() => setShowUploads((v) => !v)}
              className={styles.outlineBtn}
              aria-expanded={showUploads}
            >
              <UploadIcon size={16} />
              <span>{showUploads ? t.studio.hideUploadBtn : t.studio.uploadFilesBtn}</span>
            </button>
          </div>

          <div data-tour="studio-template">
            <TemplatePicker
              selectedId={selectedTemplateId}
              customTemplates={customTemplates}
              onSelect={setSelectedTemplateId}
              onSaveCustom={(tpl) => {
                const updated = saveCustomTemplate(tpl);
                setCustomTemplates(updated);
                showInfoToast(`Saved "${tpl.name}" in your browser.`);
              }}
              onError={setErrorMsg}
            />
          </div>

          {showUploads && (
            <UploadBox
              onApplyText={(text, chosenSections) => {
                setNote(text);
                setSectionNames(chosenSections);
                setOutlineSections(null);
                setSelectedPointIds(new Set());
                setOutlineLowPointNotice(null);
                setErrorMsg(null);
                showInfoToast("Loaded text from your files. Review and continue below.");
              }}
              onError={setErrorMsg}
            />
          )}

          <div className={styles.sampleBar}>
            <span className={styles.sampleBarLabel}>{t.studio.quickSampleLabel}</span>
            <div className={styles.sampleChips}>
              {SAMPLE_NOTES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleFillSampleNote(sample.id)}
                  className={styles.sampleChip}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.noteMetaRow}>
            <p className={styles.privacyHint}>{t.studio.privacyHint}</p>
            <span className={styles.charCount}>
              {wordCount} {wordCount === 1 ? t.studio.wordSingular : t.studio.wordPlural}
              {isLongNote ? ` · ${t.studio.longNoteTag}` : ""} · {note.length}{" "}
              {t.studio.charsLabel}
            </span>
          </div>
        </form>
      </section>

      {outlineSections && outlineSections.length > 0 && (
        <OutlineSelector
          sections={outlineSections}
          selectedIds={selectedPointIds}
          templateKind={selectedTemplate.kind}
          lowPointNotice={outlineLowPointNotice}
          generating={loading}
          onChangeSections={setOutlineSections}
          onChangeSelectedIds={setSelectedPointIds}
          onGenerateFromPoints={(chosen, setLabel) =>
            generateCardsRequest(chosen, setLabel)
          }
          onBackToNote={() => setOutlineSections(null)}
        />
      )}

      {cards.length > 0 && (
        <section
          className={styles.results}
          aria-labelledby="cards-heading"
          data-tour="studio-results"
        >
          {cardLowPointNotice && (
            <div className={styles.lowPointNotice} role="status">
              {cardLowPointNotice}
            </div>
          )}
          <div className={styles.resultsBar}>
            <div>
              <h2 id="cards-heading" className={styles.h2}>
                {t.studio.cardsHeadingPrefix} ({cards.length})
              </h2>
              <p className={styles.reviewStatus}>
                {t.studio.teacherCheckPrefix}{" "}
                <strong>
                  {approvedCount} {t.studio.presentOf} {cards.length}{" "}
                  {t.studio.approvedOfTotalSuffix}
                </strong>
                {modelUsed ? ` · ${t.studio.sourceLabel} ${modelUsed}` : ""}
              </p>
            </div>

            <div className={styles.resultsActions}>
              {approvedCount < cards.length && (
                <button
                  type="button"
                  onClick={handleApproveAll}
                  className={styles.outlineBtn}
                >
                  {t.studio.approveAllBtn}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsPresenting(true)}
                className={styles.secondaryBtn}
              >
                <MonitorIcon size={16} />
                <span>{t.studio.presentBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className={styles.navyBtn}
              >
                <PrinterIcon size={16} />
                <span>{t.studio.printBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPptx}
                disabled={exportingPptx}
                className={styles.outlineBtn}
              >
                <span>
                  {exportingPptx ? t.studio.savingPptxBtn : t.studio.downloadPptxBtn}
                </span>
              </button>
            </div>
          </div>

          <CardGrid
            cards={cards}
            generationKey={generationKey}
            onUpdateCard={handleUpdateCard}
            onToggleApprove={handleToggleApprove}
          />
        </section>
      )}
    </>
  );

  return (
    <>
      {embedded ? (
        <div className={`${styles.embeddedWrap} no-print`}>{workspaceContent}</div>
      ) : (
        <main id="main-content" className={`${styles.main} no-print`}>
          {workspaceContent}
        </main>
      )}

      {/* Toast notification */}
      {toast && (
        <div
          className={`${styles.toast} ${toastClosing ? styles.toastOut : ""} no-print`}
          role="status"
          aria-live="polite"
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            className={styles.toastClose}
            aria-label="Close message"
          >
            <CloseIcon size={16} />
          </button>
        </div>
      )}

      {/* Full-screen Present Mode */}
      {isPresenting && cards.length > 0 && (
        <PresentMode
          cards={cards}
          subject={subject}
          level={level}
          onClose={() => setIsPresenting(false)}
        />
      )}

      {/* Print-only A4 Layout: 4 cards per page, zero UI chrome */}
      {cards.length > 0 && (
        <div className={`${styles.printSheet} print-only`} aria-hidden="true">
          {printPages.map((pageCards, pageIdx) => (
            <div key={pageIdx} className={styles.printPage}>
              <div className={styles.printHeader}>
                <span>
                  <strong>VisualLearn</strong> · {subject} ({level})
                </span>
                <span>
                  Page {pageIdx + 1} of {printPages.length}
                </span>
              </div>
              <div className={styles.printGrid}>
                {pageCards.map((card) => (
                  <div key={card.id} className={styles.printCard}>
                    <div className={styles.printCardTop}>
                      <span className={styles.printType}>{card.type.toUpperCase()}</span>
                      <span className={styles.printStatus}>
                        {card.approved ? "Approved" : "Check before use"}
                      </span>
                    </div>
                    <div className={styles.printIconWrap}>
                      <CardVisualIcon
                        type={card.type}
                        title={card.title}
                        iconKey={card.emoji}
                        size={42}
                      />
                    </div>
                    <div className={styles.printTitle}>{card.title}</div>
                    <div className={styles.printText}>{card.text}</div>
                    <div className={styles.printQuote}>
                      From note: &ldquo;{card.source_quote}&rdquo;
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.printFooter}>
                Draft made by AI from your material. Teacher to check.
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
