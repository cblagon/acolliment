import { type LangCode } from "@/hooks/useLanguage";
import { LANGUAGES } from "@/hooks/useLanguage";

export interface Song {
  title: string;
  artist: string;
  /** Direct YouTube video (curated). */
  youtubeId?: string;
  /** Fallback: opens a YouTube search in the target language. */
  searchQuery?: string;
  description: string;
}

// Maps bloc IDs to curated YouTube songs in Catalan
// Availability and titles checked with YouTube oEmbed on 2027-01-02; playback can still vary by region.
export const blocSongs: Record<string, Song[]> = {
  salutacions: [
    { title: "Bon Dia!", youtubeId: "BF7w-xJUlwM", artist: "Dàmaris Gelabert", description: "Videoclip oficial per aprendre a dir bon dia en català." },
    { title: "Qui sóc jo?", youtubeId: "_EITuHjRJxc", artist: "Dàmaris Gelabert", description: "Cançó per presentar-se: qui sóc, com em dic, d'on vinc." },
  ],
  animals: [
    { title: "Els mosquits (parts del cos i animals)", youtubeId: "4jVSaapPujY", artist: "Dàmaris Gelabert", description: "Cançó divertida sobre mosquits que piquen: aprèn noms d'animals i parts del cos." },
    { title: "Naturalment", youtubeId: "LBZF2mTvybQ", artist: "Dàmaris Gelabert", description: "Cançó sobre la natura i els animals que hi viuen." },
  ],
  ocells: [
    { title: "La tardor que jo conec", youtubeId: "gYGjWa8Dip4", artist: "Dàmaris Gelabert", description: "Cançó sobre la tardor: ocells, fulles i natura." },
    { title: "Anem d'excursió", youtubeId: "M8lJSvOw4l4", artist: "Dàmaris Gelabert", description: "Anem d'excursió al camp i observem els ocells i la natura." },
  ],
  aula: [
    { title: "Fem una fila", youtubeId: "9g13so-jJqk", artist: "Dàmaris Gelabert", description: "Cançó per fer una fila a l'escola: vocabulari de l'aula." },
    { title: "L'abecedari", youtubeId: "ITUmXHq7Y-A", artist: "Dàmaris Gelabert", description: "Aprèn l'abecedari en català cantant!" },
  ],
  colors: [
    { title: "Cançó dels colors", youtubeId: "HrBoYZq5Xkk", artist: "Contes i Cançons Infantils en Català", description: "Verd, blau, vermell, groc... Aprèn tots els colors cantant!" },
    { title: "Les vocals", youtubeId: "whuKasZzqDU", artist: "Dàmaris Gelabert", description: "A, E, I, O, U – les vocals en català amb colors i dibuixos." },
  ],
  gimnas: [
    { title: "Mou el cos!", youtubeId: "72p1AdzrSs8", artist: "Dàmaris Gelabert", description: "Videoclip oficial per moure el cos i fer exercici cantant." },
    { title: "Els mosquits (parts del cos)", youtubeId: "4jVSaapPujY", artist: "Dàmaris Gelabert", description: "Un mosquit m'ha picat a l'orella, al nas, a la mà... Aprèn les parts del cos!" },
  ],
  "jocs-taula": [
    { title: "Tot sona!", youtubeId: "CfIVJNZRSDQ", artist: "Dàmaris Gelabert", description: "Cançó sobre instruments i jocs musicals: tot sona al nostre voltant!" },
    { title: "Tat!", youtubeId: "soCcuM6zSkg", artist: "Dàmaris Gelabert", description: "Cançó rítmica per jugar i aprendre paraules noves." },
  ],
  mercat: [
    { title: "Fruites i verdures", youtubeId: "fbEIibeZawI", artist: "Dàmaris Gelabert", description: "Poma, plàtan, pastanaga... Aprèn els noms de fruites i verdures." },
    { title: "Sol solet i cançons populars", youtubeId: "2nMyu2WRcPs", artist: "Contes i Cançons Infantils en Català", description: "Col·lecció de cançons populars catalanes amb vocabulari quotidià." },
  ],
  familia: [
    { title: "Tu", youtubeId: "V1p89c4_klU", artist: "Dàmaris Gelabert", description: "Cançó sobre les persones que estimem: família i amics." },
    { title: "La festa de la Pau", youtubeId: "-ISx80tGzgg", artist: "Dàmaris Gelabert", description: "Cançó sobre la convivència, la família i la pau." },
  ],
  "cos-huma": [
    { title: "Els mosquits (parts del cos)", youtubeId: "4jVSaapPujY", artist: "Dàmaris Gelabert", description: "Un mosquit m'ha picat a l'orella, al nas, a la mà... Totes les parts del cos!" },
    { title: "Mou el cos!", youtubeId: "72p1AdzrSs8", artist: "Dàmaris Gelabert", description: "Cap, braços, cames, peus... Mou tot el cos cantant!" },
  ],
  roba: [
    { title: "Comença l'estiu!", youtubeId: "d3NWWRsgO3k", artist: "Dàmaris Gelabert", description: "Cançó d'estiu: banyador, samarreta, sandàlies... roba d'estiu!" },
    { title: "Cançó dels colors", youtubeId: "HrBoYZq5Xkk", artist: "Contes i Cançons Infantils en Català", description: "Groc, groc, groc és el vestit que porto... Colors i roba!" },
  ],
  menjar: [
    { title: "Fruites i verdures", youtubeId: "fbEIibeZawI", artist: "Dàmaris Gelabert", description: "Poma, plàtan, pastanaga... Aprèn vocabulari del menjar." },
    { title: "Anem a la piscina", youtubeId: "oPTr1ViMfXE", artist: "Dàmaris Gelabert", description: "Cançó d'estiu amb vocabulari de menjar i begudes." },
  ],
  numeros: [
    { title: "L'abecedari", youtubeId: "ITUmXHq7Y-A", artist: "Dàmaris Gelabert", description: "Aprèn lletres i números cantant l'abecedari." },
    { title: "Els mesos de l'any", youtubeId: "Wmnol9SPy_8", artist: "Dàmaris Gelabert", description: "Gener, febrer, març... Compta els 12 mesos cantant." },
  ],
  "dies-setmana": [
    { title: "Els dies de la setmana", youtubeId: "4atoVE3t-yo", artist: "Dàmaris Gelabert", description: "Dilluns, dimarts, dimecres... Videoclip oficial dels dies de la setmana." },
    { title: "Els mesos de l'any", youtubeId: "Wmnol9SPy_8", artist: "Dàmaris Gelabert", description: "Gener, febrer, març... tots els mesos de l'any cantant." },
  ],
  emocions: [
    { title: "Bye Bye Monstre", youtubeId: "SqunqCHk0pI", artist: "Dagoll Dagom i Dàmaris Gelabert", description: "Cançó per perdre la por: adéu monstres, hola valentia!" },
    { title: "Aplaudiments!", youtubeId: "OMQD1e_vGiw", artist: "Dàmaris Gelabert", description: "Cançó sobre l'alegria, aplaudir i celebrar junts." },
  ],
  casa: [
    { title: "Rentem les dents", youtubeId: "jo85FWjvdjs", artist: "Dàmaris Gelabert", description: "Cançó sobre la higiene a casa: rentar-se les dents cada dia!" },
    { title: "El núvol de la son", youtubeId: "BgYeSKo7ZBc", artist: "Dàmaris Gelabert", description: "Cançó per anar a dormir: el llit, l'habitació, bona nit!" },
  ],
  transport: [
    { title: "Anem d'excursió", youtubeId: "M8lJSvOw4l4", artist: "Dàmaris Gelabert", description: "Anem d'excursió! Vocabulari de transport i viatges." },
    { title: "Què seré quan sigui gran?", youtubeId: "O2QsUewF-Ow", artist: "Dàmaris Gelabert", description: "Cançó sobre professions: conductor, pilot, bomber..." },
  ],
  natura: [
    { title: "Naturalment", youtubeId: "LBZF2mTvybQ", artist: "Dàmaris Gelabert", description: "Cançó sobre la natura: arbres, rius, muntanyes i animals." },
    { title: "La tardor que jo conec", youtubeId: "gYGjWa8Dip4", artist: "Dàmaris Gelabert", description: "Fulles, pluja, colors de tardor... La natura en català." },
  ],
};

