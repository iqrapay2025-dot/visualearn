import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import {
  extractTextFromBuffer,
  MAX_FILE_BYTES,
  MAX_OCR_INLINE_BYTES,
} from "@/lib/extract";
import { LessonTemplateSchema } from "@/lib/templates";

const TEMPLATE_SCHEMA = {
  type: "OBJECT",
  properties: {
    id: { type: "STRING" },
    name: { type: "STRING" },
    kind: { type: "STRING", enum: ["flashcard", "slides", "worksheet"] },
    source: { type: "STRING" },
    fields: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          key: { type: "STRING" },
          max: { type: "INTEGER" },
          optional: { type: "BOOLEAN" },
        },
        required: ["key"],
      },
    },
    layout: {
      type: "OBJECT",
      properties: {
        orientation: { type: "STRING", enum: ["landscape", "portrait"] },
        cardsPerPrintPage: { type: "INTEGER" },
        slideSections: { type: "ARRAY", items: { type: "STRING" } },
      },
      required: ["orientation", "cardsPerPrintPage", "slideSections"],
    },
    style: {
      type: "OBJECT",
      properties: {
        headerText: { type: "STRING" },
        footerText: { type: "STRING" },
        logoSlot: { type: "BOOLEAN" },
        primaryColour: { type: "STRING" },
      },
      required: ["headerText", "footerText", "logoSlot", "primaryColour"],
    },
    rules: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: ["id", "name", "kind", "source", "fields", "layout", "style", "rules"],
};

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "local";
}

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(`template:${getClientIp(req)}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is missing on the server." },
      { status: 500 }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Could not read uploaded template file." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Please select a sample PPTX, PDF, JPG, or PNG template file." },
      { status: 400 }
    );
  }

  if (file.size === 0 || file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: "Template file must be between 1 byte and 10 MB." },
      { status: 400 }
    );
  }

  const ext = file.name.toLowerCase().split(".").pop() || "";
  if (!["pptx", "pdf", "jpg", "jpeg", "png"].includes(ext)) {
    return NextResponse.json(
      { error: "Template sample must be PPTX, PDF, JPG, or PNG." },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const isImage = ext === "jpg" || ext === "jpeg" || ext === "png";

  let parts: Array<Record<string, unknown>>;
  if (isImage) {
    if (buffer.length > MAX_OCR_INLINE_BYTES) {
      return NextResponse.json(
        { error: "Template photo must be 4 MB or smaller." },
        { status: 400 }
      );
    }
    const mime = ext === "png" ? "image/png" : "image/jpeg";
    parts = [
      {
        text: `Inspect this sample classroom card or slide template (${file.name}) and output a JSON template description matching its structure, section names, text limits, orientation, header/footer wording, and a 6-digit hex primaryColour. Do NOT copy or reproduce any logo or copyrighted artwork. Set source to "teacher-supplied template".`,
      },
      { inlineData: { mimeType: mime, data: buffer.toString("base64") } },
    ];
  } else {
    let extractedText = "";
    try {
      const res = await extractTextFromBuffer(file.name, buffer);
      extractedText = res.text.slice(0, 8000);
    } catch (err) {
      return NextResponse.json(
        {
          error:
            err instanceof Error
              ? err.message
              : "Could not read that template file.",
        },
        { status: 400 }
      );
    }
    parts = [
      {
        text: `Inspect the structure and wording style of this sample lesson template (${file.name}) and output a JSON template matching its fields, sections, text limits, orientation, header/footer wording, and a 6-digit hex primaryColour. Do NOT invent official ministry approval. Set source to "teacher-supplied template".\n\n<sample>\n${extractedText}\n</sample>`,
      },
    ];
  }

  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: "application/json",
              responseSchema: TEMPLATE_SCHEMA,
            },
          }),
          signal: AbortSignal.timeout(12000),
        }
      );

      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const raw = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!raw) continue;
      const parsedJson = JSON.parse(raw) as Record<string, unknown>;
      parsedJson.id = `custom-${Date.now()}`;
      if (
        typeof parsedJson.style === "object" &&
        parsedJson.style !== null &&
        !/^#[0-9A-Fa-f]{6}$/.test(
          String((parsedJson.style as Record<string, unknown>).primaryColour || "")
        )
      ) {
        (parsedJson.style as Record<string, unknown>).primaryColour = "#14274E";
      }
      const checked = LessonTemplateSchema.safeParse(parsedJson);
      if (checked.success) {
        return NextResponse.json({ template: checked.data });
      }
    } catch {
      // Try next model
    }
  }

  return NextResponse.json(
    { error: "Could not read a template structure from that file. Please try another sample." },
    { status: 502 }
  );
}
