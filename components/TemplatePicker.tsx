"use client";

import React, { useMemo, useRef, useState } from "react";
import { CustomSelect, type CustomSelectGroup, type CustomSelectOption } from "@/components/CustomSelect";
import { useLanguage } from "@/components/LanguageProvider";
import { LayersIcon } from "@/components/Icons";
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

const KIND_LABELS: Record<LessonTemplate["kind"], string> = {
  flashcard: "Flashcard",
  slides: "Slides",
  worksheet: "Worksheet",
};

const KIND_OPTIONS: CustomSelectOption[] = [
  { value: "flashcard", label: "Flashcard", description: "4 cards per page" },
  { value: "slides", label: "Slides", description: "Wide screen presentation" },
  { value: "worksheet", label: "Worksheet", description: "Printed class sheet" },
];

export function TemplatePicker({
  selectedId,
  customTemplates,
  onSelect,
  onSaveCustom,
  onError,
}: TemplatePickerProps) {
  const { t } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [extracting, setExtracting] = useState(false);
  const [draft, setDraft] = useState<LessonTemplate | null>(null);

  const templateGroups: CustomSelectGroup[] = useMemo(() => {
    const groups: CustomSelectGroup[] = [
      {
        label: t.studio.builtinGroupLabel,
        options: BUILTIN_TEMPLATES.map((tpl) => ({
          value: tpl.id,
          label: tpl.name,
          description: `${KIND_LABELS[tpl.kind]} · ${tpl.layout.cardsPerPrintPage}/page`,
        })),
      },
    ];

    if (customTemplates.length > 0) {
      groups.push({
        label: t.studio.savedGroupLabel,
        options: customTemplates.map((tpl) => ({
          value: tpl.id,
          label: tpl.name,
          description: `${KIND_LABELS[tpl.kind]} · Browser saved`,
        })),
      });
    }
    return groups;
  }, [customTemplates, t.studio.builtinGroupLabel, t.studio.savedGroupLabel]);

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

  function handleConfirmDraft() {
    if (!draft) return;
    const trimmedName = draft.name.trim();
    if (!trimmedName) {
      onError("Please enter a template name before saving.");
      return;
    }
    const cleanDraft: LessonTemplate = {
      ...draft,
      name: trimmedName,
    };
    onSaveCustom(cleanDraft);
    onSelect(cleanDraft.id);
    setDraft(null);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.field}>
          <CustomSelect
            id="studio-template"
            label={t.studio.templateLabel}
            value={selectedId}
            groups={templateGroups}
            onChange={onSelect}
            leadingIcon={<LayersIcon size={15} />}
          />
        </div>

        <input
          ref={fileRef}
          type="file"
          accept=".pptx,.pdf,.jpg,.jpeg,.png"
          onChange={handleSampleUpload}
          className={styles.hidden}
          aria-label={t.studio.uploadTemplateBtn}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={extracting}
          className={styles.uploadBtn}
        >
          {extracting ? t.studio.readingTemplateBtn : t.studio.uploadTemplateBtn}
        </button>
      </div>

      {draft && (
        <div className={styles.confirmBox} role="region" aria-label="Confirm your template">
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
            <div className={styles.confirmSelectSlot}>
              <CustomSelect
                id="template-draft-kind"
                label="Kind"
                value={draft.kind}
                options={KIND_OPTIONS}
                compact
                onChange={(val) =>
                  setDraft({
                    ...draft,
                    kind: val as LessonTemplate["kind"],
                  })
                }
              />
            </div>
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
            <button type="button" onClick={handleConfirmDraft} className={styles.saveBtn}>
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
        </div>
      )}
    </div>
  );
}
