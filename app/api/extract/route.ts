import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  extractTextFromBuffer,
  MAX_FILES_PER_REQUEST,
  type ExtractedFileResult,
} from "@/lib/extract";
import { detectNoteMetadata } from "@/lib/detectMetadata";
import { splitIntoSections } from "@/lib/sections";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "local";
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(`extract:${getClientIp(req)}`, 15, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many uploads. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Could not read uploaded files. Please try again." },
      { status: 400 }
    );
  }

  const rawFiles = formData
    .getAll("files")
    .filter((entry): entry is File => entry instanceof File);

  if (rawFiles.length === 0) {
    return NextResponse.json(
      { error: "Please choose at least one file (PDF, DOCX, PPTX, TXT, JPG, or PNG)." },
      { status: 400 }
    );
  }

  if (rawFiles.length > MAX_FILES_PER_REQUEST) {
    return NextResponse.json(
      { error: `You can upload at most ${MAX_FILES_PER_REQUEST} files at once.` },
      { status: 400 }
    );
  }

  const extracted: ExtractedFileResult[] = [];
  try {
    for (const file of rawFiles) {
      const arrayBuf = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuf);
      const result = await extractTextFromBuffer(file.name, buffer);
      extracted.push(result);
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Could not read one of your files.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const combinedText = extracted.map((f) => f.text).join("\n\n").trim();
  const sections = splitIntoSections(combinedText, 1500);
  const detected = await detectNoteMetadata(combinedText);

  return NextResponse.json({
    files: extracted,
    sections,
    combinedText,
    detected,
  });
}