/** Curated songs for languages other than Catalan, keyed by lang then bloc id. */
const songsByLang: Partial<Record<LangCode, Record<string, Song[]>>> = {
  es: {
    salutacions: [
      { title: "Hola ¿Qué tal?", artist: "Super Simple Español", youtubeId: "ieeVRAsaal0", description: "Canción de saludos en español." },
    ],
    colors: [
      { title: "¿Cuál es tu color favorito?", artist: "Super Simple Español", youtubeId: "PHPbg9x8Gvs", description: "Aprende los colores cantando." },
    ],
    numeros: [
      { title: "Cuenta y muévete (1–20)", artist: "Super Simple Español", youtubeId: "BdblGwDylYk", description: "Cuenta del 1 al 20 en español." },
    ],
  },
  en: {
    salutacions: [
      { title: "Hello Song", artist: "Super Simple Songs", youtubeId: "tVlcKp3bWH8", description: "Say hello in English!" },
    ],
    colors: [
      { title: "I See Something Blue", artist: "Super Simple Songs", youtubeId: "jYAWf8Y91hA", description: "Learn the colours in English." },
    ],
    numeros: [
      { title: "Numbers Song 1–20", artist: "The Singing Walrus", youtubeId: "D0Ajq682yrA", description: "Count from 1 to 20 in English." },
    ],
  },
  fr: {
    salutacions: [
      { title: "Bonjour, Bonjour !", artist: "Alain Le Lait", youtubeId: "atNkI6QFZ50", description: "Chanson de salutations en français." },
    ],
    colors: [
      { title: "Couleurs – Arc-en-ciel", artist: "Alain Le Lait", youtubeId: "-4kNeFGBAcw", description: "Apprends les couleurs en chantant." },
    ],
  },
  gl: {
    salutacions: [
      { title: "Bos días — saúdos en galego", artist: "YouTube", searchQuery: "cancion bos dias saudos galego nenos", description: "Aprende a saudar en galego cantando." },
      { title: "Como te chamas? — presentacións", artist: "YouTube", searchQuery: "cancion infantil galego como te chamas presentarse", description: "Canción para presentarse en galego." },
    ],
    animals: [
      { title: "Os animais en galego", artist: "YouTube", searchQuery: "cancion infantil galego os animais", description: "Nomes de animais cantando en galego." },
    ],
    aula: [
      { title: "O abecedario galego", artist: "YouTube", searchQuery: "cancion abecedario galego nenos", description: "As letras e o vocabulario da aula." },
    ],
    colors: [
      { title: "As cores en galego", artist: "YouTube", searchQuery: "cancion infantil galego as cores", description: "Vermello, azul, verde... as cores cantando." },
    ],
    numeros: [
      { title: "Os números do 1 ao 10", artist: "YouTube", searchQuery: "cancion infantil galego numeros 1 ao 10 contar", description: "Conta do 1 ao 10 en galego." },
    ],
    familia: [
      { title: "A miña familia", artist: "YouTube", searchQuery: "cancion infantil galega a familia pai nai", description: "Vocabulario da familia en galego." },
    ],
    "cos-huma": [
      { title: "As partes do corpo", artist: "YouTube", searchQuery: "cancion infantil galega partes do corpo", description: "Cabeza, brazos, pernas... en galego." },
    ],
    menjar: [
      { title: "Froitas e verduras", artist: "YouTube", searchQuery: "cancion infantil galega froitas e verduras", description: "Vocabulario da comida en galego." },
    ],
    emocions: [
      { title: "As emocións", artist: "YouTube", searchQuery: "cancion infantil galega emocions sentimentos", description: "Alegría, medo, tristeza... en galego." },
    ],
    "dies-setmana": [
      { title: "Os días da semana", artist: "YouTube", searchQuery: "cancion galega dias da semana nenos", description: "Luns, martes, mércores... cantando." },
    ],
    casa: [
      { title: "A miña casa", artist: "YouTube", searchQuery: "cancion infantil galega a casa habitacions", description: "As estancias da casa en galego." },
    ],
    roba: [
      { title: "A roupa", artist: "YouTube", searchQuery: "cancion infantil galega a roupa vestirse", description: "Vocabulario da roupa en galego." },
    ],
  },
};

