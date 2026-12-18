import PptxGenJS from "pptxgenjs";
import type { LessonCard } from "./validate";
import { isBuiltinTemplate, type LessonTemplate } from "./templates";

function stripHash(hex: string): string {
  return hex.replace(/^#/, "").toUpperCase();
}

/**
 * Generates and downloads a 16:9 PowerPoint (.pptx) deck from reviewed cards.
 * Uses VisualLearn brand colours for built-in templates and the template's
 * primaryColour for teacher-uploaded templates.
 */
export async function downloadCardsAsPptx({
  cards,
  subject,
  level,
  template,
}: {
  cards: LessonCard[];
  subject: string;
  level: string;
  template: LessonTemplate;
}): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_16x9";
  pptx.author = "VisualLearn";
  pptx.title = `${subject} (${level}) - Lesson Cards`;

  const builtin = isBuiltinTemplate(template.id);
  const primary = builtin ? "14274E" : stripHash(template.style.primaryColour || "#14274E");
  const accent = builtin ? "FFC93C" : "EC664B";
  const pageBg = builtin ? "FFFBEA" : "FFFFFF";

  // Title slide
  const cover = pptx.addSlide();
  cover.background = { color: primary };
  cover.addShape(pptx.ShapeType.rect, {
    x: 0.7,
    y: 0.7,
    w: 1.5,
    h: 0.12,
    fill: { color: accent },
  });
  cover.addText(template.style.headerText || subject, {
    x: 0.7,
    y: 1.3,
    w: 8.6,
    h: 1.2,
    fontFace: "Lexend",
    fontSize: 34,
    bold: true,
    color: "FFFFFF",
  });
  cover.addText(`${subject} · ${level}`, {
    x: 0.7,
    y: 2.6,
    w: 8.6,
    h: 0.6,
    fontFace: "Nunito",
    fontSize: 20,
    color: accent,
  });
  cover.addText(
    template.style.footerText || "Draft made by AI from your material. Teacher to check.",
    {
      x: 0.7,
      y: 4.8,
      w: 8.6,
      h: 0.4,
      fontFace: "Nunito",
      fontSize: 12,
      color: "C4CBDC",
    }
  );

  // Content slides (one idea per slide)
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const slide = pptx.addSlide();
    slide.background = { color: pageBg };

    // Top band
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.65,
      fill: { color: primary },
    });

    const tag = card.section
      ? `${card.section.toUpperCase()} · ${card.type.toUpperCase()}`
      : card.type.toUpperCase();

    slide.addText(tag, {
      x: 0.6,
      y: 0.12,
      w: 5.5,
      h: 0.4,
      fontFace: "Lexend",
      fontSize: 13,
      bold: true,
      color: accent,
    });

    slide.addText(`${card.approved ? "Approved" : "Check before use"} · ${i + 1}/${cards.length}`, {
      x: 6.2,
      y: 0.12,
      w: 3.2,
      h: 0.4,
      align: "right",
      fontFace: "Nunito",
      fontSize: 12,
      color: "FFFFFF",
    });

    // Main title + body
    slide.addText(card.title, {
      x: 0.7,
      y: 1.1,
      w: 8.6,
      h: 0.9,
      fontFace: "Lexend",
      fontSize: 30,
      bold: true,
      color: primary,
    });

    slide.addText(card.text, {
      x: 0.7,
      y: 2.1,
      w: 8.6,
      h: 1.3,
      fontFace: "Nunito",
      fontSize: 22,
      color: "14274E",
    });

    if (card.question) {
      slide.addShape(pptx.ShapeType.roundRect, {
        x: 0.7,
        y: 3.55,
        w: 8.6,
        h: 0.95,
        fill: { color: "FFFFFF" },
        line: { color: primary, pt: 1 },
      });
      const qaText = card.answer
        ? `Check: ${card.question} (${card.answer})`
        : `Check: ${card.question}`;
      slide.addText(qaText, {
        x: 0.9,
        y: 3.65,
        w: 8.2,
        h: 0.75,
        fontFace: "Nunito",
        fontSize: 15,
        color: primary,
      });
    }

    slide.addText(`From note: "${card.source_quote}"`, {
      x: 0.7,
      y: 4.65,
      w: 8.6,
      h: 0.35,
      fontFace: "Nunito",
      fontSize: 11,
      italic: true,
      color: "3D5588",
    });

    slide.addText("Draft made by AI from your material. Teacher to check.", {
      x: 0.7,
      y: 5.15,
      w: 8.6,
      h: 0.3,
      fontFace: "Nunito",
      fontSize: 10,
      color: "7283A6",
    });
  }

  const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await pptx.writeFile({ fileName: `visuallearn-${slug}-cards.pptx` });
}
