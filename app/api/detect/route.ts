import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { detectNoteMetadata } from "@/lib/detectMetadata";
import { checkRateLimit } from "@/lib/rateLimit";

const DetectSchema = z.object({
  text: z.string().trim().min(20).max(120000),
});

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "local";
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(`detect:${getClientIp(req)}`, 25, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Wait ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = DetectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Add a bit more text to detect subject." }, { status: 400 });
  }

  const detected = await detectNoteMetadata(parsed.data.text);
  return NextResponse.json({ detected });
}
