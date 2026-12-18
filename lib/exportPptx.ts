import PptxGenJS from "pptxgenjs";
import type { CardType, LessonCard } from "./validate";
import { isBuiltinTemplate, type LessonTemplate } from "./templates";

function stripHash(hex: string): string {
  return hex.replace(/^#/, "").toUpperCase();
}

interface CardVisualTheme {
  label: string;
  bandBg: string;
  bandText: string;
  iconBg: string;
  iconStroke: string;
  badgeBorder: string;
}

const CARD_TYPE_STYLES: Record<CardType, CardVisualTheme> = {
  do: {
    label: "DO",
    bandBg: "135E29",
    bandText: "FFFFFF",
    iconBg: "E6F4EA",
    iconStroke: "135E29",
    badgeBorder: "B7DEC3",
  },
  dont: {
    label: "DO NOT",
    bandBg: "C24127",
    bandText: "FFFFFF",
    iconBg: "FCECE8",
    iconStroke: "C24127",
    badgeBorder: "F4C7BD",
  },
  fact: {
    label: "FACT",
    bandBg: "14274E",
    bandText: "FFFFFF",
    iconBg: "EEF2F9",
    iconStroke: "14274E",
    badgeBorder: "C7D2E7",
  },
  step: {
    label: "STEP",
    bandBg: "FFC93C",
    bandText: "14274E",
    iconBg: "FFF4CC",
    iconStroke: "14274E",
    badgeBorder: "F2D57E",
  },
  vocab: {
    label: "WORD",
    bandBg: "263F73",
    bandText: "FFFFFF",
    iconBg: "EEF2F9",
    iconStroke: "263F73",
    badgeBorder: "C7D2E7",
  },
};

type ResolvedIconKey =
  | "eye"
  | "road"
  | "leaf"
  | "water"
  | "sun"
  | "shield"
  | "book"
  | "steps"
  | "ban"
  | "check"
  | "bookmark";

const ICON_SVG_INNER: Record<ResolvedIconKey, string> = {
  eye: `<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>`,
  road: `<path d="M6 20 9 4"/><path d="M18 20 15 4"/><path d="M12 6v3"/><path d="M12 12v3"/><path d="M12 18v2"/>`,
  leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.5 10-10 10z"/><path d="M2 21c0-3 1.8-5.4 5-6"/>`,
  water: `<path d="M12 2.7 6.8 9.4A6.5 6.5 0 1 0 17.2 9.4z"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/>`,
  shield: `<path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6z"/><path d="m9.5 12 1.8 1.8 3.5-3.8"/>`,
  book: `<path d="M2 6.5A2.5 2.5 0 0 1 4.5 4H11v16H4.5A2.5 2.5 0 0 1 2 17.5z"/><path d="M22 6.5A2.5 2.5 0 0 0 19.5 4H13v16h6.5a2.5 2.5 0 0 0 2.5-2.5z"/>`,
  steps: `<path d="M9 6h11"/><path d="M9 12h11"/><path d="M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="STROKE_COLOR" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="STROKE_COLOR" stroke="none"/><circle cx="4.5" cy="18" r="1" fill="STROKE_COLOR" stroke="none"/>`,
  ban: `<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>`,
  check: `<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>`,
  bookmark: `<path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1z"/>`,
};

/**
 * Mirrors CardVisualIcon resolution in components/Icons.tsx so exported
 * PowerPoint cards display the exact same flat vector symbol as the web UI.
 */
function resolveCardIconKey(
  type: CardType,
  title = "",
  iconKey = ""
): ResolvedIconKey {
  const k = iconKey.toLowerCase().trim();
  const t = title.toLowerCase();

  if (k === "eye" || t.includes("look")) return "eye";
  if (k === "road" || t.includes("zebra") || t.includes("crossing") || t.includes("road")) {
    return type === "dont" ? "ban" : "road";
  }
  if (
    k === "leaf" ||
    t.includes("plant") ||
    t.includes("leaf") ||
    t.includes("leaves") ||
    t.includes("root")
  ) {
    return "leaf";
  }
  if (k === "water" || t.includes("water")) return "water";
  if (k === "sun" || t.includes("sun") || t.includes("bright") || t.includes("light")) {
    return "sun";
  }
  if (k === "shield" || t.includes("safe") || t.includes("cloth")) return "shield";
  if (k === "book") return "book";
  if (k === "steps") return "steps";
  if (k === "ban" || type === "dont") return "ban";

  switch (type) {
    case "do":
      return "check";
    case "step":
      return "steps";
    case "vocab":
      return "bookmark";
    case "fact":
    default:
      return "book";
  }
}

function buildIconSvg(key: ResolvedIconKey, strokeHex: string): string {
  const color = `#${stripHash(strokeHex)}`;
  const inner = ICON_SVG_INNER[key].replaceAll("STROKE_COLOR", color);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}

/**
 * Rasterizes an SVG string to a transparent PNG data URL in the browser.
 * Returns null in non-DOM environments or if image decoding fails.
 */
async function renderSvgToPngDataUrl(
  svgString: string,
  size = 192
): Promise<string | null> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    let settled = false;
    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    }, 2500);

    img.onload = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      try {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, 0, 0, size, size);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(null);
      }
    };

    img.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(null);
    };

    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
  });
}

