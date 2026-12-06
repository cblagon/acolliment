# Project Architecture Rules

- Route all dynamic learning-content translations through the server-side `ai-text-tools` function and cache successful results in the browser, so credentials remain private and repeated views do not incur duplicate AI requests.
- ESO translations use source-content/language cache keys and shared in-flight requests; pass the same translated vocabulary to cards, pronunciation and quizzes to avoid inconsistent language fallbacks.
- Store curated ESO concept explanations separately and scope mathematical meanings to mathematics modules; translate supplementary help independently so cards remain usable while it loads.
- Keep shared ESO procedure modules first and append course-specific modules, preserving existing module identifiers and providing progressive everyday scenarios.
- Derive translator language choices from the shared platform language registry, retaining any translator-only languages, so new platform languages remain selectable automatically.
- Derive spellchecker languages from the shared platform registry and pass the selected language to server-side correction without translation; default to the learning language to match the student's context.
- Hangman uses exact curated target-language vocabulary by level, never fallback translations; segment Unicode graphemes and derive playable keys from the word pool so every script is solvable offline.
- Verb maps translate full subject-and-verb forms into the selected learning language independently of help-language UI, cache by source/language, and show Catalan-specific families only for Catalan to avoid teaching incorrect endings.
- Verb maps use hand-written conjugations from `src/data/verbMaps.ts` (keyed by the Catalan infinitive) when a language has one, falling back to AI translation only for the rest, so learners see reliable forms.
