"use client";

import React, { useRef, useState } from "react";
import {
  BUILTIN_TEMPLATES,
  type LessonTemplate,
} from "@/lib/templates";
import styles from "./TemplatePicker.module.css";

interface TemplatePickerProps {
  selectedId: string;
  customTemplates: LessonTemplate[];
  onSelect: (id: string) => void;
  onSaveCustom: (template: LessonTemplate) => void;
  onError: (msg: string) => void;
}

export function TemplatePicker({
  selectedId,
  customTemplates,
  onSelect,
  onSaveCustom,
  onError,
}: TemplatePickerProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [extracting, setExtracting] = useState(false);
  const [draft, setDraft] = useState<LessonTemplate | null>(null);

  async function handleSampleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setExtracting(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/template", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        template?: LessonTemplate;
        error?: string;
      };

      if (!res.ok || !data.template) {
        onError(data.error || "Could not read a template from that file.");
        return;
      }

      setDraft(data.template);
    } catch {
      onError("Network error while reading your template sample.");
    } finally {
      setExtracting(false);
    }
  }

  function handleConfirmDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    onSaveCustom(draft);
    onSelect(draft.id);
    setDraft(null);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>Template</span>
          <select
            value={selectedId}
            onChange={(e) => onSelect(e.target.value)}
            className={styles.select}
          >
            <optgroup label="Built-in sample templates (not official)">
              {BUILTIN_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </optgroup>
            {customTemplates.length > 0 && (
              <optgroup label="My saved templates">
                {customTemplates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </label>

        <input
          ref={fileRef}
          type="file"
          accept=".pptx,.pdf,.jpg,.jpeg,.png"
          onChange={handleSampleUpload}
          className={styles.hidden}
          aria-label="Upload a sample template"
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={extracting}
          className={styles.uploadBtn}
        >
          {extracting ? "Reading..." : "Upload a template"}
        </button>
      </div>

      {draft && (
        <form onSubmit={handleConfirmDraft} className={styles.confirmBox}>
          <p className={styles.confirmTitle}>Confirm your template (saved in browser only)</p>
          <div className={styles.confirmGrid}>
            <label className={styles.confirmLabel}>
              Template name
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                required
                className={styles.input}
              />
            </label>
            <label className={styles.confirmLabel}>
              Kind
              <select
                value={draft.kind}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    kind: e.target.value as LessonTemplate["kind"],
                  })
                }
                className={styles.input}
              >
                <option value="flashcard">Flashcard</option>
                <option value="slides">Slides</option>
                <option value="worksheet">Worksheet</option>
              </select>
            </label>
            <label className={styles.confirmLabel}>
              Header wording
              <input
                type="text"
                value={draft.style.headerText}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    style: { ...draft.style, headerText: e.target.value },
                  })
                }
                className={styles.input}
              />
            </label>
            <label className={styles.confirmLabel}>
              Colour
              <input
                type="color"
                value={draft.style.primaryColour}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    style: { ...draft.style, primaryColour: e.target.value },
                  })
                }
                className={styles.colorInput}
              />
            </label>
          </div>
          <div className={styles.confirmActions}>
            <button type="submit" className={styles.saveBtn}>
              Save template
            </button>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className={styles.cancelBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
