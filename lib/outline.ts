import { z } from "zod";
import { LOCALES } from "./i18n";
import { splitIntoSections, type NoteSection } from "./sections";
import { quoteExistsInNote, type SelectedPoint } from "./validate";

export const SHORT_NOTE_WORD_THRESHOLD = 300;
export const OUTLINE_CHUNK_MAX_WORDS = 1500;
export const MAX_CARDS_PER_SET = 8;
export const MAX_SLIDES_PER_SET = 6;

export type PointImportance = "core" | "extra";

export interface OutlinePoint {
  id: string;
  sectionTitle: string;
  title: string;
  summary: string;
  source_quote: string;
  importance: PointImportance;
}

export interface OutlineSection {
  id: string;
  title: string;
  points: OutlinePoint[];
}

export interface PointSet {
  id: string;
  label: string;
  points: OutlinePoint[];
}

export const OutlineRequestSchema = z.object({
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
    .min(15, "Please paste or upload at least 15 characters from your lesson note.")
    .max(
      120000,
      "Your lesson note is too long (max 120,000 characters). Pick fewer sections or split it first."
    ),
  language: z.enum(LOCALES).optional(),
});

export const RawOutlinePointSchema = z.object({
  title: z.string().trim().min(1).max(90),
  summary: z.string().trim().min(1).max(260),
  source_quote: z.string().trim().min(1).max(340),
  importance: z.enum(["core", "extra"]).default("core"),
});

export const RawOutlineSectionSchema = z.object({
  title: z.string().trim().min(1).max(100),
  points: z.array(RawOutlinePointSchema).min(1).max(10),
});

export const RawOutlineResponseSchema = z.object({
  sections: z.array(RawOutlineSectionSchema).min(1).max(16),
});

export function countNoteWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Splits a note by headings or ~1,500-word boundaries and greedily combines
 * small adjacent sections so each Gemini outline request stays <= maxWordsPerChunk words.
 */
export function groupChunksForOutline(
  rawText: string,
  maxWordsPerChunk = OUTLINE_CHUNK_MAX_WORDS
): NoteSection[] {
  const cleaned = rawText.replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];

  const totalWords = countNoteWords(cleaned);
  if (totalWords <= maxWordsPerChunk) {
    return [
      {
        id: "chunk-1",
        title: "Lesson note",
        text: cleaned,
        wordCount: totalWords,
      },
    ];
  }

  const rawSections = splitIntoSections(cleaned, maxWordsPerChunk);
  if (rawSections.length <= 1) return rawSections;

  const grouped: NoteSection[] = [];
  let bufferTitle = rawSections[0].title;
  let bufferTexts: string[] = [rawSections[0].text];
  let bufferWords = rawSections[0].wordCount;

  for (let i = 1; i < rawSections.length; i++) {
    const sec = rawSections[i];
    if (bufferWords + sec.wordCount <= maxWordsPerChunk) {
      bufferTexts.push(sec.text);
      bufferWords += sec.wordCount;
    } else {
      grouped.push({
        id: `chunk-${grouped.length + 1}`,
        title: bufferTitle,
        text: bufferTexts.join("\n\n"),
        wordCount: bufferWords,
      });
      bufferTitle = sec.title;
      bufferTexts = [sec.text];
      bufferWords = sec.wordCount;
    }
  }

  if (bufferTexts.length > 0) {
    grouped.push({
      id: `chunk-${grouped.length + 1}`,
      title: bufferTitle,
      text: bufferTexts.join("\n\n"),
      wordCount: bufferWords,
    });
  }

  return grouped;
}

export type OutlineValidationResult =
  | {
      ok: true;
      sections: OutlineSection[];
      totalPoints: number;
      coreCount: number;
      droppedCount: number;
    }
  | {
      ok: false;
      error: string;
      droppedCount: number;
    };

/**
 * Validates raw Gemini outline JSON with Zod, rejects any point without a
 * verbatim source_quote in sourceText (case-insensitive), and caps each section at 5 points.
 */
export function validateAndFilterOutline(
  raw: unknown,
  sourceText: string,
  chunkIndex = 0
): OutlineValidationResult {
  const parsed = RawOutlineResponseSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Could not read a valid lesson outline from the AI response.",
      droppedCount: 0,
    };
  }

  const sections: OutlineSection[] = [];
  let droppedCount = 0;
  let totalPoints = 0;
  let coreCount = 0;

  for (let sIdx = 0; sIdx < parsed.data.sections.length; sIdx++) {
    const rawSection = parsed.data.sections[sIdx];
    const cleanPoints: OutlinePoint[] = [];

    for (let pIdx = 0; pIdx < rawSection.points.length; pIdx++) {
      const pt = rawSection.points[pIdx];
      if (!quoteExistsInNote(pt.source_quote, sourceText)) {
        droppedCount++;
        continue;
      }

      if (cleanPoints.length < 5) {
        const importance: PointImportance = pt.importance === "extra" ? "extra" : "core";
        if (importance === "core") coreCount++;
        totalPoints++;

        cleanPoints.push({
          id: `c${chunkIndex + 1}-s${sIdx + 1}-p${cleanPoints.length + 1}`,
          sectionTitle: rawSection.title.trim(),
          title: pt.title.trim(),
          summary: pt.summary.trim(),
          source_quote: pt.source_quote.trim(),
          importance,
        });
      }
    }

    if (cleanPoints.length > 0) {
      sections.push({
        id: `c${chunkIndex + 1}-s${sIdx + 1}`,
        title: rawSection.title.trim(),
        points: cleanPoints,
      });
    }
  }

  if (totalPoints === 0) {
    return {
      ok: false,
      error:
        "No points could be matched to exact words in your lesson note. Check your note and try again.",
      droppedCount,
    };
  }

  return {
    ok: true,
    sections,
    totalPoints,
    coreCount,
    droppedCount,
  };
}

/**
 * Splits chosen points into balanced sets (one set per section, or further chunked
 * when a single section exceeds maxPerSet).
 */
export function splitSelectedPointsIntoSets(
  sections: OutlineSection[],
  selectedIds: Set<string>,
  maxPerSet: number
): PointSet[] {
  const safeMax = Math.max(1, maxPerSet);
  const sets: PointSet[] = [];

  for (const sec of sections) {
    const chosen = sec.points.filter((p) => selectedIds.has(p.id));
    if (chosen.length === 0) continue;

    if (chosen.length <= safeMax) {
      sets.push({
        id: `set-${sets.length + 1}`,
        label: sec.title,
        points: chosen,
      });
    } else {
      for (let i = 0; i < chosen.length; i += safeMax) {
        const partNum = Math.floor(i / safeMax) + 1;
        sets.push({
          id: `set-${sets.length + 1}`,
          label: `${sec.title} (Part ${partNum})`,
          points: chosen.slice(i, i + safeMax),
        });
      }
    }
  }

  return sets;
}

export function flattenSelectedPoints(
  sections: OutlineSection[],
  selectedIds: Set<string>
): SelectedPoint[] {
  const selected: SelectedPoint[] = [];
  for (const sec of sections) {
    for (const pt of sec.points) {
      if (selectedIds.has(pt.id)) {
        selected.push({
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
  return selected;
}
