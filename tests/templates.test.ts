import { describe, expect, it } from "vitest";
import { BUILTIN_TEMPLATES, LessonTemplateSchema } from "../lib/templates";
import { buildCardsSystemPrompt } from "../lib/prompts";

describe("BUILTIN_TEMPLATES", () => {
  it("includes 5 valid built-in templates clearly marked as non-official samples", () => {
    expect(BUILTIN_TEMPLATES).toHaveLength(5);
    for (const tpl of BUILTIN_TEMPLATES) {
      const parsed = LessonTemplateSchema.safeParse(tpl);
      expect(parsed.success).toBe(true);
      expect(tpl.source.toLowerCase()).toContain("sample");
      expect(tpl.source.toLowerCase()).toContain("not an official template");
    }
  });
});

describe("buildCardsSystemPrompt with template", () => {
  it("includes template name, slideSections, rules, and worked example", () => {
    const slidesTpl = BUILTIN_TEMPLATES.find((t) => t.id === "lesson-slides")!;
    const prompt = buildCardsSystemPrompt("Primary 4-6", slidesTpl);
    expect(prompt).toContain("Lesson slides (sample)");
    expect(prompt).toContain("Learning objective");
    expect(prompt).toContain("Use only facts from the uploaded material");
    expect(prompt).toContain("Example slide card");
  });
});
