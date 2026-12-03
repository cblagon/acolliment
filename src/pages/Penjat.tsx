import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANGUAGES, useLanguages, type LangCode } from "@/hooks/useLanguage";
import { t } from "@/i18n/ui";
import type { Level } from "@/data/blocksData";
import { getHangmanWords, getHangmanAlphabet, splitLetters, norm, isGuessable, isWordSolved, MAX_ERRORS } from "@/lib/hangman";

const Hangman = ({ errors }: { errors: number }) => {
  const parts = [
    // head
    <circle key="head" cx="140" cy="70" r="18" stroke="currentColor" strokeWidth="4" fill="none" />,
    // body
    <line key="body" x1="140" y1="88" x2="140" y2="140" stroke="currentColor" strokeWidth="4" />,
    // left arm
    <line key="larm" x1="140" y1="100" x2="115" y2="125" stroke="currentColor" strokeWidth="4" />,
    // right arm
    <line key="rarm" x1="140" y1="100" x2="165" y2="125" stroke="currentColor" strokeWidth="4" />,
    // left leg
    <line key="lleg" x1="140" y1="140" x2="120" y2="170" stroke="currentColor" strokeWidth="4" />,
    // right leg
    <line key="rleg" x1="140" y1="140" x2="160" y2="170" stroke="currentColor" strokeWidth="4" />,
  ];
  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48 text-foreground">
      {/* gallows */}
      <line x1="20" y1="185" x2="120" y2="185" stroke="currentColor" strokeWidth="4" />
      <line x1="50" y1="185" x2="50" y2="20" stroke="currentColor" strokeWidth="4" />
      <line x1="50" y1="20" x2="140" y2="20" stroke="currentColor" strokeWidth="4" />
      <line x1="140" y1="20" x2="140" y2="52" stroke="currentColor" strokeWidth="4" />
      {parts.slice(0, errors)}
    </svg>
  );
};

function Game({ language, level, helpLang }: { language: LangCode; level: Level; helpLang: LangCode }) {
  const words = useMemo(() => getHangmanWords(level, language), [level, language]);
  const alphabet = useMemo(() => getHangmanAlphabet(words), [words]);
  const [index, setIndex] = useState(() => Math.floor(Math.random() * words.length));
  const word = words[index];
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const letters = word ? splitLetters(word.w) : [];
  const won = Boolean(word && isWordSolved(word.w, guessed));
  const lost = errors >= MAX_ERRORS;
  const finished = won || lost;
  const es = helpLang === "es";
  const newWord = () => {
    setIndex((previous) => words.length > 1 ? (previous + 1 + Math.floor(Math.random() * (words.length - 1))) % words.length : 0);
    setGuessed(new Set());
    setErrors(0);
  };
  const guess = (letter: string) => {
    const key = norm(letter);
    if (finished || guessed.has(key) || !alphabet.includes(key)) return;
    const next = new Set(guessed).add(key);
    setGuessed(next);
    if (!letters.some((l) => norm(l) === key)) {
      const nextErrors = errors + 1;
      setErrors(nextErrors);
      if (nextErrors === MAX_ERRORS) setLosses((v) => v + 1);
    } else if (word && isWordSolved(word.w, next)) setWins((v) => v + 1);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;
      if (alphabet.includes(norm(e.key))) guess(e.key);
      if (e.key === "Enter" && finished) newWord();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  if (!word) return <p role="status">{es ? "No hay palabras disponibles en este nivel." : "No hi ha paraules disponibles en aquest nivell."}</p>;
  const rtl = ["ar", "ha", "ur", "ps"].includes(language);
  return (
    <div className="rounded-lg border-2 border-border bg-card p-4 sm:p-6 shadow-lg space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-secondary px-2.5 py-1 text-xs font-bold text-secondary-foreground">{t(helpLang, "level")} {level}</span>
          <span className="text-3xl" aria-label={es ? "Pista" : "Pista"}>{word.clue}</span>
        </div>
        <div className="text-sm text-muted-foreground">✅ {wins} · ❌ {losses}</div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <Hangman errors={errors} />
        <div className="flex-1 min-w-0 w-full text-center">
          <div dir={rtl ? "rtl" : "ltr"} className="flex flex-wrap justify-center gap-1.5 mb-4" aria-label={es ? "Palabra" : "Paraula"}>
            {letters.map((l, i) => !isGuessable(l) ? (
              <span key={i} className="flex h-12 w-4 items-end justify-center">{l}</span>
            ) : (
              <span key={i} className="min-w-10 h-12 px-1 border-b-4 border-foreground flex items-end justify-center text-2xl font-extrabold">
                {guessed.has(norm(l)) || finished ? l : ""}
              </span>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{es ? "Errores" : "Errors"}: <span className="font-bold text-foreground">{errors}</span> / {MAX_ERRORS}</p>
          {won && <p role="status" className="mt-3 text-lg font-extrabold text-accent">🎉 {es ? "¡Muy bien! ¡Has acertado!" : "Molt bé! Has encertat!"}</p>}
          {lost && <p role="status" className="mt-3 text-lg font-extrabold text-destructive">{es ? "La palabra era:" : "La paraula era:"} <span dir="auto" className="underline">{word.w}</span></p>}
        </div>
      </div>
      <div dir={rtl ? "rtl" : "ltr"} className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 max-h-72 overflow-y-auto p-1">
        {alphabet.map((l) => {
          const used = guessed.has(l);
          const correct = used && letters.some((x) => norm(x) === l);
          return <Button key={l} variant="secondary" onClick={() => guess(l)} disabled={used || finished}
            className={`h-11 min-w-0 px-1 rounded-md font-bold text-base ${used ? correct ? "bg-accent text-accent-foreground" : "bg-destructive text-destructive-foreground" : "bg-muted text-foreground hover:bg-muted/70"}`}>
            {l}
          </Button>;
        })}
      </div>
      <div className="flex justify-center">
        <Button onClick={newWord}><RotateCcw className="mr-2 h-4 w-4" />{es ? "Nueva palabra" : "Nova paraula"}</Button>
      </div>
    </div>
  );
}

export default function Penjat() {
  const { targetLang, helpLang } = useLanguages();
  const [language, setLanguage] = useState<LangCode>(targetLang);
  const [level, setLevel] = useState<Level>("A1");
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="container py-4 flex items-center justify-between gap-3 flex-wrap">
          <Button variant="ghost" asChild><Link to="/jocs"><ArrowLeft className="mr-2 h-4 w-4" />{t(helpLang, "back")}</Link></Button>
          <h1 className="text-xl font-extrabold">🎯 {t(helpLang, "hangman")}</h1>
          <div className="flex rounded-md bg-muted p-1 gap-1">
            {(["A1", "A2", "B1"] as Level[]).map((lv) => <Button key={lv} size="sm" variant={level === lv ? "default" : "ghost"} aria-pressed={level === lv} onClick={() => setLevel(lv)}>{lv}</Button>)}
          </div>
        </div>
      </header>
      <main className="container py-8 max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <label htmlFor="hangman-language" className="font-semibold">{t(helpLang, "learning")}:</label>
          <select id="hangman-language" value={language} onChange={(e) => setLanguage(e.target.value as LangCode)} className="max-w-full rounded-md border border-border bg-background px-3 py-2 text-foreground">
            {Object.entries(LANGUAGES).map(([code, { name, nativeName }]) => <option key={code} value={code}>{name} · {nativeName}</option>)}
          </select>
        </div>
        <Game key={`${language}:${level}`} language={language} level={level} helpLang={helpLang} />
      </main>
    </div>
  );
}
