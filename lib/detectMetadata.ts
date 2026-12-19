import { detectMetadataFromGemini } from "./gemini";

export interface NoteMetadataResult {
  subject: string | null;
  classLevel: string | null;
  classDetected: boolean;
  source: "ai" | "heuristic" | "none";
}

const CLASS_PATTERNS: Array<{ regex: RegExp; format: (m: RegExpMatchArray) => string }> = [
  {
    regex: /\b(?:primary|pry\.?)\s*([1-6])\s*(?:[-–to]+\s*([1-6]))?\b/i,
    format: (m) => (m[2] ? `Primary ${m[1]}-${m[2]}` : `Primary ${m[1]}`),
  },
  {
    regex: /\bbasic\s*([1-6])\s*(?:[-–to]+\s*([1-6]))?\b/i,
    format: (m) => (m[2] ? `Primary ${m[1]}-${m[2]}` : `Primary ${m[1]}`),
  },
  {
    regex: /\bjss\s*([1-3])\s*(?:[-–to]+\s*([1-3]))?\b/i,
    format: (m) => (m[2] ? `JSS ${m[1]}-${m[2]}` : `JSS ${m[1]}`),
  },
  {
    regex: /\bjs\s*([1-3])\b/i,
    format: (m) => `JSS ${m[1]}`,
  },
  {
    regex: /\b(?:sss|ss)\s*([1-3])\s*(?:[-–to]+\s*([1-3]))?\b/i,
    format: (m) => (m[2] ? `SSS ${m[1]}-${m[2]}` : `SSS ${m[1]}`),
  },
  {
    regex: /\bgrade\s*(\d{1,2})\b/i,
    format: (m) => `Grade ${m[1]}`,
  },
];

const SUBJECT_KEYWORDS: Array<{ subject: string; keywords: RegExp }> = [
  {
    subject: "Mathematics",
    keywords: /\b(fraction|decimal|equation|algebra|geometry|perimeter|area of|multiplication|subtraction|addition|division|angle|triangle)\b/i,
  },
  {
    subject: "Basic Science and Technology",
    keywords: /\b(photosynthesis|chlorophyll|roots take|leaves make|water cycle|evaporation|condensation|soil|mammal|insect|energy|magnet|electricity|matter|solid|liquid|gas)\b/i,
  },
  {
    subject: "Civic Education",
    keywords: /\b(road safety|zebra crossing|traffic|citizen|citizenship|right|duty|democracy|government|constitution|law|rule of law|discipline|national value|honesty)\b/i,
  },
  {
    subject: "Islamic Studies",
    keywords: /\b(islam|muslim|shahadah|salah|zakah|zakat|sawm|hajj|quran|surah|prophet muhammad|hadith|wudu|ramadan|allah)\b/i,
  },
  {
    subject: "Christian Religious Studies",
    keywords: /\b(bible|jesus|christ|gospel|parable|apostle|disciple|church|genesis|exodus|ten commandments|prayer|baptism)\b/i,
  },
  {
    subject: "English Studies",
    keywords: /\b(noun|pronoun|verb|adjective|adverb|preposition|conjunction|punctuation|comprehension|essay|letter writing|tense|synonym|antonym)\b/i,
  },
  {
    subject: "Social Studies",
    keywords: /\b(family|culture|tradition|marriage|community|drug abuse|transportation|communication|conflict|religion|ethnic)\b/i,
  },
  {
    subject: "Agricultural Science",
    keywords: /\b(crop|soil fertility|fertilizer|harvest|livestock|poultry|irrigation|weeding|farm tool|seedling|animal husbandry)\b/i,
  },
  {
    subject: "Physical and Health Education",
    keywords: /\b(hygiene|sanitation|first aid|exercise|nutrition|balanced diet|athletics|football|volleyball|posture|disease|malaria)\b/i,
  },
  {
    subject: "Computer/Digital Literacy",
    keywords: /\b(computer|keyboard|monitor|mouse|software|hardware|internet|browser|spreadsheet|algorithm|input device|output device)\b/i,
  },
  {
    subject: "Business Studies",
    keywords: /\b(bookkeeping|ledger|trade|commerce|entrepreneur|office practice|shorthand|keyboarding|banking|insurance)\b/i,
  },
  {
    subject: "Arabic Language",
    keywords: /[\u0600-\u06FF]/,
  },
];

export function detectMetadataHeuristic(text: string): NoteMetadataResult {
  const sample = text.slice(0, 3000);

  let classLevel: string | null = null;
  for (const rule of CLASS_PATTERNS) {
    const match = sample.match(rule.regex);
    if (match) {
      classLevel = rule.format(match);
      break;
    }
  }

  let subject: string | null = null;
  for (const entry of SUBJECT_KEYWORDS) {
    if (entry.keywords.test(sample)) {
      subject = entry.subject;
      break;
    }
  }

  return {
    subject,
    classLevel,
    classDetected: Boolean(classLevel),
    source: subject || classLevel ? "heuristic" : "none",
  };
}

/**
 * Uses Gemini to detect subject and explicitly stated class level from a note,
 * falling back cleanly to lightweight keyword/regex detection on error or missing key.
 */
export async function detectNoteMetadata(text: string): Promise<NoteMetadataResult> {
  const trimmed = text.trim();
  if (trimmed.length < 20) {
    return { subject: null, classLevel: null, classDetected: false, source: "none" };
  }

  const heuristic = detectMetadataHeuristic(trimmed);

  try {
    const { metadata } = await detectMetadataFromGemini(trimmed);
    const detectedSubject = metadata.subject || heuristic.subject;
    const detectedClass = metadata.classFoundInNote
      ? metadata.classLevel
      : heuristic.classLevel;

    return {
      subject: detectedSubject || null,
      classLevel: detectedClass || null,
      classDetected: Boolean(detectedClass),
      source: detectedSubject || detectedClass ? "ai" : "none",
    };
  } catch {
    return heuristic;
  }
}
