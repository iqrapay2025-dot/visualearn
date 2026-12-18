import { z } from "zod";
import genericFlashcard from "../templates/generic-flashcard.json";
import doDontCard from "../templates/do-dont-card.json";
import vocabularyCard from "../templates/vocabulary-card.json";
import lessonSlides from "../templates/lesson-slides.json";
import printableWorksheet from "../templates/printable-worksheet.json";

export const TemplateFieldSchema = z.object({
  key: z.string().trim().min(1).max(40),
  max: z.number().int().positive().max(500).optional(),
  optional: z.boolean().optional(),
});

export const LessonTemplateSchema = z.object({
  id: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(80),
  kind: z.enum(["flashcard", "slides", "worksheet"]),
  source: z.string().trim().min(1).max(160),
  fields: z.array(TemplateFieldSchema).min(1).max(12),
  layout: z.object({
    orientation: z.enum(["landscape", "portrait"]),
    cardsPerPrintPage: z.number().int().min(1).max(8),
    slideSections: z.array(z.string().trim().min(1).max(60)).max(12),
  }),
  style: z.object({
    headerText: z.string().max(100),
    footerText: z.string().max(140),
    logoSlot: z.boolean(),
    primaryColour: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/, "Use a 6-digit hex colour like #14274E")
      .default("#14274E"),
  }),
  rules: z.array(z.string().trim().min(1).max(180)).min(1).max(10),
});

export type LessonTemplate = z.infer<typeof LessonTemplateSchema>;

export const BUILTIN_TEMPLATES: LessonTemplate[] = [
  LessonTemplateSchema.parse(genericFlashcard),
  LessonTemplateSchema.parse(doDontCard),
  LessonTemplateSchema.parse(vocabularyCard),
  LessonTemplateSchema.parse(lessonSlides),
  LessonTemplateSchema.parse(printableWorksheet),
];

export const DEFAULT_TEMPLATE_ID = "generic-flashcard";

const CUSTOM_TEMPLATES_STORAGE_KEY = "visuallearn:custom-templates:v1";

export function isBuiltinTemplate(templateId: string): boolean {
  return BUILTIN_TEMPLATES.some((t) => t.id === templateId);
}

export function getTemplateById(
  id: string,
  customTemplates: LessonTemplate[] = []
): LessonTemplate {
  return (
    customTemplates.find((t) => t.id === id) ||
    BUILTIN_TEMPLATES.find((t) => t.id === id) ||
    BUILTIN_TEMPLATES[0]
  );
}

export function loadCustomTemplates(): LessonTemplate[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_TEMPLATES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid: LessonTemplate[] = [];
    for (const item of parsed) {
      const check = LessonTemplateSchema.safeParse(item);
      if (check.success) valid.push(check.data);
    }
    return valid;
  } catch {
    return [];
  }
}

export function saveCustomTemplate(template: LessonTemplate): LessonTemplate[] {
  const existing = loadCustomTemplates().filter((t) => t.id !== template.id);
  const next = [template, ...existing];
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CUSTOM_TEMPLATES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private browsing errors
    }
  }
  return next;
}

export function deleteCustomTemplate(id: string): LessonTemplate[] {
  const next = loadCustomTemplates().filter((t) => t.id !== id);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CUSTOM_TEMPLATES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }
  return next;
}