/** Explicit language qualifiers prevent a missing language from becoming an English-song search. */
export const SONG_SEARCH_TERMS: Record<LangCode, string> = {
  ca: "cançons per aprendre vocabulari en català",
  va: "cançons per aprendre vocabulari en valencià Dani Miquel",
  es: "canciones para aprender español",
  gl: "cancións para aprender galego",
  en: "English vocabulary learning songs",
  fr: "chansons pour apprendre le français",
  it: "canzoni per imparare italiano",
  pt: "canções para aprender português de Portugal",
  ptBR: "músicas para aprender português brasileiro",
  ro: "cântece pentru învățarea limbii române",
  el: "ελληνικά παιδικά τραγούδια",
  uk: "українські дитячі пісні",
  ar: "أغاني تعليمية للأطفال باللغة العربية",
  ur: "اردو بچوں کے گیت Urdu nursery rhymes",
  ps: "پښتو د ماشومانو سندرې Pashto children songs",
  hi: "हिन्दी बाल गीत",
  zh: "中文 儿歌 学习",
  wo: "comptines en wolof woy",
  mnk: "songs in Mandinka language children",
  ha: "أغاني للأطفال باللهجة الحسانية hassaniya",
  snk: "chansons en soninké enfants",
  srk: "chansons en sarakolé soninké enfants",
};