async function loadLogoPngDataUrl(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/logo-mark.svg");
    if (!res.ok) return null;
    const svgText = await res.text();
    return await renderSvgToPngDataUrl(svgText, 192);
  } catch {
    return null;
  }
}

/**
 * Generates and downloads a 16:9 PowerPoint (.pptx) deck matching the web cards:
 * per-type coloured top bands, flat vector card icons, Quick Check callouts,
 * status pills, source quotes, and VisualLearn cover branding.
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
  const pageBg = builtin ? "FFFBEA" : "F8FAFC";

  const logoPng = await loadLogoPngDataUrl();
  const iconPngCache = new Map<string, string | null>();

  async function getIconPng(key: ResolvedIconKey, strokeHex: string): Promise<string | null> {
    const cacheKey = `${key}:${strokeHex}`;
    if (iconPngCache.has(cacheKey)) {
      return iconPngCache.get(cacheKey) ?? null;
    }
    const png = await renderSvgToPngDataUrl(buildIconSvg(key, strokeHex), 192);
    iconPngCache.set(cacheKey, png);
    return png;
  }

  // Title slide
  const cover = pptx.addSlide();
  cover.background = { color: primary };

  if (logoPng) {
    cover.addShape(pptx.ShapeType.roundRect, {
      x: 0.7,
      y: 0.62,
      w: 0.56,
      h: 0.56,
      rectRadius: 0.14,
      fill: { color: "FFFFFF" },
    });
    cover.addImage({
      data: logoPng,
      x: 0.78,
      y: 0.7,
      w: 0.4,
      h: 0.4,
    });
    cover.addText("VisualLearn", {
      x: 1.38,
      y: 0.7,
      w: 3.5,
      h: 0.4,
      fontFace: "Lexend",
      fontSize: 18,
      bold: true,
      color: "FFFFFF",
    });
  } else {
    cover.addShape(pptx.ShapeType.rect, {
      x: 0.7,
      y: 0.7,
      w: 1.5,
      h: 0.12,
      fill: { color: accent },
    });
  }

  cover.addText(template.style.headerText || subject, {
    x: 0.7,
    y: 1.45,
    w: 8.6,
    h: 1.35,
    fontFace: "Lexend",
    fontSize: 34,
    bold: true,
    color: "FFFFFF",
    valign: "top",
  });

  cover.addText(`${subject} · ${level} · ${cards.length} lesson card${cards.length === 1 ? "" : "s"}`, {
    x: 0.7,
    y: 2.85,
    w: 8.6,
    h: 0.55,
    fontFace: "Nunito",
    fontSize: 20,
    bold: true,
    color: accent,
  });

  // Mini type swatches echoing the card set on the cover slide
  const presentTypes = Array.from(new Set(cards.map((c) => c.type))).slice(0, 5);
  presentTypes.forEach((type, idx) => {
    const theme = CARD_TYPE_STYLES[type];
    const pillX = 0.7 + idx * 1.42;
    cover.addShape(pptx.ShapeType.roundRect, {
      x: pillX,
      y: 3.65,
      w: 1.28,
      h: 0.36,
      rectRadius: 0.5,
      fill: { color: theme.bandBg },
      line: { color: "FFFFFF", pt: 0.75, transparency: 70 },
    });
    cover.addText(theme.label, {
      x: pillX,
      y: 3.65,
      w: 1.28,
      h: 0.36,
      align: "center",
      valign: "middle",
      fontFace: "Lexend",
      fontSize: 11,
      bold: true,
      color: theme.bandText,
    });
  });

  cover.addText(
    template.style.footerText || "Draft made by AI from your material. Teacher to check.",
    {
      x: 0.7,
      y: 4.9,
      w: 8.6,
      h: 0.38,
      fontFace: "Nunito",
      fontSize: 12,
      color: "C4CBDC",
    }
  );

  // Content slides (one visual card per slide matching CardGrid.tsx)
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    const theme = CARD_TYPE_STYLES[card.type] ?? CARD_TYPE_STYLES.fact;
    const iconKey = resolveCardIconKey(card.type, card.title, card.emoji);
    const iconPng = await getIconPng(iconKey, theme.iconStroke);

    const slide = pptx.addSlide();
    slide.background = { color: pageBg };

    // Outer elevated white card container
    const cardX = 0.65;
    const cardY = 0.35;
    const cardW = 8.7;
    const cardH = 4.82;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: cardX,
      y: cardY,
      w: cardW,
      h: cardH,
      rectRadius: 0.04,
      fill: { color: "FFFFFF" },
      line: { color: card.approved ? "2E7D4F" : "D6DCE8", pt: 1.25 },
      shadow: {
        type: "outer",
        color: "14274E",
        blur: 8,
        offset: 3,
        angle: 90,
        opacity: 0.08,
      },
    });

    // Coloured card top band matching web CardGrid
    const bandH = 0.58;
    slide.addShape(pptx.ShapeType.rect, {
      x: cardX + 0.01,
      y: cardY + 0.01,
      w: cardW - 0.02,
      h: bandH,
      fill: { color: theme.bandBg },
    });

    const tag = card.section
      ? `${theme.label} · ${card.section.toUpperCase()}`
      : theme.label;

    slide.addText(tag, {
      x: cardX + 0.28,
      y: cardY + 0.08,
      w: 5.1,
      h: 0.44,
      fontFace: "Lexend",
      fontSize: 13,
      bold: true,
      color: theme.bandText,
      valign: "middle",
    });

    // Status pill inside top band
    slide.addShape(pptx.ShapeType.roundRect, {
      x: cardX + cardW - 2.68,
      y: cardY + 0.13,
      w: 1.75,
      h: 0.34,
      rectRadius: 0.5,
      fill: { color: card.approved ? "E6F4EA" : "FFF4CC" },
      line: { color: card.approved ? "2E7D4F" : "D99B00", pt: 0.75 },
    });

    slide.addText(card.approved ? "Approved" : "Check before use", {
      x: cardX + cardW - 2.68,
      y: cardY + 0.13,
      w: 1.75,
      h: 0.34,
      align: "center",
      valign: "middle",
      fontFace: "Nunito",
      fontSize: 10.5,
      bold: true,
      color: card.approved ? "135E29" : "7A5200",
    });

    slide.addText(`${i + 1}/${cards.length}`, {
      x: cardX + cardW - 0.86,
      y: cardY + 0.11,
      w: 0.62,
      h: 0.38,
      align: "right",
      valign: "middle",
      fontFace: "Nunito",
      fontSize: 11.5,
      bold: true,
      color: theme.bandText,
    });

    // Rounded tinted icon badge + card counter row
    const bodyX = cardX + 0.32;
    const bodyW = cardW - 0.64;

    slide.addShape(pptx.ShapeType.roundRect, {
      x: bodyX,
      y: cardY + 0.76,
      w: 0.68,
      h: 0.68,
      rectRadius: 0.18,
      fill: { color: theme.iconBg },
      line: { color: theme.badgeBorder, pt: 0.75 },
    });

    if (iconPng) {
      slide.addImage({
        data: iconPng,
        x: bodyX + 0.14,
        y: cardY + 0.9,
        w: 0.4,
        h: 0.4,
      });
    } else {
      slide.addText(theme.label.slice(0, 2), {
        x: bodyX,
        y: cardY + 0.76,
        w: 0.68,
        h: 0.68,
        align: "center",
        valign: "middle",
        fontFace: "Lexend",
        fontSize: 14,
        bold: true,
        color: theme.iconStroke,
      });
    }

    slide.addText(card.section ? `${card.section} · #${i + 1}` : `#${i + 1}`, {
      x: bodyX + 0.85,
      y: cardY + 0.92,
      w: bodyW - 0.85,
      h: 0.36,
      align: "right",
      valign: "middle",
      fontFace: "Nunito",
      fontSize: 12,
      bold: true,
      color: "55678B",
    });

    // Card title & body text
    slide.addText(card.title, {
      x: bodyX,
      y: cardY + 1.56,
      w: bodyW,
      h: 0.56,
      fontFace: "Lexend",
      fontSize: 24,
      bold: true,
      color: "14274E",
      valign: "top",
    });

    const hasQuestion = Boolean(card.question);
    slide.addText(card.text, {
      x: bodyX,
      y: cardY + 2.16,
      w: bodyW,
      h: hasQuestion ? 0.94 : 1.72,
      fontFace: "Nunito",
      fontSize: 17,
      color: "14274E",
      valign: "top",
    });

    // Quick Check callout box matching .qaBox
    if (card.question) {
      const qaY = cardY + 3.18;
      const qaH = 0.72;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: bodyX,
        y: qaY,
        w: bodyW,
        h: qaH,
        rectRadius: 0.08,
        fill: { color: "F4F6FA" },
        line: { color: "D6DCE8", pt: 0.75 },
      });
      slide.addShape(pptx.ShapeType.rect, {
        x: bodyX,
        y: qaY + 0.04,
        w: 0.07,
        h: qaH - 0.08,
        fill: { color: theme.bandBg },
      });

      const runs: PptxGenJS.TextProps[] = [
        { text: "Check: ", options: { bold: true, color: "14274E" } },
        { text: card.question, options: { color: "14274E" } },
      ];
      if (card.answer) {
        runs.push({ text: ` — ${card.answer}`, options: { color: "3D5588" } });
      }
      slide.addText(runs, {
        x: bodyX + 0.18,
        y: qaY + 0.06,
        w: bodyW - 0.28,
        h: qaH - 0.12,
        fontFace: "Nunito",
        fontSize: 13.5,
        valign: "middle",
      });
    }

    // Muted card footer band matching .footer
    const footerY = cardY + 4.04;
    const footerH = 0.77;
    slide.addShape(pptx.ShapeType.rect, {
      x: cardX + 0.01,
      y: footerY,
      w: cardW - 0.02,
      h: footerH,
      fill: { color: "F4F6FA" },
    });
    slide.addShape(pptx.ShapeType.line, {
      x: cardX + 0.01,
      y: footerY,
      w: cardW - 0.02,
      h: 0,
      line: { color: "E2E7F0", pt: 0.75 },
    });

    slide.addText(`From your note: "${card.source_quote}"`, {
      x: bodyX,
      y: footerY + 0.1,
      w: bodyW,
      h: footerH - 0.2,
      fontFace: "Nunito",
      fontSize: 11.5,
      italic: true,
      color: "3D5588",
      valign: "middle",
    });

    // Subtle disclaimer outside card
    slide.addText(
      template.style.footerText || "Draft made by AI from your material. Teacher to check.",
      {
        x: cardX,
        y: 5.24,
        w: cardW,
        h: 0.28,
        fontFace: "Nunito",
        fontSize: 10,
        color: "7283A6",
      }
    );
  }

  const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  await pptx.writeFile({ fileName: `visuallearn-${slug}-cards.pptx` });
}
