import mammoth from "mammoth";
import JSZip from "jszip";
import { extractText } from "unpdf";

export const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_OCR_INLINE_BYTES = 4 * 1024 * 1024; // 4 MB for Gemini inline OCR
export const MAX_FILES_PER_REQUEST = 5;

const ALLOWED_EXTENSIONS = new Set([
  "pdf",
  "docx",
  "pptx",
  "txt",
  "jpg",
  "jpeg",
  "png",
]);

export interface ExtractedFileResult {
  name: string;
  extension: string;
  text: string;
  method: "text" | "ocr";
}

function getExtension(filename: string): string {
  const parts = filename.toLowerCase().split(".");
  return parts.length > 1 ? parts[parts.length - 1] : "";
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

async function runGeminiInlineOcr(
  buffer: Buffer,
  mimeType: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is missing on the server, so image/scanned OCR cannot run."
    );
  }

  const base64 = buffer.toString("base64");
  const models = ["gemini-3.5-flash-lite", "gemini-3.8-flash"];
  let lastErr = "OCR failed.";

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
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: "Transcribe the readable lesson text from this page or note exactly as written. Preserve headings and sentences. Do not add any outside facts or commentary. Output plain text only.",
                  },
                  {
                    inlineData: {
                      mimeType,
                      data: base64,
                    },
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0 },
          }),
          signal: AbortSignal.timeout(15000),
        }
      );

      if (!res.ok) {
        lastErr = `OCR model returned HTTP ${res.status}.`;
        continue;
      }

      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
      if (text.length > 0) {
        return text;
      }
      lastErr = "No readable text found in that image.";
    } catch (err) {
      lastErr = err instanceof Error ? err.message : "OCR timeout.";
    }
  }

  throw new Error(lastErr);
}

/**
 * Validates file type & size on the server (max 10 MB, PDF/DOCX/PPTX/TXT/JPG/PNG).
 */
export function validateUploadMeta(name: string, size: number): string {
  if (!name || size === 0) {
    throw new Error(`"${name || "File"}" is empty. Please upload a file with lesson text.`);
  }
  if (size > MAX_FILE_BYTES) {
    throw new Error(`"${name}" is larger than 10 MB. Please upload a smaller file.`);
  }
  const ext = getExtension(name);
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    throw new Error(
      `"${name}" is not supported. Upload PDF, DOCX, PPTX, TXT, JPG, or PNG files.`
    );
  }
  return ext;
}

export async function extractTextFromBuffer(
  name: string,
  buffer: Buffer
): Promise<ExtractedFileResult> {
  const ext = validateUploadMeta(name, buffer.length);

  if (ext === "txt") {
    const text = buffer.toString("utf8").trim();
    if (!text) {
      throw new Error(`"${name}" has no readable text.`);
    }
    return { name, extension: ext, text, method: "text" };
  }

  if (ext === "docx") {
    const result = await mammoth.extractRawText({ buffer });
    const text = result.value.trim();
    if (!text) {
      throw new Error(`No text could be read from "${name}".`);
    }
    return { name, extension: ext, text, method: "text" };
  }

  if (ext === "pptx") {
    const zip = await JSZip.loadAsync(buffer);
    const slideFiles = Object.keys(zip.files)
      .filter((p) => /^ppt\/slides\/slide\d+\.xml$/i.test(p))
      .sort((a, b) => {
        const na = Number(a.match(/slide(\d+)\.xml/i)?.[1] || 0);
        const nb = Number(b.match(/slide(\d+)\.xml/i)?.[1] || 0);
        return na - nb;
      });

    if (slideFiles.length === 0) {
      throw new Error(`No slides were found inside "${name}".`);
    }

    const slideTexts: string[] = [];
    for (let i = 0; i < slideFiles.length; i++) {
      const xml = await zip.files[slideFiles[i]].async("string");
      const matches = [...xml.matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)].map((m) =>
        decodeXmlEntities(m[1]).trim()
      );
      const joined = matches.filter(Boolean).join(" ");
      if (joined) {
        slideTexts.push(`Slide ${i + 1}\n${joined}`);
      }
    }

    const text = slideTexts.join("\n\n").trim();
    if (!text) {
      throw new Error(`No readable text found in slides of "${name}".`);
    }
    return { name, extension: ext, text, method: "text" };
  }

  if (ext === "pdf") {
    let text = "";
    try {
      const result = await extractText(new Uint8Array(buffer), { mergePages: true });
      text = (result.text || "").trim();
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : "";
      if (msg.includes("password") || msg.includes("encrypted")) {
        throw new Error(
          `"${name}" is password-protected. Please unlock the PDF or paste the text instead.`
        );
      }
      throw new Error(
        `Could not read "${name}". Make sure it is a valid PDF or paste the text instead.`
      );
    }

    if (text.length >= 20) {
      return { name, extension: ext, text, method: "text" };
    }

    // Scanned PDF fallback via Gemini OCR (up to 4 MB)
    if (buffer.length <= MAX_OCR_INLINE_BYTES) {
      const ocrText = await runGeminiInlineOcr(buffer, "application/pdf");
      return { name, extension: ext, text: ocrText, method: "ocr" };
    }

    throw new Error(
      `"${name}" looks like a scanned PDF larger than 4 MB. Please upload a smaller scan or clear photo (<= 4 MB).`
    );
  }

  // Image OCR (.jpg, .jpeg, .png)
  if (buffer.length > MAX_OCR_INLINE_BYTES) {
    throw new Error(
      `"${name}" is over 4 MB. Please resize or compress the photo to 4 MB or less for reading text.`
    );
  }
  const mime = ext === "png" ? "image/png" : "image/jpeg";
  const text = await runGeminiInlineOcr(buffer, mime);
  return { name, extension: ext, text, method: "ocr" };
}
