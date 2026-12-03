import { describe, expect, it } from "vitest";
import { LANGUAGES, type LangCode } from "@/hooks/useLanguage";
import { getHangmanWords, getHangmanAlphabet, isWordSolved, splitLetters, norm, isGuessable, MAX_ERRORS } from "./hangman";
import type { Level } from "@/data/blocksData";

describe("hangman platform languages", () => {
  for (const language of Object.keys(LANGUAGES) as LangCode[]) {
    it.each(["A1", "A2", "B1"] as Level[])(`${language} has playable words at %s`, (level) => {
      const words = getHangmanWords(level, language);
      expect(words.length).toBeGreaterThan(1);
      const alphabet = getHangmanAlphabet(words);
      for (const { w } of words) {
        expect(isWordSolved(w, new Set())).toBe(false);
        expect(isWordSolved(w, new Set(alphabet))).toBe(true);
      }
    });
  }
  it("uses the selected language, including Valencian forms", () => {
    expect(getHangmanWords("A1", "es").find((w) => w.source === "Gos")?.w).toBe("Perro");
    expect(getHangmanWords("A1", "va").find((w) => w.source === "Vermell")?.w).toBe("Roig");
    expect(getHangmanWords("A1", "zh").find((w) => w.source === "Hola")?.w).toBe("你好");
  });
  it("keeps meaningful accents and compound script characters", () => {
    expect(norm("ñ")).not.toBe(norm("n"));
    expect(splitLetters("कुत्ता")).toEqual(["कु", "त्ता"]);
    expect(isWordSolved("L'ÀVIA", new Set(["L", "À", "V", "I", "A"]))).toBe(true);
    expect(isGuessable(" ")).toBe(false);
    expect(MAX_ERRORS).toBe(6);
  });
});