// Native topic keywords for the main vocabulary blocks; unknown topics use a language-only search,
// never an internal bloc ID or a translated name that silently falls back to a different language.
const TOPIC_IDS = ["salutacions", "animals", "aula", "colors", "numeros", "familia", "cos-huma", "dies-setmana"];
const TOPICS: Partial<Record<LangCode, string[]>> = {
  ca: ["salutacions", "animals", "abecedari escola", "colors", "números", "família", "parts del cos", "dies de la setmana"],
  va: ["salutacions", "animals", "abecedari escola", "colors", "números", "família", "parts del cos", "dies de la setmana"],
  es: ["saludos", "animales", "abecedario escuela", "colores", "números", "familia", "partes del cuerpo", "días de la semana"],
  gl: ["saúdos", "animais", "abecedario escola", "cores", "números", "familia", "partes do corpo", "días da semana"],
  en: ["greetings", "animals", "alphabet school", "colours", "numbers", "family", "body parts", "days of the week"],
  fr: ["salutations", "animaux", "alphabet école", "couleurs", "nombres", "famille", "parties du corps", "jours de la semaine"],
  it: ["saluti", "animali", "alfabeto scuola", "colori", "numeri", "famiglia", "parti del corpo", "giorni della settimana"],
  pt: ["saudações", "animais", "alfabeto escola", "cores", "números", "família", "partes do corpo", "dias da semana"],
  ptBR: ["saudações", "animais", "alfabeto escola", "cores", "números", "família", "partes do corpo", "dias da semana"],
  ro: ["salutări", "animale", "alfabet școală", "culori", "numere", "familie", "părțile corpului", "zilele săptămânii"],
  el: ["χαιρετισμοί", "ζώα", "αλφάβητο σχολείο", "χρώματα", "αριθμοί", "οικογένεια", "μέρη του σώματος", "ημέρες της εβδομάδας"],
  uk: ["привітання", "тварини", "алфавіт школа", "кольори", "числа", "сім'я", "частини тіла", "дні тижня"],
  ar: ["التحيات", "الحيوانات", "الحروف المدرسة", "الألوان", "الأرقام", "العائلة", "أجزاء الجسم", "أيام الأسبوع"],
  ur: ["سلام", "جانور", "حروف تہجی", "رنگ", "گنتی", "خاندان", "جسم کے حصے", "ہفتے کے دن"],
  ps: ["سلام", "حیوانات", "الفبا", "رنګونه", "شمېرې", "کورنۍ", "د بدن غړي", "د اونۍ ورځې"],
  hi: ["अभिवादन", "जानवर", "वर्णमाला", "रंग", "गिनती", "परिवार", "शरीर के अंग", "सप्ताह के दिन"],
  zh: ["问候", "动物", "字母 学校", "颜色", "数字", "家庭", "身体部位", "星期"],
};

