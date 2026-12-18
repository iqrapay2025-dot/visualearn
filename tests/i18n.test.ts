import { describe, expect, it } from "vitest";
import {
  getTranslations,
  isValidLocale,
  LOCALE_META,
  LOCALES,
  TRANSLATIONS,
} from "../lib/i18n";

function collectLeafStrings(obj: unknown, prefix = ""): Array<{ key: string; value: unknown }> {
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectLeafStrings(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectLeafStrings(v, prefix ? `${prefix}.${k}` : k)
    );
  }
  return [{ key: prefix, value: obj }];
}

describe("i18n translations (English, Yoruba, Igbo, Hausa)", () => {
  it("supports all 4 locales and validates locale codes safely", () => {
    expect(LOCALES).toEqual(["en", "yo", "ig", "ha"]);
    expect(isValidLocale("yo")).toBe(true);
    expect(isValidLocale("ig")).toBe(true);
    expect(isValidLocale("ha")).toBe(true);
    expect(isValidLocale("fr")).toBe(false);
    for (const loc of LOCALES) {
      expect(LOCALE_META[loc].speechLang).toMatch(/-NG$/);
    }
  });

  it("provides matching non-empty UI strings for English, Yoruba, Igbo, and Hausa", () => {
    const enLeaves = collectLeafStrings(TRANSLATIONS.en);
    expect(enLeaves.length).toBeGreaterThan(80);

    for (const loc of LOCALES) {
      const dict = getTranslations(loc);
      const leaves = collectLeafStrings(dict);
      expect(leaves.map((l) => l.key)).toEqual(enLeaves.map((l) => l.key));
      for (const leaf of leaves) {
        expect(typeof leaf.value).toBe("string");
        expect(String(leaf.value).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps array counts identical across steps, features, rules, and tour guides", () => {
    for (const loc of LOCALES) {
      const t = TRANSLATIONS[loc];
      expect(t.home.steps).toHaveLength(TRANSLATIONS.en.home.steps.length);
      expect(t.home.featuresList).toHaveLength(TRANSLATIONS.en.home.featuresList.length);
      expect(t.about.rules).toHaveLength(TRANSLATIONS.en.about.rules.length);
      expect(t.tour.homeSteps).toHaveLength(4);
      expect(t.tour.studioSteps).toHaveLength(6);
    }
  });
});
