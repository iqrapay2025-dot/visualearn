import { NextRequest, NextResponse } from "next/server";
import { OFFLINE_SAMPLE_CARDS } from "@/lib/constants";
import {
  GeminiAuthError,
  GeminiBusyError,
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

  const { subject, level, note, template, sectionNames } = parsed.data;

  try {
    const { rawCards, modelUsed } = await generateCardsFromGemini(
      subject,
      level,
      note,
      template,
      sectionNames
    );

    const validated = validateAndFilterCards(rawCards, note);
    if (!validated.ok) {
      return NextResponse.json(
        { error: validated.error, droppedCount: validated.droppedCount },
        { status: 422 }
      );
    }

    return NextResponse.json({
      cards: validated.cards,
      modelUsed,
      droppedCount: validated.droppedCount,
      fallbackOffline: false,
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

    const message =
      err instanceof Error
        ? err.message
        : "Something went wrong generating cards. Please try again.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
