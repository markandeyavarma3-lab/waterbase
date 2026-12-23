import { describe, expect, it } from "vitest";
import { LANGS, isLang, translate, untranslatedKeys } from "@/lib/i18n";
import type { MessageKey } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

describe("homepage translations", () => {
  it("offers English, Telugu and Hindi, each labelled in its own script", () => {
    expect(LANGS.map((l) => l.code)).toEqual(["en", "te", "hi"]);
    expect(LANGS.map((l) => l.label)).toEqual(["EN", "తెలుగు", "हिंदी"]);
  });

  it("accepts only known language codes", () => {
    expect(isLang("te")).toBe(true);
    expect(isLang("fr")).toBe(false);
    expect(isLang(null)).toBe(false);
  });

  it("translates hero text", () => {
    expect(translate("te", "hero.call")).toBe("ఇప్పుడే కాల్ చేయండి");
    expect(translate("hi", "hero.call")).toBe("अभी कॉल करें");
    expect(translate("en", "hero.call")).toBe("Call now");
  });

  it("keeps the English badge owner-edited in site-config", () => {
    expect(translate("en", "hero.badge")).toBe(siteConfig.heroBadge);
  });

  it("gives every stat in site-config a label in every language", () => {
    for (const { code } of LANGS) {
      for (const s of siteConfig.stats) {
        const text = translate(code, `stats.${s.key}` as MessageKey);
        expect(text, `${code} stats.${s.key}`).toBeTruthy();
        expect(text).not.toContain("stats.");
      }
    }
  });
});

describe("translation drafts", () => {
  it("has a Telugu and a Hindi draft for every homepage line", () => {
    expect(untranslatedKeys("te")).toEqual([]);
    expect(untranslatedKeys("hi")).toEqual([]);
  });
});