/** Every direct entry below was located in a source page and checked with YouTube oEmbed. */
const additionalSongs: Partial<Record<LangCode, Record<string, Song[]>>> = {
  fr: { "cos-huma": [{ title: "Des os, il en faut", artist: "Alain Le Lait", youtubeId: "bChrAwLzoSo", description: "Les parties du corps en français." }] },
  va: {
    natura: [{ title: "La cançó de l'Estellés", artist: "Dani Miquel", youtubeId: "V0O9fDKrFtE", description: "Homenatge al poeta valencià: escolta i identifica paraules sobre la vida quotidiana i la natura." }],
    emocions: [{ title: "Volem la pau", artist: "Dani Miquel", youtubeId: "-z3xeurCx8A", description: "Cançó en valencià sobre la pau i la convivència." }],
  },
  gl: {
    salutacions: [{ title: "Ola, ola, la!", artist: "Sonárbore · Editorial Galaxia", youtubeId: "1O8iQUM_-p8", description: "Canción para saudar en galego." }],
    emocions: [{ title: "O Samaín", artist: "Uxía Lambona e a Banda Molona", youtubeId: "hy-F-bWc7F4", description: "Canción en galego sobre o Samaín e os seus personaxes." }],
    natura: [{ title: "Rianskeira", artist: "Uxía Lambona e a Banda Molona", youtubeId: "DfACD6aLla4", description: "Canción tradicional en galego: escoita as palabras sobre as ondas e a ribeira." }],
  },
  pt: { gimnas: [{ title: "O Panda Manda", artist: "Panda e Os Caricas", youtubeId: "wCm0CsgOy0I", description: "Movimentos e ações em português de Portugal." }] },
  ptBR: { animals: [{ title: "10 canções favoritas do Paulo Tatit", artist: "Palavra Cantada", youtubeId: "XFrAtDc5Wyw", description: "Seleção em português brasileiro, com Rato e Fábula dos 4 Bichos." }] },
  it: { animals: [{ title: "Cinque scimmiette – Balla con Greta", artist: "Coccole Sonore", youtubeId: "BwZmaehsGTs", description: "Raccolta di canzoni in italiano: animali e movimenti." }] },
  zh: { colors: [{ title: "颜色歌", artist: "Little Fox Chinese", youtubeId: "UulTlStNp5k", description: "中文颜色歌。" }] },
  el: { salutacions: [{ title: "Πρωινό ξύπνημα", artist: "Θεία Λένα", youtubeId: "gK86-qKQFTc", description: "Τραγούδι για το πρωινό ξύπνημα." }] },
  ro: { salutacions: [{ title: "Bună dimineața, s-a trezit dulceața", artist: "Lumea lui Obi", youtubeId: "9EboTizFGVY", description: "Cântec de bună dimineața în română." }] },
  uk: { colors: [{ title: "Кольори веселки", artist: "З любов’ю до дітей", youtubeId: "X6PvHZz8_pY", description: "Пісня про кольори українською мовою." }] },
  wo: { casa: [{ title: "Ayo Néné", artist: "Berceuse en wolof", youtubeId: "h7TsOr_ErC0", description: "Berceuse chantée en wolof; écoute de la langue." }] },
  ar: { numeros: [{ title: "أنشودة الأرقام والأعداد العربية", artist: "Osratouna TV", youtubeId: "jZEfFe9qrxE", description: "أغنية لتعلّم الأرقام من واحد إلى عشرة." }] },
  hi: { familia: [{ title: "नानी तेरी मोरनी", artist: "Jingle Toons", youtubeId: "P7ot7U9CAQk", description: "नानी और मोर के बारे में हिन्दी बाल गीत।" }] },
};

export function getSongSearchQuery(blocId: string, lang: LangCode): string {
  const topic = TOPICS[lang]?.[TOPIC_IDS.indexOf(blocId)];
  return [topic, SONG_SEARCH_TERMS[lang]].filter(Boolean).join(" ");
}

export function getSongUrl(song: Song): string {
  return song.youtubeId
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(song.youtubeId)}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(song.searchQuery ?? song.title)}`;
}

export function getSongAlternativeUrl(song: Song, lang: LangCode): string {
  const query = song.searchQuery ?? `${song.title} ${song.artist} ${SONG_SEARCH_TERMS[lang]}`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

/** Actual tracks stay separate from discovery searches; there is no cross-language fallback. */
export function getSongsForBloc(blocId: string, lang: LangCode = "ca", _blocName?: string): Song[] {
  const curated = additionalSongs[lang]?.[blocId] ?? (lang === "ca" ? blocSongs[blocId] : songsByLang[lang]?.[blocId]) ?? [];
  if (curated.length) return curated;
  const query = getSongSearchQuery(blocId, lang);
  return [{ title: LANGUAGES[lang].nativeName, artist: "YouTube", searchQuery: query, description: query }];
}
