import { buildCardsSystemPrompt, buildCardsUserPrompt } from "./prompts";
import type { LessonTemplate } from "./templates";

export const PRIMARY_MODEL = "gemini-3.8-flash";
export const FALLBACK_MODEL = "gemini-3.5-flash-lite";

const CARD_RESPONSE_SCHEMA = {
  type: "ARRAY",
  items: {
    type: "OBJECT",
    properties: {
      type: {
        type: "STRING",
        enum: ["do", "dont", "fact", "step", "vocab"],
      },
      emoji: { type: "STRING" },
      title: { type: "STRING" },
      text: { type: "STRING" },
      source_quote: { type: "STRING" },
      question: { type: "STRING" },
      answer: { type: "STRING" },
      section: { type: "STRING" },
    },
    required: ["type", "emoji", "title", "text", "source_quote"],
  },
};

export class GeminiAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GeminiAuthError";
  }
}

export class GeminiRateLimitError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GeminiRateLimitError";
  }
}

export class GeminiBusyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GeminiBusyError";
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGenerateContent(
  apiKey: string,
  model: string,
  subject: string,
  level: string,
  note: string,
  timeoutMs: number,
  template?: LessonTemplate,
  sectionNames?: string[]
): Promise<unknown> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: buildCardsSystemPrompt(level, template) }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: buildCardsUserPrompt(subject, level, note, sectionNames) }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: CARD_RESPONSE_SCHEMA,
        },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Network timeout";
    throw new GeminiBusyError(`${model} timed out or failed to connect: ${msg}`);
  }

  if (res.status === 400 || res.status === 401 || res.status === 403) {
    const errText = await res.text().catch(() => "");
    throw new GeminiAuthError(
      `Gemini API rejected the request (HTTP ${res.status}). Please verify GEMINI_API_KEY in Google AI Studio. ${errText.slice(0, 120)}`
    );
  }

  if (res.status === 429) {
    throw new GeminiRateLimitError(`Gemini rate limit reached on ${model} (HTTP 429).`);
  }

  if (res.status === 503 || res.status === 502 || res.status === 504) {
    throw new GeminiBusyError(`Gemini ${model} is temporarily busy (HTTP ${res.status}).`);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini API error (HTTP ${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("Gemini returned an empty response.");
  }

  return JSON.parse(rawText);
}

/**
 * Generates raw card JSON from Gemini using the primary Flash model with
 * 429 exponential backoff (1s, 2s, 4s), 8s timeout, and fallback to Flash Lite.
 */
export async function generateCardsFromGemini(
  subject: string,
  level: string,
  note: string,
  template?: LessonTemplate,
  sectionNames?: string[]
): Promise<{ rawCards: unknown; modelUsed: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiAuthError(
      "GEMINI_API_KEY is missing on the server. Add it to .env.local or Vercel environment variables."
    );
  }

  const backoffDelays = [1000, 2000, 4000];

  for (let attempt = 0; attempt <= backoffDelays.length; attempt++) {
    try {
      const rawCards = await callGenerateContent(
        apiKey,
        PRIMARY_MODEL,
        subject,
        level,
        note,
        4000,
        template,
        sectionNames
      );
      return { rawCards, modelUsed: PRIMARY_MODEL };
    } catch (err) {
      if (err instanceof GeminiAuthError) {
        throw err;
      }
      if (err instanceof GeminiRateLimitError && attempt < backoffDelays.length) {
        await sleep(backoffDelays[attempt]);
        continue;
      }
      break;
    }
  }

  // Fallback model (fast Flash Lite) with one brief retry on transient 429/503
  try {
    const rawCards = await callGenerateContent(
      apiKey,
      FALLBACK_MODEL,
      subject,
      level,
      note,
      12000,
      template,
      sectionNames
    );
    return { rawCards, modelUsed: FALLBACK_MODEL };
  } catch (err) {
    if (err instanceof GeminiRateLimitError || err instanceof GeminiBusyError) {
      await sleep(1000);
      const rawCards = await callGenerateContent(
        apiKey,
        FALLBACK_MODEL,
        subject,
        level,
        note,
        12000,
        template,
        sectionNames
      );
      return { rawCards, modelUsed: FALLBACK_MODEL };
    }
    throw err;
  }
}
