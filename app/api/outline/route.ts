import { NextRequest, NextResponse } from "next/server";
import {
  GeminiAuthError,
  GeminiBusyError,
  GeminiInvalidJsonError,
  GeminiRateLimitError,
  generateOutlineChunkFromGemini,
} from "@/lib/gemini";
import {
  groupChunksForOutline,
  OutlineRequestSchema,
  type OutlineSection,
  validateAndFilterOutline,
} from "@/lib/outline";
import { checkRateLimit } from "@/lib/rateLimit";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "local";
}

async function outlineSingleChunkWithRetry(
  subject: string,
  level: string,
  chunkText: string,
  chunkLabel: string,
  chunkIndex: number,
  language?: "en" | "yo" | "ig" | "ha"
) {
  let lastError = "Could not build an outline for your lesson note. Please try again.";
  let lastDropped = 0;

  // Attempt up to 2 times if schema validation fails
  for (let attempt = 0; attempt < 2; attempt++) {
    const { rawOutline, modelUsed } = await generateOutlineChunkFromGemini(
      subject,
      level,
      chunkText,
      chunkLabel,
      language
    );

    const validated = validateAndFilterOutline(rawOutline, chunkText, chunkIndex);
    if (validated.ok) {
      return { ...validated, modelUsed };
    }
    lastError = validated.error;
    lastDropped = validated.droppedCount;
  }

  return { ok: false as const, error: lastError, droppedCount: lastDropped };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please submit your lesson note again." },
      { status: 400 }
    );
  }

  const parsed = OutlineRequestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check your lesson note.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { subject, level, note, language } = parsed.data;
  const chunks = groupChunksForOutline(note);

  if (chunks.length === 0) {
    return NextResponse.json(
      { error: "Your lesson note looks empty. Please paste or upload lesson text first." },
      { status: 400 }
    );
  }

  try {
    const allSections: OutlineSection[] = [];
    let droppedCount = 0;
    let coreCount = 0;
    let totalPoints = 0;
    const modelsUsed = new Set<string>();

    // Process chunks in bounded batches of 2 so long notes stay fast without overloading rate limits
    for (let i = 0; i < chunks.length; i += 2) {
      const batch = chunks.slice(i, i + 2);
      const batchResults = await Promise.all(
        batch.map((chunk, offset) =>
          outlineSingleChunkWithRetry(
            subject,
            level,
            chunk.text,
            chunks.length > 1 ? `${chunk.title} (${i + offset + 1}/${chunks.length})` : chunk.title,
            i + offset,
            language
          )
        )
      );

      for (const res of batchResults) {
        droppedCount += res.droppedCount;
        if (res.ok) {
          allSections.push(...res.sections);
          coreCount += res.coreCount;
          totalPoints += res.totalPoints;
          modelsUsed.add(res.modelUsed);
        }
      }
    }

    if (totalPoints === 0) {
      return NextResponse.json(
        {
          error:
            "No grounded teaching points were found in your note. Try adding clearer lesson facts and try again.",
          droppedCount,
        },
        { status: 422 }
      );
    }

    const lowPointNotice =
      totalPoints < 3
        ? `Only ${totalPoints} clear point${totalPoints === 1 ? "" : "s"} found in your note, so you will get fewer cards.`
        : undefined;

    return NextResponse.json({
      sections: allSections,
      totalPoints,
      coreCount,
      chunkCount: chunks.length,
      droppedCount,
      modelUsed: Array.from(modelsUsed).join(", "),
      ...(lowPointNotice ? { lowPointNotice } : {}),
    });
  } catch (err) {
    if (err instanceof GeminiAuthError) {
      return NextResponse.json(
        {
          error: "AI key is missing or rejected. Check GEMINI_API_KEY in .env.local or Vercel.",
        },
        { status: 500 }
      );
    }

    if (err instanceof GeminiRateLimitError) {
      return NextResponse.json(
        {
          error:
            "AI rate limit reached right now. Please wait a few seconds and try outlining again.",
        },
        { status: 429 }
      );
    }

    if (err instanceof GeminiBusyError) {
      return NextResponse.json(
        {
          error: "Gemini is busy right now. Please wait a moment and try outlining again.",
        },
        { status: 503 }
      );
    }

    if (err instanceof GeminiInvalidJsonError) {
      return NextResponse.json(
        {
          error:
            "The AI response could not be read as a lesson outline. Please try again.",
        },
        { status: 502 }
      );
    }

    const message =
      err instanceof Error
        ? err.message
        : "Something went wrong building the lesson outline. Please try again.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
