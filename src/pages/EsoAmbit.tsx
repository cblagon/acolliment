import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ScrollText, ArrowRight } from "lucide-react";
import { getAmbit } from "@/data/esoData";
import type { Bloc } from "@/data/blocksData";
import { EsoModule } from "@/components/EsoModule";
import { QuickSectionLinks } from "@/components/QuickSectionLinks";
import { useEsoTranslations } from "@/hooks/useEsoTranslations";
import { useLanguages } from "@/hooks/useLanguage";
import { t } from "@/i18n/ui";
import { tBlocName } from "@/i18n/blocNames";

type View =
  | { type: "grid" }
  | { type: "fitxes"; bloc: Bloc }
  | { type: "quiz"; bloc: Bloc };

export default function EsoAmbit() {
  const { curs: cursId, ambit: ambitId } = useParams<{ curs: string; ambit: string }>();
  const found = cursId && ambitId ? getAmbit(cursId, ambitId) : undefined;
  const { targetLang, helpLang } = useLanguages();
  const [view, setView] = useState<View>({ type: "grid" });
  const headings = useEsoTranslations(found ? [found.ambit.nom, found.ambit.descripcio, ...found.ambit.blocs.map((bloc) => bloc.nom)] : [], helpLang);

  if (!found) return <Navigate to="/eso" replace />;
  const { curs, ambit } = found;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container py-4 flex items-center justify-between gap-3">
          <Link to={`/eso/${curs.id}`} className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold text-sm">
            <ArrowLeft className="w-4 h-4" /> {curs.nom}
          </Link>
          <h1 className="text-xl font-extrabold flex items-center gap-2 text-center">
            <span className="text-2xl">{ambit.emoji}</span> {headings.lines?.[0] ?? ambit.nom}
          </h1>
          <div className="w-16" />
        </div>
      </header>
      <main className="container py-8">
        {view.type === "grid" && (
          <>
            <p className="text-muted-foreground mb-6 text-balance" dir="auto">{headings.lines?.[1] ?? ambit.descripcio}</p>
            <div className="mb-6">
              <QuickSectionLinks level={({ "1eso": "A1", "2eso": "A2", "3eso": "B1", "4eso": "B1" } as const)[curs.id] ?? "A1"} helpLang={helpLang} />
            </div>
            {ambit.id === "tutoria" && (
              <Link
                to="/normes-centre"
                className="group mb-6 flex items-center gap-4 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:-translate-y-0.5 bg-gradient-to-r from-bloom-green to-bloom-teal text-white"
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 flex-shrink-0">
                  <ScrollText className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-wider opacity-80 font-semibold">Mòdul especial</p>
                  <p className="font-extrabold text-lg leading-tight">Normes de funcionament del centre</p>
                  <p className="text-sm opacity-90">Targetes amb ✅/❌ i àudio per practicar el català.</p>
                </div>
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            {ambit.blocs.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-muted-foreground/30 p-12 text-center text-muted-foreground">
                <p className="text-lg font-semibold">Properament</p>
                <p className="text-sm mt-2">Els mòduls d'aquest àmbit per a {curs.nom} encara s'estan preparant.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {ambit.blocs.map((bloc, index) => (
                  <button
                    key={bloc.id}
                    onClick={() => setView({ type: "fitxes", bloc })}
                    className={`group relative flex flex-col items-center justify-center gap-3 rounded-2xl p-6 pt-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 active:scale-[0.97] ${bloc.color} text-white animate-reveal-up`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <span className="text-5xl drop-shadow-sm transition-transform duration-300 group-hover:scale-110">{bloc.emoji}</span>
                    <span className="font-bold text-base leading-tight text-center" dir="auto">{headings.lines?.[index + 2] ?? tBlocName(bloc.nom, helpLang)}</span>
                    {(bloc.fitxes.length === 0 || curs.enConstruccio) && (
                      <span className="absolute top-2 right-2 rounded-full bg-bloom-yellow text-foreground text-[10px] font-bold px-2 py-0.5 shadow">🚧 En construcció</span>
                    )}
                    <span className="text-xs opacity-80">{bloc.fitxes.length} {t(helpLang, "fitxesCount")}</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {view.type === "fitxes" && view.bloc.fitxes.length === 0 && (
          <div className="max-w-xl mx-auto text-center rounded-2xl border-2 border-dashed border-bloom-yellow bg-bloom-yellow/15 p-10">
            <p className="text-6xl mb-4">{view.bloc.emoji}</p>
            <h2 className="text-2xl font-extrabold mb-2">{tBlocName(view.bloc.nom, helpLang)}</h2>
            <p className="font-semibold">🚧 En construcció</p>
            <p className="text-muted-foreground mt-2">Encara estem preparant i modificant les fitxes d'aquest mòdul. Torna-hi aviat!</p>
            <button onClick={() => setView({ type: "grid" })} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2 font-bold">
              <ArrowLeft className="w-4 h-4" /> Tornar
            </button>
          </div>
        )}
        {view.type !== "grid" && view.bloc.fitxes.length > 0 && (
          <EsoModule
            key={view.bloc.id}
            bloc={view.bloc}
            targetLang={targetLang}
            helpLang={helpLang}
            quiz={view.type === "quiz"}
            onBack={() => setView({ type: "grid" })}
            onQuiz={() => setView({ type: "quiz", bloc: view.bloc })}
            onCards={() => setView({ type: "fitxes", bloc: view.bloc })}
          />
        )}
      </main>
    </div>
  );
}
