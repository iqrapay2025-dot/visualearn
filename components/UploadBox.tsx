"use client";

import React, { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { NoteMetadataResult } from "@/lib/detectMetadata";
import type { ExtractedFileResult } from "@/lib/extract";
import type { NoteSection } from "@/lib/sections";
import { UploadIcon } from "@/components/Icons";
import styles from "./UploadBox.module.css";

interface UploadBoxProps {
  onApplyText: (
    text: string,
    sectionNames?: string[],
    detected?: NoteMetadataResult,
    isFreshUpload?: boolean
  ) => void;
  onError: (message: string) => void;
}

export function UploadBox({ onApplyText, onError }: UploadBoxProps) {
  const { t } = useLanguage();
  const inputRef = useRef<HTMLInputElement>(null);
  const [extracting, setExtracting] = useState(false);
  const [files, setFiles] = useState<ExtractedFileResult[]>([]);
  const [sections, setSections] = useState<NoteSection[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  async function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files || []);
    e.target.value = "";
    if (picked.length === 0) return;

    if (picked.length > 5) {
      onError("Please choose up to 5 files at once.");
      return;
    }

    setExtracting(true);
    try {
      const formData = new FormData();
      for (const f of picked) {
        formData.append("files", f);
      }

      const res = await fetch("/api/extract", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        files?: ExtractedFileResult[];
        sections?: NoteSection[];
        combinedText?: string;
        detected?: NoteMetadataResult;
        error?: string;
      };

      if (!res.ok || !data.files || !data.sections) {
        onError(data.error || "Could not read those files.");
        return;
      }

      setFiles(data.files);
      setSections(data.sections);
      const initialSelected = data.sections.slice(0, 2).map((s) => s.id);
      setSelectedIds(initialSelected);

      // Apply automatically if short (1 section)
      if (data.sections.length <= 1 && data.combinedText) {
        onApplyText(
          data.combinedText,
          data.sections.map((s) => s.title),
          data.detected,
          true
        );
      } else {
        const chosen = data.sections.filter((s) => initialSelected.includes(s.id));
        onApplyText(
          chosen.map((s) => s.text).join("\n\n"),
          chosen.map((s) => s.title),
          data.detected,
          true
        );
      }
    } catch {
      onError("Network error while reading files. You can paste your note directly instead.");
    } finally {
      setExtracting(false);
    }
  }

  function updateSectionSelection(id: string) {
    const nextIds = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];
    setSelectedIds(nextIds);
    const chosen = sections.filter((s) => nextIds.includes(s.id));
    onApplyText(
      chosen.map((s) => s.text).join("\n\n"),
      chosen.map((s) => s.title)
    );
  }

  function updateFilePreviewText(index: number, nextText: string) {
    const updatedFiles = files.map((f, idx) =>
      idx === index ? { ...f, text: nextText } : f
    );
    setFiles(updatedFiles);
    onApplyText(updatedFiles.map((f) => f.text).join("\n\n"));
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.topRow}>
        <div>
          <span className={styles.title}>{t.studio.uploadBoxTitle}</span>
          <p className={styles.sub}>{t.studio.uploadBoxSub}</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.docx,.pptx,.txt,.jpg,.jpeg,.png"
          onChange={handleFilePick}
          className={styles.hidden}
          aria-label={t.studio.uploadBoxTitle}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={extracting}
          className={styles.uploadBtn}
        >
          <UploadIcon size={16} />
          <span>{extracting ? t.studio.readingFilesBtn : t.studio.chooseFilesBtn}</span>
        </button>
      </div>

      <p className={styles.notices}>{t.studio.uploadNotice}</p>

      {files.length > 0 && (
        <div className={styles.previewList}>
          {files.map((file, idx) => (
            <details key={`${file.name}-${idx}`} className={styles.fileBox}>
              <summary className={styles.fileSummary}>
                <span>{file.name}</span>
                <span className={styles.methodTag}>
                  {file.method === "ocr" ? "Photo OCR" : "Text extracted"}
                </span>
              </summary>
              <textarea
                value={file.text}
                onChange={(e) => updateFilePreviewText(idx, e.target.value)}
                rows={4}
                className={styles.previewText}
                aria-label={`Preview extracted text from ${file.name}`}
              />
            </details>
          ))}
        </div>
      )}

      {sections.length > 1 && (
        <div className={styles.sectionPicker}>
          <p className={styles.pickerTitle}>
            {t.studio.pickSectionsTitle} ({selectedIds.length} {t.outline.ofWord}{" "}
            {sections.length}):
          </p>
          <div className={styles.sectionGrid}>
            {sections.map((sec) => {
              const checked = selectedIds.includes(sec.id);
              return (
                <label
                  key={sec.id}
                  className={`${styles.sectionChip} ${checked ? styles.sectionChecked : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => updateSectionSelection(sec.id)}
                  />
                  <span>
                    {sec.title} ({sec.wordCount} words)
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
