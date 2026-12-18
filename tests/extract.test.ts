import { describe, expect, it } from "vitest";
import JSZip from "jszip";
import {
  extractTextFromBuffer,
  MAX_FILE_BYTES,
  validateUploadMeta,
} from "../lib/extract";
import { splitIntoSections } from "../lib/sections";

describe("validateUploadMeta", () => {
  it("rejects empty files", () => {
    expect(() => validateUploadMeta("note.txt", 0)).toThrow(/empty/i);
  });

  it("rejects files larger than 10 MB", () => {
    expect(() => validateUploadMeta("big.pdf", MAX_FILE_BYTES + 1)).toThrow(
      /10 MB/i
    );
  });

  it("rejects unsupported file extensions", () => {
    expect(() => validateUploadMeta("virus.exe", 512)).toThrow(/not supported/i);
  });
});

describe("extractTextFromBuffer", () => {
  it("extracts UTF-8 text from .txt files", async () => {
    const buf = Buffer.from(
      "Plants need water, sunlight and air to grow.",
      "utf8"
    );
    const res = await extractTextFromBuffer("science.txt", buf);
    expect(res.method).toBe("text");
    expect(res.text).toContain("Plants need water");
  });

  it("extracts slide XML text from .pptx archives", async () => {
    const zip = new JSZip();
    zip.file(
      "ppt/slides/slide1.xml",
      '<?xml version="1.0"?><p:sld xmlns:p="x" xmlns:a="y"><a:t>Road safety &amp; rules</a:t><a:t>Look left and right.</a:t></p:sld>'
    );
    const buf = await zip.generateAsync({ type: "nodebuffer" });
    const res = await extractTextFromBuffer("lesson.pptx", buf);
    expect(res.method).toBe("text");
    expect(res.text).toContain("Road safety & rules");
    expect(res.text).toContain("Look left and right.");
  });
});

describe("splitIntoSections", () => {
  it("splits by headings and caps sections at ~1,500 words", () => {
    const partOne = Array.from({ length: 1600 }, () => "water").join(" ");
    const combined = `# Unit 1 Plants\n${partOne}\n\n# Unit 2 Safety\nLook left and right before crossing.`;
    const sections = splitIntoSections(combined, 1500);
    expect(sections.length).toBeGreaterThanOrEqual(3);
    expect(sections.every((s) => s.wordCount <= 1500)).toBe(true);
    expect(sections.some((s) => s.title.includes("Unit 2 Safety"))).toBe(true);
  });
});
