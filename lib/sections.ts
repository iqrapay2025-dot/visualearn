export interface NoteSection {
  id: string;
  title: string;
  text: string;
  wordCount: number;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function isHeadingLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 80) return false;
  if (/^#{1,4}\s+\S/.test(trimmed)) return true;
  if (/^(unit|topic|chapter|lesson|week|part|section)\s+\d+/i.test(trimmed)) return true;
  if (/^\d+\.\s+[A-Z]/.test(trimmed) && trimmed.split(/\s+/).length <= 8) return true;
  if (
    trimmed.length >= 4 &&
    trimmed.length <= 50 &&
    trimmed === trimmed.toUpperCase() &&
    /[A-Z]/.test(trimmed)
  ) {
    return true;
  }
  return false;
}

function splitChunkByWordLimit(
  title: string,
  text: string,
  maxWords: number,
  startIndex: number
): NoteSection[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) {
    return [
      {
        id: `sec-${startIndex}`,
        title,
        text: text.trim(),
        wordCount: words.length,
      },
    ];
  }

  const out: NoteSection[] = [];
  for (let i = 0; i < words.length; i += maxWords) {
    const slice = words.slice(i, i + maxWords).join(" ");
    const partNum = Math.floor(i / maxWords) + 1;
    out.push({
      id: `sec-${startIndex + out.length}`,
      title: `${title} (Part ${partNum})`,
      text: slice,
      wordCount: Math.min(maxWords, words.length - i),
    });
  }
  return out;
}

/**
 * Splits long lesson material by headings or ~1,500-word sections so teachers
 * can pick which sections to turn into classroom cards.
 */
export function splitIntoSections(
  rawText: string,
  maxWordsPerSection = 1500
): NoteSection[] {
  const text = rawText.replace(/\r\n/g, "\n").trim();
  if (!text) return [];

  const lines = text.split("\n");
  const rawGroups: Array<{ title: string; lines: string[] }> = [];
  let currentTitle = "Lesson notes";
  let currentLines: string[] = [];

  for (const line of lines) {
    if (isHeadingLine(line) && currentLines.join(" ").trim().length > 40) {
      rawGroups.push({ title: currentTitle, lines: currentLines });
      currentTitle = line.replace(/^#+\s*/, "").trim();
      currentLines = [line];
    } else {
      if (rawGroups.length === 0 && currentLines.length === 0 && isHeadingLine(line)) {
        currentTitle = line.replace(/^#+\s*/, "").trim();
      }
      currentLines.push(line);
    }
  }

  if (currentLines.join(" ").trim().length > 0) {
    rawGroups.push({ title: currentTitle, lines: currentLines });
  }

  const sections: NoteSection[] = [];
  for (const group of rawGroups) {
    const body = group.lines.join("\n").trim();
    if (!body) continue;
    const chunks = splitChunkByWordLimit(
      group.title,
      body,
      maxWordsPerSection,
      sections.length + 1
    );
    sections.push(...chunks);
  }

  return sections.map((sec, idx) => ({
    ...sec,
    id: `sec-${idx + 1}`,
    wordCount: countWords(sec.text),
  }));
}
