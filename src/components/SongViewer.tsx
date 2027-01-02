import { type Bloc } from "@/data/blocksData";
import { getSongsForBloc, getSongUrl, getSongAlternativeUrl } from "@/data/songsData";
import { LANGUAGES, useLanguages, type LangCode } from "@/hooks/useLanguage";
import { t } from "@/i18n/ui";
import { tBlocName } from "@/i18n/blocNames";
import { ArrowLeft, ExternalLink, Music, Search } from "lucide-react";

interface SongViewerProps {
  bloc: Bloc;
  targetLang?: LangCode;
  onBack: () => void;
}

const COPY: Partial<Record<LangCode, { open: string; search: string; alternative: string; notice: string }>> = {
  ca: { open: "Obrir a YouTube", search: "Cercar cançons a YouTube", alternative: "Si no es reprodueix, cercar alternatives", notice: "Els vídeos s'obren a YouTube. Les cerques no són cançons verificades: comprova la llengua i el contingut dels resultats abans d'utilitzar-los." },
  va: { open: "Obrir a YouTube", search: "Buscar cançons a YouTube", alternative: "Si no es reproduïx, buscar alternatives", notice: "Els vídeos s'obrin a YouTube. Les cerques no són cançons verificades: comprova la llengua i el contingut dels resultats abans d'utilitzar-los." },
  es: { open: "Abrir en YouTube", search: "Buscar canciones en YouTube", alternative: "Si no se reproduce, buscar alternativas", notice: "Los vídeos se abren en YouTube. Las búsquedas no son canciones verificadas: comprueba el idioma y el contenido de los resultados antes de utilizarlos." },
  en: { open: "Open on YouTube", search: "Search for songs on YouTube", alternative: "If it won't play, search for alternatives", notice: "Videos open on YouTube. Searches are not verified songs: check the language and content of the results before using them." },
  fr: { open: "Ouvrir sur YouTube", search: "Chercher des chansons sur YouTube", alternative: "Si la vidéo ne fonctionne pas, chercher des alternatives", notice: "Les vidéos s'ouvrent sur YouTube. Les recherches ne sont pas des chansons vérifiées : vérifiez la langue et le contenu des résultats avant de les utiliser." },
  gl: { open: "Abrir en YouTube", search: "Buscar cancións en YouTube", alternative: "Se non se reproduce, buscar alternativas", notice: "Os vídeos ábrense en YouTube. As buscas non son cancións verificadas: comproba a lingua e o contido dos resultados antes de utilizalos." },
  ur: { open: "یوٹیوب پر کھولیں", search: "یوٹیوب پر گانے تلاش کریں", alternative: "ویڈیو نہ چلے تو متبادل تلاش کریں", notice: "ویڈیوز یوٹیوب پر کھلتی ہیں۔ تلاش کے نتائج تصدیق شدہ گانے نہیں ہیں؛ استعمال سے پہلے زبان اور مواد چیک کریں۔" },
  ps: { open: "په یوټیوب کې پرانیزئ", search: "په یوټیوب کې سندرې ولټوئ", alternative: "که ویډیو نه چلېږي، بدیلونه ولټوئ", notice: "ویډیوګانې په یوټیوب کې پرانیستل کېږي. د لټون پایلې تایید شوې سندرې نه دي؛ د کارولو مخکې یې ژبه او منځپانګه وګورئ." },
};

export function SongViewer({ bloc, targetLang = "ca", onBack }: SongViewerProps) {
  const { helpLang } = useLanguages();
  const songs = getSongsForBloc(bloc.id, targetLang, bloc.nom);
  const copy = COPY[helpLang] ?? COPY.en!;
  const langLabel = LANGUAGES[targetLang].nativeName;

  return (
    <div className="flex flex-col items-center gap-6 animate-reveal-up max-w-2xl mx-auto">
      <div className="flex items-center justify-between gap-3 flex-wrap w-full">
        <button onClick={onBack} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors active:scale-95">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold text-sm">{t(helpLang, "back")}</span>
        </button>
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Music className="w-5 h-5 shrink-0" />
          <span>{bloc.emoji} {t(helpLang, "songs")} — {tBlocName(bloc.nom, helpLang)}</span>
        </h2>
      </div>
      <p className="text-sm font-semibold text-primary">🎯 {langLabel}</p>
      <p className="w-full rounded-xl border border-border bg-muted/50 p-4 text-sm text-muted-foreground" role="note">{copy.notice}</p>
      <div className="w-full space-y-4">
        {songs.map((song) => (
          <article key={song.youtubeId ?? song.searchQuery ?? song.title} className="rounded-2xl border-2 border-border bg-card p-4 space-y-3">
            <a href={getSongUrl(song)} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-lg hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${bloc.color} text-white`}>
                {song.youtubeId ? <Music className="w-5 h-5" /> : <Search className="w-5 h-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm break-words">{song.youtubeId ? song.title : `${copy.search} — ${langLabel}`}</h3>
                <p className="text-xs text-muted-foreground mt-1 break-words" lang={targetLang}>{song.artist} · {song.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-primary mt-2">{song.youtubeId ? copy.open : copy.search} <ExternalLink className="w-4 h-4" /></span>
              </div>
            </a>
            {song.youtubeId && <a href={getSongAlternativeUrl(song, targetLang)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground underline underline-offset-4 hover:text-primary">
              <Search className="w-3.5 h-3.5" /> {copy.alternative}
            </a>}
          </article>
        ))}
      </div>
    </div>
  );
}
