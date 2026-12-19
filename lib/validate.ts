import { z } from "zod";
import { LOCALES } from "./i18n";
import { LessonTemplateSchema } from "./templates";

export const CARD_TYPES = ["do", "dont", "fact", "step", "vocab"] as const;
export type CardType = (typeof CARD_TYPES)[number];

export interface LessonCard {
  id: string;
  type: CardType;
  emoji: string;
  title: string;
  text: string;
  source_quote: string;
  approved: boolean;
  question?: string;
  answer?: string;
  section?: string;
}

export const SelectedPointSchema = z.object({
  id: z.string().trim().min(1).max(60),
  sectionTitle: z.string().trim().max(120).optional(),
  title: z.string().trim().min(1).max(100),
  summary: z.string().trim().min(1).max(320),
  source_quote: z.string().trim().min(1).max(360),
  importance: z.enum(["core", "extra"]).optional(),
});

export type SelectedPoint = z.infer<typeof SelectedPointSchema>;

export const CardRequestSchema = z.object({
  subject: z
    .string()
    .trim()
    .min(1, "Please type the subject for this lesson.")
    .max(80, "Subject name is too long (max 80 characters)."),
  level: z
    .string()
    .trim()
    .min(1, "Please type the class level this lesson is for.")
    .max(40, "Class level is too long (max 40 characters)."),
  note: z
    .string()
    .trim()
    .min(15, "Please paste at least 15 characters from your lesson note.")
    .max(120000, "Your lesson note is too long (max 120,000 characters). Please shorten it."),
  template: LessonTemplateSchema.optional(),
  sectionNames: z.array(z.string().trim().max(80)).max(12).optional(),
  selectedPoints: z.array(SelectedPointSchema).min(1).max(24).optional(),
  language: z.enum(LOCALES).optional(),
});

export const RawCardSchema = z.object({
  type: z.enum(CARD_TYPES),
  emoji: z.string().trim().min(1).max(16),
  title: z.string().trim().min(1).max(80),
  text: z.string().trim().min(1).max(240),
  source_quote: z.string().trim().min(1).max(300),
  question: z.string().trim().max(180).optional(),
  answer: z.string().trim().max(180).optional(),
  section: z.string().trim().max(60).optional(),
});

function normalizeForQuoteMatch(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Checks case-insensitively whether a candidate source_quote appears in the teacher's note.
 */
export function quoteExistsInNote(quote: string, note: string): boolean {
  const normQuote = normalizeForQuoteMatch(quote);
  if (normQuote.length < 3) {
    return false;
  }
  const normNote = normalizeForQuoteMatch(note);
  return normNote.includes(normQuote);
}

export type ValidationResult =
  | {
      ok: true;
      cards: LessonCard[];
      droppedCount: number;
    }
  | {
      ok: false;
      error: string;
      droppedCount: number;
    };

export interface CardValidationOptions {
  minCards?: number;
  maxCards?: number;
}

/**
 * Validates raw model JSON against the card schema, drops any card lacking a
 * verbatim source_quote in the teacher's note, caps at maxCards (default 8),
 * and requires at least minCards (default 2).
 */
export function validateAndFilterCards(
  rawCards: unknown,
  note: string,
  options: CardValidationOptions = {}
): ValidationResult {
  const minCards = options.minCards ?? 2;
  const maxCards = options.maxCards ?? 8;

  if (!Array.isArray(rawCards)) {
    return {
      ok: false,
      error: "Could not read cards from the AI response. Please try again.",
      droppedCount: 0,
    };
  }

  const validCards: LessonCard[] = [];
  let droppedCount = 0;

  for (let i = 0; i < rawCards.length; i++) {
    const parsed = RawCardSchema.safeParse(rawCards[i]);
    if (!parsed.success) {
      droppedCount++;
      continue;
    }

    const item = parsed.data;
    if (!quoteExistsInNote(item.source_quote, note)) {
      droppedCount++;
      continue;
    }

    if (validCards.length < maxCards) {
      validCards.push({
        id: `card-${validCards.length + 1}`,
        type: item.type,
        emoji: item.emoji.trim(),
        title: item.title.trim(),
        text: item.text.trim(),
        source_quote: item.source_quote.trim(),
        approved: false,
        ...(item.question?.trim() ? { question: item.question.trim() } : {}),
        ...(item.answer?.trim() ? { answer: item.answer.trim() } : {}),
        ...(item.section?.trim() ? { section: item.section.trim() } : {}),
      });
    }
  }

  if (validCards.length < minCards) {
    return {
      ok: false,
      error:
        "Not enough grounded points found in your note. Please add more detail from your lesson note and try again.",
      droppedCount,
    };
  }

  return {
    ok: true,
    cards: validCards,
    droppedCount,
  };
}
