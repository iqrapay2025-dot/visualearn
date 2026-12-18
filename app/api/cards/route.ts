import { NextRequest, NextResponse } from "next/server";
import { OFFLINE_SAMPLE_CARDS } from "@/lib/constants";
import {
  GeminiAuthError,
  GeminiBusyError,
  GeminiInvalidJsonError,
  GeminiRateLimitError,
  generateCardsFromGemini,
} from "@/lib/gemini";
import { checkRateLimit } from "@/lib/rateLimit";
import { CardRequestSchema, validateAndFilterCards } from "@/lib/validate";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return req.headers.get("x-real-ip") || "local";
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

  const parsed = CardRequestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check your inputs.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { subject, level, note, template, sectionNames, selectedPoints, language } =
    parsed.data;

  // When selectedPoints are supplied, every card must come strictly from those chosen points + quotes.
  const validationScope =
    selectedPoints && selectedPoints.length > 0
      ? selectedPoints
          .map((pt) => `${pt.title}\n${pt.summary}\n${pt.source_quote}`)
          .join("\n\n")
      : note;

  const minCards = selectedPoints && selectedPoints.length <= 2 ? 1 : 2;
  const maxCards = template?.kind === "slides" ? 6 : 8;

  try {
    const { rawCards, modelUsed } = await generateCardsFromGemini(
      subject,
      level,
      note,
      template,
      sectionNames,
      selectedPoints,
      language
    );

    const validated = validateAndFilterCards(rawCards, validationScope, {
      minCards,
      maxCards,
    });

    if (!validated.ok) {
      return NextResponse.json(
        { error: validated.error, droppedCount: validated.droppedCount },
        { status: 422 }
      );
    }

    const lowPointNotice =
      validated.cards.length < 3
        ? `Only ${validated.cards.length} clear teachable point${
            validated.cards.length === 1 ? " was" : "s were"
          } found in this note, so ${validated.cards.length} card${
            validated.cards.length === 1 ? " was" : "s were"
          } made.`
        : undefined;

    return NextResponse.json({
      cards: validated.cards,
      modelUsed,
      droppedCount: validated.droppedCount,
      fallbackOffline: false,
      ...(lowPointNotice ? { lowPointNotice } : {}),
    });
  } catch (err) {
    if (err instanceof GeminiAuthError) {
      return NextResponse.json(
        {
          error:
            "AI key is missing or rejected. Check GEMINI_API_KEY in .env.local or Vercel.",
        },
        { status: 500 }
      );
    }

    if (err instanceof GeminiRateLimitError || err instanceof GeminiBusyError) {
      return NextResponse.json({
        cards: OFFLINE_SAMPLE_CARDS,
        modelUsed: "offline-sample",
        droppedCount: 0,
        fallbackOffline: true,
        warning:
          "Gemini is busy right now. Showing the offline Road Safety sample instead—please try your note again in a moment.",
      });
    }

    if (err instanceof GeminiInvalidJsonError) {
      return NextResponse.json(
        { error: "The AI response could not be read as cards. Please try again." },
        { status: 502 }
      );
    }

    const message =
      err instanceof Error
        ? err.message
        : "Something went wrong generating cards. Please try again.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
