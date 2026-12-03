/// <reference lib="es2022.intl" />
import { getBlocsByLevel, type Level } from "@/data/blocksData";
import { translations } from "@/data/translations";
import { translationsGl } from "@/data/translationsGl";
import { translationsPs } from "@/data/translationsPs";
import { translationsVa } from "@/data/translationsVa";
import type { LangCode } from "@/hooks/useLanguage";

export type HangmanWord = { w: string; clue: string; source: string };
export const MAX_ERRORS = 6;

// Keep combining marks with their letter (especially Indic scripts).
const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
export function splitLetters(text: string): string[] {
  return Array.from(segmenter.segment(text.normalize("NFC")), ({ segment }) => segment);
}
export function norm(letter: string): string {
  return letter.normalize("NFC").toUpperCase();
}
export function isGuessable(letter: string): boolean {
  return /\p{L}/u.test(letter);
}

export function getHangmanWords(level: Level, language: LangCode): HangmanWord[] {
  const seen = new Set<string>();
  return getBlocsByLevel(level).flatMap((bloc) => bloc.fitxes.flatMap((fitxa) => {
    const source = fitxa.paraula;
    // Never substitute English or a related language for missing translations.
    const translated = language === "ca" ? source
      : language === "va" ? translationsVa[source] ?? source
      : language === "gl" ? translationsGl[source] ?? translations[source]?.gl
      : language === "ps" ? translationsPs[source]
      : translations[source]?.[language];
    if (!translated) return [];
    const w = translated.split(/\s*\/\s*/u)[0].trim().normalize("NFC");
    const letters = splitLetters(w);
    if (letters.some((letter) => /[\p{N}…?？]/u.test(letter)) || letters.filter(isGuessable).length < 2 || letters.length > 24 || seen.has(norm(w))) return [];
    seen.add(norm(w));
    return [{ w, clue: fitxa.emoji, source }];
  }));
}

export function getHangmanAlphabet(words: HangmanWord[]): string[] {
  return [...new Set(words.flatMap(({ w }) => splitLetters(w).filter(isGuessable).map(norm)))].sort();
}

export function isWordSolved(word: string, guessed: Set<string>): boolean {
  return splitLetters(word).every((letter) => !isGuessable(letter) || guessed.has(norm(letter)));
}