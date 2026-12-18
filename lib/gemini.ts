import { buildCardsSystemPrompt, buildCardsUserPrompt } from "./prompts";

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

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGenerateContent(
  apiKey: string,
  model: string,
  subject: string,
  level: string,
  note: string
): Promise<unknown> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildCardsSystemPrompt(level) }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: buildCardsUserPrompt(subject, level, note) }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
        responseSchema: CARD_RESPONSE_SCHEMA,
      },
    }),
  });

  if (res.status === 400 || res.status === 401 || res.status === 403) {
    const errText = await res.text().catch(() => "");
    throw new GeminiAuthError(
      `Gemini API rejected the request (HTTP ${res.status}). Please verify GEMINI_API_KEY in Google AI Studio. ${errText.slice(0, 120)}`
    );
  }

  if (res.status === 429) {
    throw new GeminiRateLimitError(`Gemini rate limit reached on ${model} (HTTP 429).`);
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
 * 429 exponential backoff (1s, 2s, 4s) and fallback to Flash Lite.
 */
export async function generateCardsFromGemini(
  subject: string,
  level: string,
  note: string
): Promise<{ rawCards: unknown; modelUsed: string }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new GeminiAuthError(
      "GEMINI_API_KEY is missing on the server. Add it to .env.local or Vercel environment variables."
    );
  }

  const backoffDelays = [1000, 2000, 4000];
  let lastError: unknown;

  for (let attempt = 0; attempt <= backoffDelays.length; attempt++) {
    try {
      const rawCards = await callGenerateContent(
        apiKey,
        PRIMARY_MODEL,
        subject,
        level,
        note
      );
      return { rawCards, modelUsed: PRIMARY_MODEL };
    } catch (err) {
      if (err instanceof GeminiAuthError) {
        throw err;
      }
      lastError = err;
      if (err instanceof GeminiRateLimitError && attempt < backoffDelays.length) {
        await sleep(backoffDelays[attempt]);
        continue;
      }
      break;
    }
  }

  // Fallback model after primary retries or non-auth failure
  const rawCards = await callGenerateContent(
    apiKey,
    FALLBACK_MODEL,
    subject,
    level,
    note
  );
  return { rawCards, modelUsed: FALLBACK_MODEL };
}
