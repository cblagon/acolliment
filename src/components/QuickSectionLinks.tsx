import { Link } from "react-router-dom";
import { BookOpen, Mic } from "lucide-react";
import type { Level } from "@/data/blocksData";
import type { LangCode } from "@/hooks/useLanguage";
import { t } from "@/i18n/ui";

export type QuickSection = "gramatica" | "presentacions";

/** Direct shortcuts to grammar and oral presentations for a level. */
export function QuickSectionLinks({ level, helpLang, onJump }: { level: Level; helpLang: LangCode; onJump?: (s: QuickSection) => void }) {
  const items: { id: QuickSection; label: string; icon: typeof BookOpen; cls: string }[] = [
    { id: "gramatica", label: t(helpLang, "grammar"), icon: BookOpen, cls: "bg-primary text-primary-foreground" },
    { id: "presentacions", label: t(helpLang, "oralPresentations"), icon: Mic, cls: "bg-bloom-pink text-white" },
  ];
  return (
    <nav className="flex flex-wrap gap-3" aria-label={`${level}`}>
      {items.map(({ id, label, icon: Icon, cls }) =>
        onJump ? (
          <button key={id} onClick={() => onJump(id)} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold shadow-md hover:shadow-lg transition-all active:scale-95 ${cls}`}>
            <Icon className="w-5 h-5" /> {label}
          </button>
        ) : (
          <Link key={id} to={`/nivell?level=${level}&section=${id}`} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold shadow-md hover:shadow-lg transition-all active:scale-95 ${cls}`}>
            <Icon className="w-5 h-5" /> {label} · {level}
          </Link>
        ),
      )}
    </nav>
  );
}