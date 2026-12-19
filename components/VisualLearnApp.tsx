"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CardGrid } from "@/components/CardGrid";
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
import type { NoteMetadataResult } from "@/lib/detectMetadata";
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
  OFFLINE_SAMPLE_CARDS,
  SAMPLE_NOTES,
  SUBJECTS,
} from "@/lib/constants";
import type { LessonCard, SelectedPoint } from "@/lib/validate";
import styles from "./VisualLearnApp.module.css";

const STORAGE_KEY = "visuallearn:last-session:v1";

const LEVEL_SUGGESTIONS = [
  "Primary 1-3",
  "Primary 4-6",
  "Primary 1",
  "Primary 2",
  "Primary 3",
  "Primary 4",
  "Primary 5",
  "Primary 6",
  "JSS 1-3",
  "JSS 1",
  "JSS 2",
  "JSS 3",
  "SSS 1-3",
  "SSS 1",
  "SSS 2",
  "SSS 3",
];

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
  const [level, setLevel] = useState<string>("Primary 4-6");
  const [subject, setSubject] = useState<string>("Civic Education");
  const [note, setNote] = useState("");
  const [cards, setCards] = useState<LessonCard[]>([]);
  const [generationKey, setGenerationKey] = useState(0);
  const [modelUsed, setModelUsed] = useState<string | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(DEFAULT_TEMPLATE_ID);
  const [customTemplates, setCustomTemplates] = useState<LessonTemplate[]>([]);
  const [sectionNames, setSectionNames] = useState<string[] | undefined>(undefined);
  const [showUploads, setShowUploads] = useState(false);
  const [hasUploadedFile, setHasUploadedFile] = useState(false);
  const [detectingMeta, setDetectingMeta] = useState(false);
  const [subjectHint, setSubjectHint] = useState<{
    kind: "ai" | "heuristic" | "missing";
  } | null>(null);
  const [levelHint, setLevelHint] = useState<{
    kind: "found" | "missing";
  } | null>(null);
  const [subjectTouchedByUser, setSubjectTouchedByUser] = useState(false);
  const [levelTouchedByUser, setLevelTouchedByUser] = useState(false);
  const lastDetectedTextRef = useRef<string>("");
  const levelInputRef = useRef<HTMLInputElement>(null);

  const [exportingPptx, setExportingPptx] = useState(false);
  const [loading, setLoading] = useState(false);
  const [outlineLoading, setOutlineLoading] = useState(false);
  const [progressValue, setProgressValue] = useState(0);
  const [progressMode, setProgressMode] = useState<"cards" | "outline" | null>(null);
  const [progressFinishing, setProgressFinishing] = useState(false);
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
          level?: string;
          subject?: string;
          note?: string;
          cards?: LessonCard[];
        };
        if (typeof parsed.level === "string" && parsed.level.trim()) setLevel(parsed.level);
        if (typeof parsed.subject === "string" && parsed.subject.trim()) setSubject(parsed.subject);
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

  function applyDetectedMetadata(
    detected: NoteMetadataResult | undefined,
    sourceKind: "upload" | "paste"
  ) {
    if (!detected) return;

    if (detected.subject) {
      setSubject(detected.subject);
      setSubjectTouchedByUser(false);
      setSubjectHint({
        kind: detected.source === "ai" ? "ai" : "heuristic",
      });
    } else if (sourceKind === "upload") {
      setSubjectHint({ kind: "missing" });
    }

    if (detected.classDetected && detected.classLevel) {
      setLevel(detected.classLevel);
      setLevelTouchedByUser(false);
      setLevelHint({ kind: "found" });
    } else if (sourceKind === "upload") {
      setLevel("");
      setLevelTouchedByUser(false);
      setLevelHint({ kind: "missing" });
      window.setTimeout(() => {
        levelInputRef.current?.focus();
      }, 150);
    }
  }

  async function runDetectMetadata(textToCheck: string, force = false) {
    const trimmed = textToCheck.trim();
    if (trimmed.length < 30) return;
    if (!force && lastDetectedTextRef.current === trimmed.slice(0, 400)) return;

    lastDetectedTextRef.current = trimmed.slice(0, 400);
    setDetectingMeta(true);
    try {
      const res = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as { detected?: NoteMetadataResult };
      if (data.detected) {
        if (force || !subjectTouchedByUser) {
          if (data.detected.subject) {
            setSubject(data.detected.subject);
            setSubjectHint({
              kind: data.detected.source === "ai" ? "ai" : "heuristic",
            });
          }
        }
        if ((force || !levelTouchedByUser) && data.detected.classDetected && data.detected.classLevel) {
          setLevel(data.detected.classLevel);
          setLevelHint({ kind: "found" });
        }
      }
    } catch {
      // Non-blocking: teacher can always type subject/class directly
    } finally {
      setDetectingMeta(false);
    }
  }

  // Smooth teacher-friendly progress counter (0% -> 94% while waiting, 100% when finished)
  const isBusy = loading || outlineLoading;
  useEffect(() => {
    if (!isBusy) return;
    const interval = window.setInterval(() => {
      setProgressValue((prev) => {
        if (prev >= 94) return 94;
        const step = prev < 35 ? 7 : prev < 70 ? 5 : prev < 85 ? 2 : 1;
        return Math.min(94, prev + step);
      });
    }, 280);

    return () => window.clearInterval(interval);
  }, [isBusy]);

  function startProgress(mode: "cards" | "outline") {
    setProgressMode(mode);
    setProgressFinishing(false);
    setProgressValue(8);
  }

  function finishProgress(succeeded: boolean) {
    if (!succeeded) {
      setProgressMode(null);
      setProgressFinishing(false);
      setProgressValue(0);
      return;
    }
    setProgressValue(100);
    setProgressFinishing(true);
    window.setTimeout(() => {
      setProgressMode(null);
      setProgressFinishing(false);
      setProgressValue(0);
    }, 900);
  }

  // Gently auto-detect subject/class when a teacher pastes a lesson note
  useEffect(() => {
    if (hasUploadedFile) return;
    if (note.trim().length < 40) return;
    if (subjectTouchedByUser) return;
    const timer = window.setTimeout(() => {
      void runDetectMetadata(note, false);
    }, 900);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note, hasUploadedFile, subjectTouchedByUser]);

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
    setHasUploadedFile(false);
    setSubjectHint(null);
    setLevelHint(null);
    setSubjectTouchedByUser(false);
    setLevelTouchedByUser(false);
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
    setHasUploadedFile(false);
    setSubjectHint(null);
    setLevelHint(null);
    setSubjectTouchedByUser(true);
    setLevelTouchedByUser(true);
    setOutlineSections(null);
    setSelectedPointIds(new Set());
    setOutlineLowPointNotice(null);
    setCardLowPointNotice(null);
    setErrorMsg(null);
  }

  function handleClearUpload() {
    setHasUploadedFile(false);
    setShowUploads(false);
    setSectionNames(undefined);
    setSubjectHint(null);
    setLevelHint(null);
    if (!level.trim()) setLevel("Primary 4-6");
    showInfoToast("Upload cleared. Template options are back if you need them.");
  }

  function handleClearNote() {
    setNote("");
    setCards([]);
    setOutlineSections(null);
    setSelectedPointIds(new Set());
    setOutlineLowPointNotice(null);
    setCardLowPointNotice(null);
    setHasUploadedFile(false);
    setShowUploads(false);
    setSectionNames(undefined);
    setSubjectHint(null);
    setLevelHint(null);
    setModelUsed(null);
    lastDetectedTextRef.current = "";
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showInfoToast("Cleared note and cards from this browser.");
  }

  const selectedTemplate = useMemo(
    () => getTemplateById(selectedTemplateId, customTemplates),
    [selectedTemplateId, customTemplates]
  );

  const wordCount = useMemo(() => countNoteWords(note), [note]);
  const isLongNote = wordCount >= SHORT_NOTE_WORD_THRESHOLD;

  function validateBeforeRequest(): boolean {
    if (note.trim().length < 15) {
      setErrorMsg("Please paste or upload at least one short paragraph of your lesson note.");
      return false;
    }
    if (!level.trim()) {
      setErrorMsg("Please type the class level this lesson is for (for example Primary 4).");
      levelInputRef.current?.focus();
      return false;
    }
    if (!subject.trim()) {
      setErrorMsg("Please type the subject for this lesson.");
      return false;
    }
    return true;
  }

  async function handleFindKeyPoints() {
    setErrorMsg(null);
    setOutlineLowPointNotice(null);
    if (!validateBeforeRequest()) return;

    setOutlineLoading(true);
    startProgress("outline");
    let outlineOk = false;
    try {
      const res = await fetch("/api/outline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.trim(),
          level: level.trim(),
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
      outlineOk = true;
      showInfoToast(
        `${data.totalPoints ?? nextSelected.size} points found, ${nextSelected.size} selected.`
      );
    } catch {
      setErrorMsg(
        "No network connection or server error while outlining your note. Please try again."
      );
    } finally {
      setOutlineLoading(false);
      finishProgress(outlineOk);
    }
  }

  async function generateCardsRequest(chosenPoints?: SelectedPoint[], setLabel?: string) {
    setErrorMsg(null);
    setCardLowPointNotice(null);
    if (!validateBeforeRequest()) return;

    setLoading(true);
    startProgress("cards");
    let cardsOk = false;
    try {
      const res = await fetch("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.trim(),
          level: level.trim(),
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
      cardsOk = true;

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
      finishProgress(cardsOk);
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
        subject: subject.trim() || "Lesson",
        level: level.trim() || "Class",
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
          {/* Step 1: Lesson note + upload toggle cleanly paired */}
          <div className={styles.stepBlock} data-tour="studio-note">
            <div className={styles.stepHeader}>
              <label htmlFor="studio-note-input" className={styles.stepLabel}>
                <span className={styles.stepNum}>1</span>
                <span>{t.studio.lessonNoteLabel}</span>
              </label>

              <div className={styles.stepHeaderActions}>
                {note.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearNote}
                    className={styles.clearUploadBtn}
                  >
                    {t.studio.clearNoteBtn}
                  </button>
                )}
                {hasUploadedFile && (
                  <button
                    type="button"
                    onClick={handleClearUpload}
                    className={styles.clearUploadBtn}
                  >
                    {t.studio.clearUploadBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowUploads((v) => !v)}
                  className={styles.uploadToggleBtn}
                  aria-expanded={showUploads}
                >
                  <UploadIcon size={15} />
                  <span>{showUploads ? t.studio.hideUploadBtn : t.studio.uploadFilesBtn}</span>
                </button>
              </div>
            </div>

            {showUploads && (
              <div className={styles.uploadDrawer}>
                <UploadBox
                  onApplyText={(text, chosenSections, detected, isFreshUpload) => {
                    setNote(text);
                    setSectionNames(chosenSections);
                    setOutlineSections(null);
                    setSelectedPointIds(new Set());
                    setOutlineLowPointNotice(null);
                    setErrorMsg(null);
                    if (isFreshUpload) {
                      setHasUploadedFile(true);
                      applyDetectedMetadata(detected, "upload");
                      showInfoToast(
                        detected?.classDetected
                          ? "File loaded. Subject and class detected — check below."
                          : "File loaded. Please type the class level it is for."
                      );
                    } else {
                      showInfoToast("Updated text from your files.");
                    }
                  }}
                  onError={setErrorMsg}
                />
              </div>
            )}

            <textarea
              id="studio-note-input"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (outlineSections) {
                  setOutlineSections(null);
                  setSelectedPointIds(new Set());
                  setOutlineLowPointNotice(null);
                }
              }}
              rows={5}
              placeholder={t.studio.lessonNotePlaceholder}
              className={styles.textarea}
            />

            <div className={styles.noteSubRow}>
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

              <span className={styles.charCount}>
                {wordCount} {wordCount === 1 ? t.studio.wordSingular : t.studio.wordPlural}
                {isLongNote ? ` · ${t.studio.longNoteTag}` : ""}
              </span>
            </div>
          </div>

          {/* Step 2: Editable Subject (AI-detected) & Class level */}
          <div className={styles.stepBlock} data-tour="studio-selectors">
            <div className={styles.stepHeader}>
              <span className={styles.stepLabel}>
                <span className={styles.stepNum}>2</span>
                <span>{t.studio.subjectAndClassTitle}</span>
              </span>
              {note.trim().length >= 20 && (
                <button
                  type="button"
                  onClick={() => void runDetectMetadata(note, true)}
                  disabled={detectingMeta}
                  className={styles.detectLinkBtn}
                >
                  {detectingMeta ? t.studio.checkingNoteBtn : t.studio.detectFromNoteBtn}
                </button>
              )}
            </div>

            <div className={styles.selectors}>
              <div className={styles.field}>
                <label htmlFor="studio-subject" className={styles.labelRow}>
                  <BookOpenIcon size={15} />
                  <span className={styles.labelText}>{t.studio.subjectLabel}</span>
                </label>
                <input
                  id="studio-subject"
                  type="text"
                  list="studio-subject-options"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setSubjectTouchedByUser(true);
                    setSubjectHint(null);
                  }}
                  placeholder={t.studio.subjectPlaceholder}
                  maxLength={80}
                  className={styles.textInput}
                />
                <datalist id="studio-subject-options">
                  {SUBJECTS.map((subj) => (
                    <option key={subj} value={subj} />
                  ))}
                </datalist>
                {subjectHint && (
                  <p
                    className={
                      subjectHint.kind === "missing" ? styles.hintNeutral : styles.hintAi
                    }
                  >
                    {subjectHint.kind === "ai"
                      ? t.studio.detectedByAiHint
                      : subjectHint.kind === "heuristic"
                        ? t.studio.suggestedFromNoteHint
                        : t.studio.subjectNotFoundHint}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <label htmlFor="studio-level" className={styles.labelRow}>
                  <LayersIcon size={15} />
                  <span className={styles.labelText}>{t.studio.classLevelLabel}</span>
                </label>
                <input
                  ref={levelInputRef}
                  id="studio-level"
                  type="text"
                  list="studio-level-options"
                  value={level}
                  onChange={(e) => {
                    setLevel(e.target.value);
                    setLevelTouchedByUser(true);
                    if (e.target.value.trim()) {
                      setLevelHint(null);
                    }
                  }}
                  placeholder={t.studio.levelPlaceholder}
                  maxLength={40}
                  className={`${styles.textInput} ${
                    levelHint?.kind === "missing" && !level.trim() ? styles.textInputWarn : ""
                  }`}
                />
                <datalist id="studio-level-options">
                  {LEVEL_SUGGESTIONS.map((lvl) => (
                    <option key={lvl} value={lvl} />
                  ))}
                </datalist>
                {levelHint && (
                  <p
                    className={
                      levelHint.kind === "missing" ? styles.hintWarn : styles.hintAi
                    }
                  >
                    {levelHint.kind === "missing"
                      ? t.studio.classMissingHint
                      : t.studio.classFoundHint}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Template picker stays collapsed for simplicity and hides completely after a file upload */}
          {!hasUploadedFile && (
            <details className={styles.templateDisclosure} data-tour="studio-template">
              <summary className={styles.templateSummary}>
                <span>
                  {t.studio.cardStyleLabel} <strong>{selectedTemplate.name}</strong>
                </span>
                <span className={styles.templateSummaryAction}>{t.studio.changeStyleBtn}</span>
              </summary>
              <div className={styles.templateBody}>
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
            </details>
          )}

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

            <button
              type="button"
              onClick={handleLoadOfflineSample}
              className={styles.outlineBtn}
            >
              {t.studio.loadSampleBtn}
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
          </div>

          {progressMode && (
            <div
              className={`${styles.progressCard} ${
                progressFinishing ? styles.progressCardDone : ""
              }`}
              role="status"
              aria-live="polite"
            >
              <div className={styles.progressTop}>
                <span className={styles.progressLabel}>
                  {progressValue >= 100
                    ? t.studio.progressDone
                    : progressValue < 30
                      ? t.studio.progressReadingNote
                      : progressValue < 68
                        ? progressMode === "outline"
                          ? t.studio.progressFindingPoints
                          : t.studio.progressMakingCards
                        : t.studio.progressCheckingQuotes}
                </span>
                <span className={styles.progressPercent}>{progressValue}%</span>
              </div>
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progressValue}
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${progressValue}%` }}
                />
              </div>
            </div>
          )}

          <p className={styles.privacyHint}>{t.studio.privacyHint}</p>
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
            aria-label="Close notification"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      {/* Fullscreen Present Mode */}
      {isPresenting && cards.length > 0 && (
        <PresentMode
          cards={cards}
          subject={subject.trim() || "Lesson"}
          level={level.trim() || "Class"}
          onClose={() => setIsPresenting(false)}
        />
      )}

      {/* Print-only A4 Flashcard Sheet */}
      {cards.length > 0 && (
        <section className={`${styles.printSheet} print-only`} aria-hidden="true">
          {printPages.map((pageCards, pageIndex) => (
            <div key={pageIndex} className={styles.printPage}>
              <div className={styles.printGrid}>
                {pageCards.map((card, cardIdx) => (
                  <article key={card.id} className={styles.printCard}>
                    <header className={styles.printCardTop}>
                      <span className={styles.printType}>{card.type.toUpperCase()}</span>
                      <span className={styles.printStatus}>
                        {subject.trim()} · {level.trim()} · #{pageIndex * 4 + cardIdx + 1}
                      </span>
                    </header>
                    <div className={styles.printIconWrap}>
                      <CardVisualIcon
                        type={card.type}
                        title={card.title}
                        iconKey={card.emoji}
                        size={36}
                      />
                    </div>
                    <h3 className={styles.printTitle}>{card.title}</h3>
                    <p className={styles.printText}>{card.text}</p>
                    <p className={styles.printQuote}>
                      From note: &ldquo;{card.source_quote}&rdquo;
                    </p>
                  </article>
                ))}
              </div>
              <footer className={styles.printFooter}>
                Draft made by AI from your material. Teacher to check. · Page {pageIndex + 1} of{" "}
                {printPages.length}
              </footer>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
