import type { LangCode } from "@/hooks/useLanguage";

export type VerbFamily = "1a" | "2a" | "3a" | "irregular";
export type VerbTense = "present" | "passat" | "futur";
/** Catalan infinitive used as a stable key across languages. */
export type VerbKey = "CANTAR" | "PARLAR" | "TÉMER" | "BEURE" | "DORMIR" | "SERVIR" | "SER" | "ANAR" | "FER" | "TENIR";

export type CuratedVerb = { infinitive: string; family: VerbFamily } & Record<VerbTense, string[]>;
export type CuratedVerbMap = {
  /** Native-language guidance about the paradigm shown, not a universal tense equivalence. */
  note?: string;
  families: Partial<Record<VerbFamily, { label?: string; ending: string; example: string }>>;
  verbs: Record<VerbKey, CuratedVerb>;
};

const withPron = (p: string[], forms: string[]) => forms.map((f, i) => `${p[i]} ${f}`);
const stem = (s: string, endings: string[]) => endings.map((e) => s + e);
type Raw = [VerbKey, string, VerbFamily, string[], string[], string[]];
const build = (pron: string[] | null, rows: Raw[]): Record<VerbKey, CuratedVerb> =>
  Object.fromEntries(rows.map(([k, infinitive, family, pr, pa, fu]) => [k, {
    infinitive, family,
    present: pron ? withPron(pron, pr) : pr,
    passat: pron ? withPron(pron, pa) : pa,
    futur: pron ? withPron(pron, fu) : fu,
  }])) as Record<VerbKey, CuratedVerb>;

// Spanish
const ES_P = ["yo", "tú", "él/ella", "nosotros", "vosotros", "ellos/ellas"];
const ES_F = ["é", "ás", "á", "emos", "éis", "án"];
const es: CuratedVerbMap = {
  families: { "1a": { ending: "-AR", example: "cantar" }, "2a": { ending: "-ER", example: "temer" }, "3a": { ending: "-IR", example: "dormir" }, irregular: { ending: "especials", example: "ser, ir, hacer" } },
  verbs: build(ES_P, [
    ["CANTAR", "cantar", "1a", ["canto", "cantas", "canta", "cantamos", "cantáis", "cantan"], ["canté", "cantaste", "cantó", "cantamos", "cantasteis", "cantaron"], stem("cantar", ES_F)],
    ["PARLAR", "hablar", "1a", ["hablo", "hablas", "habla", "hablamos", "habláis", "hablan"], ["hablé", "hablaste", "habló", "hablamos", "hablasteis", "hablaron"], stem("hablar", ES_F)],
    ["TÉMER", "temer", "2a", ["temo", "temes", "teme", "tememos", "teméis", "temen"], ["temí", "temiste", "temió", "temimos", "temisteis", "temieron"], stem("temer", ES_F)],
    ["BEURE", "beber", "2a", ["bebo", "bebes", "bebe", "bebemos", "bebéis", "beben"], ["bebí", "bebiste", "bebió", "bebimos", "bebisteis", "bebieron"], stem("beber", ES_F)],
    ["DORMIR", "dormir", "3a", ["duermo", "duermes", "duerme", "dormimos", "dormís", "duermen"], ["dormí", "dormiste", "durmió", "dormimos", "dormisteis", "durmieron"], stem("dormir", ES_F)],
    ["SERVIR", "servir", "3a", ["sirvo", "sirves", "sirve", "servimos", "servís", "sirven"], ["serví", "serviste", "sirvió", "servimos", "servisteis", "sirvieron"], stem("servir", ES_F)],
    ["SER", "ser", "irregular", ["soy", "eres", "es", "somos", "sois", "son"], ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], stem("ser", ES_F)],
    ["ANAR", "ir", "irregular", ["voy", "vas", "va", "vamos", "vais", "van"], ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], stem("ir", ES_F)],
    ["FER", "hacer", "irregular", ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"], ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"], stem("har", ES_F)],
    ["TENIR", "tener", "irregular", ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"], ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"], stem("tendr", ES_F)],
  ]),
};

// Galician
const GL_P = ["eu", "ti", "el/ela", "nós", "vós", "eles/elas"];
const GL_F = ["ei", "ás", "á", "emos", "edes", "án"];
const gl: CuratedVerbMap = {
  families: { "1a": { ending: "-AR", example: "cantar" }, "2a": { ending: "-ER", example: "temer" }, "3a": { ending: "-IR", example: "durmir" }, irregular: { ending: "especiais", example: "ser, ir, facer" } },
  verbs: build(GL_P, [
    ["CANTAR", "cantar", "1a", ["canto", "cantas", "canta", "cantamos", "cantades", "cantan"], ["cantei", "cantaches", "cantou", "cantamos", "cantastes", "cantaron"], stem("cantar", GL_F)],
    ["PARLAR", "falar", "1a", ["falo", "falas", "fala", "falamos", "falades", "falan"], ["falei", "falaches", "falou", "falamos", "falastes", "falaron"], stem("falar", GL_F)],
    ["TÉMER", "temer", "2a", ["temo", "temes", "teme", "tememos", "temedes", "temen"], ["temín", "temiches", "temeu", "tememos", "temestes", "temeron"], stem("temer", GL_F)],
    ["BEURE", "beber", "2a", ["bebo", "bebes", "bebe", "bebemos", "bebedes", "beben"], ["bebín", "bebiches", "bebeu", "bebemos", "bebestes", "beberon"], stem("beber", GL_F)],
    ["DORMIR", "durmir", "3a", ["durmo", "dormes", "dorme", "durmimos", "durmides", "dormen"], ["durmín", "durmiches", "durmiu", "durmimos", "durmistes", "durmiron"], stem("durmir", GL_F)],
    ["SERVIR", "servir", "3a", ["sirvo", "serves", "serve", "servimos", "servides", "serven"], ["servín", "serviches", "serviu", "servimos", "servistes", "serviron"], stem("servir", GL_F)],
    ["SER", "ser", "irregular", ["son", "es", "é", "somos", "sodes", "son"], ["fun", "fuches", "foi", "fomos", "fostes", "foron"], stem("ser", GL_F)],
    ["ANAR", "ir", "irregular", ["vou", "vas", "vai", "imos", "ides", "van"], ["fun", "fuches", "foi", "fomos", "fostes", "foron"], stem("ir", GL_F)],
    ["FER", "facer", "irregular", ["fago", "fas", "fai", "facemos", "facedes", "fan"], ["fixen", "fixeches", "fixo", "fixemos", "fixestes", "fixeron"], stem("far", GL_F)],
    ["TENIR", "ter", "irregular", ["teño", "tes", "ten", "temos", "tedes", "teñen"], ["tiven", "tiveches", "tivo", "tivemos", "tivestes", "tiveron"], stem("ter", GL_F)],
  ]),
};

// Portuguese
const PT_P = ["eu", "tu", "ele/ela", "nós", "vós", "eles/elas"];
const PT_F = ["ei", "ás", "á", "emos", "eis", "ão"];
const pt: CuratedVerbMap = {
  families: { "1a": { ending: "-AR", example: "cantar" }, "2a": { ending: "-ER", example: "temer" }, "3a": { ending: "-IR", example: "dormir" }, irregular: { ending: "especiais", example: "ser, ir, fazer" } },
  verbs: build(PT_P, [
    ["CANTAR", "cantar", "1a", ["canto", "cantas", "canta", "cantamos", "cantais", "cantam"], ["cantei", "cantaste", "cantou", "cantámos", "cantastes", "cantaram"], stem("cantar", PT_F)],
    ["PARLAR", "falar", "1a", ["falo", "falas", "fala", "falamos", "falais", "falam"], ["falei", "falaste", "falou", "falámos", "falastes", "falaram"], stem("falar", PT_F)],
    ["TÉMER", "temer", "2a", ["temo", "temes", "teme", "tememos", "temeis", "temem"], ["temi", "temeste", "temeu", "tememos", "temestes", "temeram"], stem("temer", PT_F)],
    ["BEURE", "beber", "2a", ["bebo", "bebes", "bebe", "bebemos", "bebeis", "bebem"], ["bebi", "bebeste", "bebeu", "bebemos", "bebestes", "beberam"], stem("beber", PT_F)],
    ["DORMIR", "dormir", "3a", ["durmo", "dormes", "dorme", "dormimos", "dormis", "dormem"], ["dormi", "dormiste", "dormiu", "dormimos", "dormistes", "dormiram"], stem("dormir", PT_F)],
    ["SERVIR", "servir", "3a", ["sirvo", "serves", "serve", "servimos", "servis", "servem"], ["servi", "serviste", "serviu", "servimos", "servistes", "serviram"], stem("servir", PT_F)],
    ["SER", "ser", "irregular", ["sou", "és", "é", "somos", "sois", "são"], ["fui", "foste", "foi", "fomos", "fostes", "foram"], stem("ser", PT_F)],
    ["ANAR", "ir", "irregular", ["vou", "vais", "vai", "vamos", "ides", "vão"], ["fui", "foste", "foi", "fomos", "fostes", "foram"], stem("ir", PT_F)],
    ["FER", "fazer", "irregular", ["faço", "fazes", "faz", "fazemos", "fazeis", "fazem"], ["fiz", "fizeste", "fez", "fizemos", "fizestes", "fizeram"], stem("far", PT_F)],
    ["TENIR", "ter", "irregular", ["tenho", "tens", "tem", "temos", "tendes", "têm"], ["tive", "tiveste", "teve", "tivemos", "tivestes", "tiveram"], stem("ter", PT_F)],
  ]),
};

// Italian (passato prossimo)
const IT_P = ["io", "tu", "lui/lei", "noi", "voi", "loro"];
const IT_F = ["ò", "ai", "à", "emo", "ete", "anno"];
const AVERE = ["ho", "hai", "ha", "abbiamo", "avete", "hanno"];
const ESSERE = ["sono", "sei", "è", "siamo", "siete", "sono"];
const pp = (aux: string[], sg: string, pl = sg) => aux.map((a, i) => `${a} ${i < 3 ? sg : pl}`);
const it: CuratedVerbMap = {
  families: { "1a": { ending: "-ARE", example: "cantare" }, "2a": { ending: "-ERE", example: "temere" }, "3a": { ending: "-IRE", example: "dormire" }, irregular: { ending: "speciali", example: "essere, andare, fare" } },
  verbs: build(IT_P, [
    ["CANTAR", "cantare", "1a", ["canto", "canti", "canta", "cantiamo", "cantate", "cantano"], pp(AVERE, "cantato"), stem("canter", IT_F)],
    ["PARLAR", "parlare", "1a", ["parlo", "parli", "parla", "parliamo", "parlate", "parlano"], pp(AVERE, "parlato"), stem("parler", IT_F)],
    ["TÉMER", "temere", "2a", ["temo", "temi", "teme", "temiamo", "temete", "temono"], pp(AVERE, "temuto"), stem("temer", IT_F)],
    ["BEURE", "bere", "2a", ["bevo", "bevi", "beve", "beviamo", "bevete", "bevono"], pp(AVERE, "bevuto"), stem("berr", IT_F)],
    ["DORMIR", "dormire", "3a", ["dormo", "dormi", "dorme", "dormiamo", "dormite", "dormono"], pp(AVERE, "dormito"), stem("dormir", IT_F)],
    ["SERVIR", "servire", "3a", ["servo", "servi", "serve", "serviamo", "servite", "servono"], pp(AVERE, "servito"), stem("servir", IT_F)],
    ["SER", "essere", "irregular", ESSERE, pp(ESSERE, "stato/a", "stati/e"), stem("sar", IT_F)],
    ["ANAR", "andare", "irregular", ["vado", "vai", "va", "andiamo", "andate", "vanno"], pp(ESSERE, "andato/a", "andati/e"), stem("andr", IT_F)],
    ["FER", "fare", "irregular", ["faccio", "fai", "fa", "facciamo", "fate", "fanno"], pp(AVERE, "fatto"), stem("far", IT_F)],
    ["TENIR", "avere", "irregular", AVERE, pp(AVERE, "avuto"), stem("avr", IT_F)],
  ]),
};

// French (passé composé), full lines because of elision
const FR_P = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];
const FR_F = ["ai", "as", "a", "ons", "ez", "ont"];
const FR_AV = ["j'ai", "tu as", "il/elle a", "nous avons", "vous avez", "ils/elles ont"];
const frPast = (part: string) => FR_AV.map((a) => `${a} ${part}`);
const fr1 = (forms: string[]) => forms.map((f, i) => (i === 0 && /^[aeiouéèêh]/i.test(f) ? `j'${f}` : `${FR_P[i]} ${f}`));
const frFut = (s: string) => fr1(stem(s, FR_F));
const fr: CuratedVerbMap = {
  families: { "1a": { ending: "-ER", example: "chanter" }, "2a": { ending: "-RE", example: "craindre" }, "3a": { ending: "-IR", example: "dormir" }, irregular: { ending: "spéciaux", example: "être, aller, faire" } },
  verbs: build(null, [
    ["CANTAR", "chanter", "1a", fr1(["chante", "chantes", "chante", "chantons", "chantez", "chantent"]), frPast("chanté"), frFut("chanter")],
    ["PARLAR", "parler", "1a", fr1(["parle", "parles", "parle", "parlons", "parlez", "parlent"]), frPast("parlé"), frFut("parler")],
    ["TÉMER", "craindre", "2a", fr1(["crains", "crains", "craint", "craignons", "craignez", "craignent"]), frPast("craint"), frFut("craindr")],
    ["BEURE", "boire", "2a", fr1(["bois", "bois", "boit", "buvons", "buvez", "boivent"]), frPast("bu"), frFut("boir")],
    ["DORMIR", "dormir", "3a", fr1(["dors", "dors", "dort", "dormons", "dormez", "dorment"]), frPast("dormi"), frFut("dormir")],
    ["SERVIR", "servir", "3a", fr1(["sers", "sers", "sert", "servons", "servez", "servent"]), frPast("servi"), frFut("servir")],
    ["SER", "être", "irregular", fr1(["suis", "es", "est", "sommes", "êtes", "sont"]), frPast("été"), frFut("ser")],
    ["ANAR", "aller", "irregular", fr1(["vais", "vas", "va", "allons", "allez", "vont"]), ["je suis allé(e)", "tu es allé(e)", "il/elle est allé(e)", "nous sommes allé(e)s", "vous êtes allé(e)s", "ils/elles sont allé(e)s"], frFut("ir")],
    ["FER", "faire", "irregular", fr1(["fais", "fais", "fait", "faisons", "faites", "font"]), frPast("fait"), frFut("fer")],
    ["TENIR", "avoir", "irregular", fr1(["ai", "as", "a", "avons", "avez", "ont"]), frPast("eu"), frFut("aur")],
  ]),
};

// English
const EN_P = ["I", "you", "he/she", "we", "you", "they"];
const enPres = (base: string, third: string) => [base, base, third, base, base, base];
const all6 = (f: string) => Array(6).fill(f);
const en: CuratedVerbMap = {
  families: { "1a": { label: "Regulars", ending: "-ED", example: "fear → feared" }, irregular: { ending: "especials", example: "be, go, do" } },
  verbs: build(EN_P, [
    ["CANTAR", "to sing", "irregular", enPres("sing", "sings"), all6("sang"), all6("will sing")],
    ["PARLAR", "to speak", "irregular", enPres("speak", "speaks"), all6("spoke"), all6("will speak")],
    ["TÉMER", "to fear", "1a", enPres("fear", "fears"), all6("feared"), all6("will fear")],
    ["BEURE", "to drink", "irregular", enPres("drink", "drinks"), all6("drank"), all6("will drink")],
    ["DORMIR", "to sleep", "irregular", enPres("sleep", "sleeps"), all6("slept"), all6("will sleep")],
    ["SERVIR", "to serve", "1a", enPres("serve", "serves"), all6("served"), all6("will serve")],
    ["SER", "to be", "irregular", ["am", "are", "is", "are", "are", "are"], ["was", "were", "was", "were", "were", "were"], all6("will be")],
    ["ANAR", "to go", "irregular", enPres("go", "goes"), all6("went"), all6("will go")],
    ["FER", "to do", "irregular", enPres("do", "does"), all6("did"), all6("will do")],
    ["TENIR", "to have", "irregular", enPres("have", "has"), all6("had"), all6("will have")],
  ]),
};

// Valencian (formes pròpies)
const VA_P = ["jo", "tu", "ell/ella", "nosaltres", "vosaltres", "ells/elles"];
const VA_F = ["é", "às", "à", "em", "eu", "an"];
const vaPast = (inf: string) => ["vaig", "vas", "va", "vam", "vau", "van"].map((a) => `${a} ${inf}`);
const va: CuratedVerbMap = {
  families: { "1a": { ending: "-AR", example: "cantar" }, "2a": { ending: "-ER / -RE", example: "témer" }, "3a": { ending: "-IR", example: "dormir" }, irregular: { ending: "especials", example: "ser, anar, fer" } },
  verbs: build(VA_P, [
    ["CANTAR", "cantar", "1a", ["cante", "cantes", "canta", "cantem", "canteu", "canten"], vaPast("cantar"), stem("cantar", VA_F)],
    ["PARLAR", "parlar", "1a", ["parle", "parles", "parla", "parlem", "parleu", "parlen"], vaPast("parlar"), stem("parlar", VA_F)],
    ["TÉMER", "témer", "2a", ["tem", "tems", "tem", "temem", "temeu", "temen"], vaPast("témer"), stem("temer", VA_F)],
    ["BEURE", "beure", "2a", ["bec", "beus", "beu", "bevem", "beveu", "beuen"], vaPast("beure"), stem("beur", VA_F)],
    ["DORMIR", "dormir", "3a", ["dorm", "dorms", "dorm", "dormim", "dormiu", "dormen"], vaPast("dormir"), stem("dormir", VA_F)],
    ["SERVIR", "servir", "3a", ["servisc", "servixes", "servix", "servim", "serviu", "servixen"], vaPast("servir"), stem("servir", VA_F)],
    ["SER", "ser", "irregular", ["soc", "eres", "és", "som", "sou", "són"], vaPast("ser"), stem("ser", VA_F)],
    ["ANAR", "anar", "irregular", ["vaig", "vas", "va", "anem", "aneu", "van"], vaPast("anar"), stem("anir", VA_F)],
    ["FER", "fer", "irregular", ["faig", "fas", "fa", "fem", "feu", "fan"], vaPast("fer"), stem("far", VA_F)],
    ["TENIR", "tindre", "irregular", ["tinc", "tens", "té", "tenim", "teniu", "tenen"], vaPast("tindre"), stem("tindr", VA_F)],
  ]),
};

// Brazilian Portuguese (você/vocês)
const BR_P = ["eu", "você", "ele/ela", "nós", "vocês", "eles/elas"];
const br6 = (a: string, b: string, c: string, d: string) => [a, b, b, c, d, d];
const brFut = (s: string) => br6(`${s}ei`, `${s}á`, `${s}emos`, `${s}ão`);
const ptBR: CuratedVerbMap = {
  families: pt.families,
  verbs: build(BR_P, [
    ["CANTAR", "cantar", "1a", br6("canto", "canta", "cantamos", "cantam"), br6("cantei", "cantou", "cantamos", "cantaram"), brFut("cantar")],
    ["PARLAR", "falar", "1a", br6("falo", "fala", "falamos", "falam"), br6("falei", "falou", "falamos", "falaram"), brFut("falar")],
    ["TÉMER", "temer", "2a", br6("temo", "teme", "tememos", "temem"), br6("temi", "temeu", "tememos", "temeram"), brFut("temer")],
    ["BEURE", "beber", "2a", br6("bebo", "bebe", "bebemos", "bebem"), br6("bebi", "bebeu", "bebemos", "beberam"), brFut("beber")],
    ["DORMIR", "dormir", "3a", br6("durmo", "dorme", "dormimos", "dormem"), br6("dormi", "dormiu", "dormimos", "dormiram"), brFut("dormir")],
    ["SERVIR", "servir", "3a", br6("sirvo", "serve", "servimos", "servem"), br6("servi", "serviu", "servimos", "serviram"), brFut("servir")],
    ["SER", "ser", "irregular", br6("sou", "é", "somos", "são"), br6("fui", "foi", "fomos", "foram"), brFut("ser")],
    ["ANAR", "ir", "irregular", br6("vou", "vai", "vamos", "vão"), br6("fui", "foi", "fomos", "foram"), brFut("ir")],
    ["FER", "fazer", "irregular", br6("faço", "faz", "fazemos", "fazem"), br6("fiz", "fez", "fizemos", "fizeram"), brFut("far")],
    ["TENIR", "ter", "irregular", br6("tenho", "tem", "temos", "têm"), br6("tive", "teve", "tivemos", "tiveram"), brFut("ter")],
  ]),
};

// Romanian (perfect compus + viitor literar)
const RO_P = ["eu", "tu", "el/ea", "noi", "voi", "ei/ele"];
const roPast = (part: string) => ["am", "ai", "a", "am", "ați", "au"].map((a) => `${a} ${part}`);
const roFut = (inf: string) => ["voi", "vei", "va", "vom", "veți", "vor"].map((a) => `${a} ${inf}`);
const ro: CuratedVerbMap = {
  families: { "1a": { ending: "-A", example: "a cânta" }, "2a": { ending: "-E / -EA", example: "a face" }, "3a": { ending: "-I", example: "a dormi" }, irregular: { ending: "neregulate", example: "a fi, a avea, a bea" } },
  verbs: build(RO_P, [
    ["CANTAR", "a cânta", "1a", ["cânt", "cânți", "cântă", "cântăm", "cântați", "cântă"], roPast("cântat"), roFut("cânta")],
    ["PARLAR", "a vorbi", "3a", ["vorbesc", "vorbești", "vorbește", "vorbim", "vorbiți", "vorbesc"], roPast("vorbit"), roFut("vorbi")],
    ["TÉMER", "a se teme", "2a", ["mă tem", "te temi", "se teme", "ne temem", "vă temeți", "se tem"], ["m-am temut", "te-ai temut", "s-a temut", "ne-am temut", "v-ați temut", "s-au temut"], ["mă voi teme", "te vei teme", "se va teme", "ne vom teme", "vă veți teme", "se vor teme"]],
    ["BEURE", "a bea", "irregular", ["beau", "bei", "bea", "bem", "beți", "beau"], roPast("băut"), roFut("bea")],
    ["DORMIR", "a dormi", "3a", ["dorm", "dormi", "doarme", "dormim", "dormiți", "dorm"], roPast("dormit"), roFut("dormi")],
    ["SERVIR", "a servi", "3a", ["servesc", "servești", "servește", "servim", "serviți", "servesc"], roPast("servit"), roFut("servi")],
    ["SER", "a fi", "irregular", ["sunt", "ești", "este", "suntem", "sunteți", "sunt"], roPast("fost"), roFut("fi")],
    ["ANAR", "a merge", "2a", ["merg", "mergi", "merge", "mergem", "mergeți", "merg"], roPast("mers"), roFut("merge")],
    ["FER", "a face", "2a", ["fac", "faci", "face", "facem", "faceți", "fac"], roPast("făcut"), roFut("face")],
    ["TENIR", "a avea", "irregular", ["am", "ai", "are", "avem", "aveți", "au"], roPast("avut"), roFut("avea")],
  ]),
};

// Ukrainian (минулий час: чоловічий/жіночий рід)
const UK_P = ["я", "ти", "він/вона", "ми", "ви", "вони"];
const ukPast = (m: string, f: string, pl: string) => [`${m}/${f}`, `${m}/${f}`, `${m}/${f}`, pl, pl, pl];
const ukFut = (inf: string) => ["буду", "будеш", "буде", "будемо", "будете", "будуть"].map((a) => `${a} ${inf}`);
const uk: CuratedVerbMap = {
  families: { "1a": { label: "I дієвідміна", ending: "-еш, -є", example: "співати" }, "2a": { label: "II дієвідміна", ending: "-иш, -ить", example: "говорити" }, irregular: { ending: "особливі", example: "бути, іти" } },
  verbs: build(UK_P, [
    ["CANTAR", "співати", "1a", ["співаю", "співаєш", "співає", "співаємо", "співаєте", "співають"], ukPast("співав", "співала", "співали"), ukFut("співати")],
    ["PARLAR", "говорити", "2a", ["говорю", "говориш", "говорить", "говоримо", "говорите", "говорять"], ukPast("говорив", "говорила", "говорили"), ukFut("говорити")],
    ["TÉMER", "боятися", "2a", ["боюся", "боїшся", "боїться", "боїмося", "боїтеся", "бояться"], ukPast("боявся", "боялася", "боялися"), ukFut("боятися")],
    ["BEURE", "пити", "1a", ["п'ю", "п'єш", "п'є", "п'ємо", "п'єте", "п'ють"], ukPast("пив", "пила", "пили"), ukFut("пити")],
    ["DORMIR", "спати", "2a", ["сплю", "спиш", "спить", "спимо", "спите", "сплять"], ukPast("спав", "спала", "спали"), ukFut("спати")],
    ["SERVIR", "служити", "2a", ["служу", "служиш", "служить", "служимо", "служите", "служать"], ukPast("служив", "служила", "служили"), ukFut("служити")],
    ["SER", "бути", "irregular", ["є", "є", "є", "є", "є", "є"], ukPast("був", "була", "були"), ["буду", "будеш", "буде", "будемо", "будете", "будуть"]],
    ["ANAR", "іти", "irregular", ["іду", "ідеш", "іде", "ідемо", "ідете", "ідуть"], ukPast("ішов", "ішла", "ішли"), ["піду", "підеш", "піде", "підемо", "підете", "підуть"]],
    ["FER", "робити", "2a", ["роблю", "робиш", "робить", "робимо", "робите", "роблять"], ukPast("робив", "робила", "робили"), ukFut("робити")],
    ["TENIR", "мати", "1a", ["маю", "маєш", "має", "маємо", "маєте", "мають"], ukPast("мав", "мала", "мали"), ukFut("мати")],
  ]),
};

// Greek (αόριστος + απλός μέλλοντας)
const EL_P = ["εγώ", "εσύ", "αυτός/αυτή", "εμείς", "εσείς", "αυτοί/αυτές"];
const elFut = (f: string[]) => f.map((x) => `θα ${x}`);
const el: CuratedVerbMap = {
  families: { "1a": { label: "Συζυγία Α", ending: "-ω", example: "κάνω" }, "2a": { label: "Συζυγία Β", ending: "-άω / -ώ", example: "μιλάω" }, "3a": { label: "Παθητικά", ending: "-μαι", example: "φοβάμαι" }, irregular: { ending: "ανώμαλα", example: "είμαι, πηγαίνω" } },
  verbs: build(EL_P, [
    ["CANTAR", "τραγουδώ", "2a", ["τραγουδώ", "τραγουδάς", "τραγουδά", "τραγουδάμε", "τραγουδάτε", "τραγουδούν"], ["τραγούδησα", "τραγούδησες", "τραγούδησε", "τραγουδήσαμε", "τραγουδήσατε", "τραγούδησαν"], elFut(["τραγουδήσω", "τραγουδήσεις", "τραγουδήσει", "τραγουδήσουμε", "τραγουδήσετε", "τραγουδήσουν"])],
    ["PARLAR", "μιλάω", "2a", ["μιλάω", "μιλάς", "μιλάει", "μιλάμε", "μιλάτε", "μιλάνε"], ["μίλησα", "μίλησες", "μίλησε", "μιλήσαμε", "μιλήσατε", "μίλησαν"], elFut(["μιλήσω", "μιλήσεις", "μιλήσει", "μιλήσουμε", "μιλήσετε", "μιλήσουν"])],
    ["TÉMER", "φοβάμαι", "3a", ["φοβάμαι", "φοβάσαι", "φοβάται", "φοβόμαστε", "φοβάστε", "φοβούνται"], ["φοβήθηκα", "φοβήθηκες", "φοβήθηκε", "φοβηθήκαμε", "φοβηθήκατε", "φοβήθηκαν"], elFut(["φοβηθώ", "φοβηθείς", "φοβηθεί", "φοβηθούμε", "φοβηθείτε", "φοβηθούν"])],
    ["BEURE", "πίνω", "1a", ["πίνω", "πίνεις", "πίνει", "πίνουμε", "πίνετε", "πίνουν"], ["ήπια", "ήπιες", "ήπιε", "ήπιαμε", "ήπιατε", "ήπιαν"], elFut(["πιω", "πιεις", "πιει", "πιούμε", "πιείτε", "πιουν"])],
    ["DORMIR", "κοιμάμαι", "3a", ["κοιμάμαι", "κοιμάσαι", "κοιμάται", "κοιμόμαστε", "κοιμάστε", "κοιμούνται"], ["κοιμήθηκα", "κοιμήθηκες", "κοιμήθηκε", "κοιμηθήκαμε", "κοιμηθήκατε", "κοιμήθηκαν"], elFut(["κοιμηθώ", "κοιμηθείς", "κοιμηθεί", "κοιμηθούμε", "κοιμηθείτε", "κοιμηθούν"])],
    ["SERVIR", "σερβίρω", "1a", ["σερβίρω", "σερβίρεις", "σερβίρει", "σερβίρουμε", "σερβίρετε", "σερβίρουν"], ["σέρβιρα", "σέρβιρες", "σέρβιρε", "σερβίραμε", "σερβίρατε", "σέρβιραν"], elFut(["σερβίρω", "σερβίρεις", "σερβίρει", "σερβίρουμε", "σερβίρετε", "σερβίρουν"])],
    ["SER", "είμαι", "irregular", ["είμαι", "είσαι", "είναι", "είμαστε", "είστε", "είναι"], ["ήμουν", "ήσουν", "ήταν", "ήμασταν", "ήσασταν", "ήταν"], elFut(["είμαι", "είσαι", "είναι", "είμαστε", "είστε", "είναι"])],
    ["ANAR", "πηγαίνω", "irregular", ["πηγαίνω", "πηγαίνεις", "πηγαίνει", "πηγαίνουμε", "πηγαίνετε", "πηγαίνουν"], ["πήγα", "πήγες", "πήγε", "πήγαμε", "πήγατε", "πήγαν"], elFut(["πάω", "πας", "πάει", "πάμε", "πάτε", "πάνε"])],
    ["FER", "κάνω", "1a", ["κάνω", "κάνεις", "κάνει", "κάνουμε", "κάνετε", "κάνουν"], ["έκανα", "έκανες", "έκανε", "κάναμε", "κάνατε", "έκαναν"], elFut(["κάνω", "κάνεις", "κάνει", "κάνουμε", "κάνετε", "κάνουν"])],
    ["TENIR", "έχω", "1a", ["έχω", "έχεις", "έχει", "έχουμε", "έχετε", "έχουν"], ["είχα", "είχες", "είχε", "είχαμε", "είχατε", "είχαν"], elFut(["έχω", "έχεις", "έχει", "έχουμε", "έχετε", "έχουν"])],
  ]),
};

// Arabic (فصحى: مضارع، ماضٍ، مستقبل بالسين)
const AR_P = ["أنا", "أنتَ", "هو", "نحن", "أنتم", "هم"];
const arSing = ["أغنّي", "تغنّي", "يغنّي", "نغنّي", "تغنّون", "يغنّون"];
const arFut = (p: string[]) => p.map((x) => `س${x}`);
const arPres = (s: string): string[] => [`أ${s}`, `ت${s}`, `ي${s}`, `ن${s}`, `ت${s}ون`, `ي${s}ون`];
const arPast = (s: string, he: string, they: string) => [`${s}تُ`, `${s}تَ`, he, `${s}نا`, `${s}تم`, they];
const ar: CuratedVerbMap = {
  note: "هذه أمثلة بالفصحى. صيغ المخاطب والغائب هنا للمذكّر. يُحذف فعل الكون عادةً في الجملة الاسمية في الحاضر؛ يكون يدلّ على الكون أو الحالة بحسب السياق.",
  families: { "1a": { label: "سالم", ending: "فَعَلَ", example: "شرب" }, "2a": { label: "مزيد", ending: "تَفَعَّلَ / فَعَّلَ", example: "تكلّم" }, "3a": { label: "أجوف", ending: "فال", example: "نام" }, irregular: { ending: "خاصة", example: "عند" } },
  verbs: build(AR_P, [
    ["CANTAR", "غنّى", "2a", arSing, ["غنّيتُ", "غنّيتَ", "غنّى", "غنّينا", "غنّيتم", "غنّوا"], arFut(arSing)],
    ["PARLAR", "تكلّم", "2a", arPres("تكلّم"), arPast("تكلّم", "تكلّمَ", "تكلّموا"), arFut(arPres("تكلّم"))],
    ["TÉMER", "خاف", "3a", arPres("خاف"), arPast("خف", "خاف", "خافوا"), arFut(arPres("خاف"))],
    ["BEURE", "شرب", "1a", arPres("شرب"), arPast("شرب", "شربَ", "شربوا"), arFut(arPres("شرب"))],
    ["DORMIR", "نام", "3a", arPres("نام"), arPast("نم", "نام", "ناموا"), arFut(arPres("نام"))],
    ["SERVIR", "خدم", "1a", arPres("خدم"), arPast("خدم", "خدمَ", "خدموا"), arFut(arPres("خدم"))],
    ["SER", "كان", "3a", arPres("كون"), ["كنتُ", "كنتَ", "كان", "كنّا", "كنتم", "كانوا"], arFut(arPres("كون"))],
    ["ANAR", "ذهب", "1a", arPres("ذهب"), arPast("ذهب", "ذهبَ", "ذهبوا"), arFut(arPres("ذهب"))],
    ["FER", "عمل", "1a", arPres("عمل"), arPast("عمل", "عملَ", "عملوا"), arFut(arPres("عمل"))],
    ["TENIR", "عند", "irregular", ["عندي", "عندكَ", "عنده/عندها", "عندنا", "عندكم", "عندهم"], ["كان عندي", "كان عندكَ", "كان عنده", "كان عندنا", "كان عندكم", "كان عندهم"], ["سيكون عندي", "سيكون عندكَ", "سيكون عنده", "سيكون عندنا", "سيكون عندكم", "سيكون عندهم"]],
  ]),
};

// Urdu & Hindi: forms include the pronoun because the past uses ergative pronouns (میں نے / मैंने).
type HU = { p: string[]; erg: string[]; pres: (s: string) => string[]; intrPast: (m: string, pl: string) => string[] };
const UR: HU = {
  p: ["میں", "تم", "وہ", "ہم", "آپ", "وہ لوگ"],
  erg: ["میں نے", "تم نے", "اس نے", "ہم نے", "آپ نے", "انہوں نے"],
  pres: (s) => [`میں ${s}تا ہوں`, `تم ${s}تے ہو`, `وہ ${s}تا ہے`, `ہم ${s}تے ہیں`, `آپ ${s}تے ہیں`, `وہ لوگ ${s}تے ہیں`],
  intrPast: (m, pl) => [`میں ${m}`, `تم ${pl}`, `وہ ${m}`, `ہم ${pl}`, `آپ ${pl}`, `وہ لوگ ${pl}`],
};
const HI: HU = {
  p: ["मैं", "तुम", "वह", "हम", "आप", "वे"],
  erg: ["मैंने", "तुमने", "उसने", "हमने", "आपने", "उन्होंने"],
  pres: (s) => [`मैं ${s}ता हूँ`, `तुम ${s}ते हो`, `वह ${s}ता है`, `हम ${s}ते हैं`, `आप ${s}ते हैं`, `वे ${s}ते हैं`],
  intrPast: (m, pl) => [`मैं ${m}`, `तुम ${pl}`, `वह ${m}`, `हम ${pl}`, `आप ${pl}`, `वे ${pl}`],
};
const ergPast = (l: HU, x: string) => l.erg.map((e) => `${e} ${x}`);
/** future endings for: I, you(tum), he, we/you(aap)/they */
const fut = (l: HU, a: string, b: string, c: string, d: string) => [a, b, c, d, d, d].map((f, i) => `${l.p[i]} ${f}`);
const ur: CuratedVerbMap = {
  note: "یہ مثالیں مذکر صیغوں میں ہیں۔ ماضی میں متعدی فعل مفعول کے مطابق بدل سکتا ہے؛ یہاں گایا، پیا اور کیا کے لیے مذکر واحد مفعول، اور خدمت کی کے لیے مؤنث مفعول فرض کیا گیا ہے۔",
  families: { "1a": { label: "لازم", ending: "میں سویا", example: "سونا" }, "2a": { label: "متعدی", ending: "میں نے پیا", example: "پینا" }, irregular: { ending: "خاص", example: "ہونا، جانا" } },
  verbs: build(null, [
    ["CANTAR", "گانا", "2a", UR.pres("گا"), ergPast(UR, "گایا"), fut(UR, "گاؤں گا", "گاؤ گے", "گائے گا", "گائیں گے")],
    ["PARLAR", "بولنا", "1a", UR.pres("بول"), UR.intrPast("بولا", "بولے"), fut(UR, "بولوں گا", "بولو گے", "بولے گا", "بولیں گے")],
    ["TÉMER", "ڈرنا", "1a", UR.pres("ڈر"), UR.intrPast("ڈرا", "ڈرے"), fut(UR, "ڈروں گا", "ڈرو گے", "ڈرے گا", "ڈریں گے")],
    ["BEURE", "پینا", "2a", UR.pres("پی"), ergPast(UR, "پیا"), fut(UR, "پیوں گا", "پیو گے", "پیے گا", "پئیں گے")],
    ["DORMIR", "سونا", "1a", UR.pres("سو"), UR.intrPast("سویا", "سوئے"), fut(UR, "سوؤں گا", "سوؤ گے", "سوئے گا", "سوئیں گے")],
    ["SERVIR", "خدمت کرنا", "2a", UR.pres("خدمت کر"), ergPast(UR, "خدمت کی"), fut(UR, "خدمت کروں گا", "خدمت کرو گے", "خدمت کرے گا", "خدمت کریں گے")],
    ["SER", "ہونا", "irregular", ["میں ہوں", "تم ہو", "وہ ہے", "ہم ہیں", "آپ ہیں", "وہ لوگ ہیں"], UR.intrPast("تھا", "تھے"), fut(UR, "ہوں گا", "ہو گے", "ہو گا", "ہوں گے")],
    ["ANAR", "جانا", "irregular", UR.pres("جا"), UR.intrPast("گیا", "گئے"), fut(UR, "جاؤں گا", "جاؤ گے", "جائے گا", "جائیں گے")],
    ["FER", "کرنا", "2a", UR.pres("کر"), ergPast(UR, "کیا"), fut(UR, "کروں گا", "کرو گے", "کرے گا", "کریں گے")],
    ["TENIR", "پاس ہونا", "irregular", ["میرے پاس ہے", "تمہارے پاس ہے", "اس کے پاس ہے", "ہمارے پاس ہے", "آپ کے پاس ہے", "ان کے پاس ہے"], ["میرے پاس تھا", "تمہارے پاس تھا", "اس کے پاس تھا", "ہمارے پاس تھا", "آپ کے پاس تھا", "ان کے پاس تھا"], ["میرے پاس ہو گا", "تمہارے پاس ہو گا", "اس کے پاس ہو گا", "ہمارے پاس ہو گا", "آپ کے پاس ہو گا", "ان کے پاس ہو گا"]],
  ]),
};
const hi: CuratedVerbMap = {
  note: "ये उदाहरण पुल्लिंग रूपों में हैं। भूतकाल में सकर्मक क्रिया कर्म के अनुसार बदल सकती है; यहाँ गाया, पिया और किया के लिए पुल्लिंग एकवचन कर्म और सेवा की के लिए स्त्रीलिंग कर्म माना गया है।",
  families: { "1a": { label: "अकर्मक", ending: "मैं सोया", example: "सोना" }, "2a": { label: "सकर्मक", ending: "मैंने पिया", example: "पीना" }, irregular: { ending: "विशेष", example: "होना, जाना" } },
  verbs: build(null, [
    ["CANTAR", "गाना", "2a", HI.pres("गा"), ergPast(HI, "गाया"), fut(HI, "गाऊँगा", "गाओगे", "गाएगा", "गाएँगे")],
    ["PARLAR", "बोलना", "1a", HI.pres("बोल"), HI.intrPast("बोला", "बोले"), fut(HI, "बोलूँगा", "बोलोगे", "बोलेगा", "बोलेंगे")],
    ["TÉMER", "डरना", "1a", HI.pres("डर"), HI.intrPast("डरा", "डरे"), fut(HI, "डरूँगा", "डरोगे", "डरेगा", "डरेंगे")],
    ["BEURE", "पीना", "2a", HI.pres("पी"), ergPast(HI, "पिया"), fut(HI, "पिऊँगा", "पियोगे", "पिएगा", "पिएँगे")],
    ["DORMIR", "सोना", "1a", HI.pres("सो"), HI.intrPast("सोया", "सोए"), fut(HI, "सोऊँगा", "सोओगे", "सोएगा", "सोएँगे")],
    ["SERVIR", "सेवा करना", "2a", HI.pres("सेवा कर"), ergPast(HI, "सेवा की"), fut(HI, "सेवा करूँगा", "सेवा करोगे", "सेवा करेगा", "सेवा करेंगे")],
    ["SER", "होना", "irregular", ["मैं हूँ", "तुम हो", "वह है", "हम हैं", "आप हैं", "वे हैं"], HI.intrPast("था", "थे"), fut(HI, "हूँगा", "होगे", "होगा", "होंगे")],
    ["ANAR", "जाना", "irregular", HI.pres("जा"), HI.intrPast("गया", "गए"), fut(HI, "जाऊँगा", "जाओगे", "जाएगा", "जाएँगे")],
    ["FER", "करना", "2a", HI.pres("कर"), ergPast(HI, "किया"), fut(HI, "करूँगा", "करोगे", "करेगा", "करेंगे")],
    ["TENIR", "पास होना", "irregular", ["मेरे पास है", "तुम्हारे पास है", "उसके पास है", "हमारे पास है", "आपके पास है", "उनके पास है"], ["मेरे पास था", "तुम्हारे पास था", "उसके पास था", "हमारे पास था", "आपके पास था", "उनके पास था"], ["मेरे पास होगा", "तुम्हारे पास होगा", "उसके पास होगा", "हमारे पास होगा", "आपके पास होगा", "उनके पास होगा"]],
  ]),
};

// Chinese: explicit time adverbs avoid falsely teaching 了 as a past-tense suffix.
const ZH_P = ["我", "你", "他/她", "我们", "你们", "他们"];
const zhRow = (k: VerbKey, v: string): Raw => [k, v, "1a", all6(`现在${v}`), all6(`以前${v}`), all6(`以后会${v}`)];
const zh: CuratedVerbMap = {
  note: "汉语动词不随人称或时态变形。这里用现在、以前、以后表示时间；了不是通用的过去时标记。是、有、喝等动词通常需要上下文或宾语，这里只展示句型。",
  families: { "1a": { label: "动词", ending: "不变形", example: "现在唱歌 · 以前唱歌 · 以后会唱歌" } },
  verbs: build(ZH_P, [zhRow("CANTAR", "唱歌"), zhRow("PARLAR", "说话"), zhRow("TÉMER", "害怕"), zhRow("BEURE", "喝"), zhRow("DORMIR", "睡觉"), zhRow("SERVIR", "服务"), zhRow("SER", "是"), zhRow("ANAR", "去"), zhRow("FER", "做"), zhRow("TENIR", "有")]),
};

// Wolof: invariant stems with presentative, past-time and future markers.
// Marker reference: https://www.fsi-language-courses.org/wolof/verbs/
const WO_PRESENT = ["maa ngi", "yaa ngi", "mu ngi", "nu ngi", "yéena ngi", "ñu ngi"];
const WO_PAST = ["naa", "nga", "na", "nañu", "ngeen", "nañu"];
const WO_FUTURE = ["dinaa", "dinga", "dina", "dinañu", "dingeen", "dinañu"];
const woRow = (key: VerbKey, word: string, stative = false): Raw => [key, word, stative ? "2a" : "1a",
  stative ? WO_PAST.map((p) => `${word} ${p}`) : WO_PRESENT.map((p) => `${p} ${word}`),
  // -oon makes past time explicit, including stative verbs whose perfect has present meaning.
  WO_PAST.map((p) => `${word}oon ${p}`), WO_FUTURE.map((p) => `${p} ${word}`)];
const wo: CuratedVerbMap = {
  note: "Mbind mi jëfandikoo na ngi ci jëf yi, na ci màndarga yi, -oon ci jamono ji weesu, ak dina ci ëllëg.",
  families: { "1a": { label: "Jëf", ending: "ngi", example: "maa ngi dem" }, "2a": { label: "Màndarga", ending: "na", example: "am naa" } },
  verbs: build(null, [woRow("CANTAR", "woy"), woRow("PARLAR", "wax"), woRow("TÉMER", "ragal", true), woRow("BEURE", "naan"), woRow("DORMIR", "nelaw"), woRow("SERVIR", "jàppale"), woRow("SER", "nekk", true), woRow("ANAR", "dem"), woRow("FER", "def"), woRow("TENIR", "am", true)]),
};

/** Hand-written conjugations; languages not listed fall back to AI translation. */
export const CURATED_VERB_MAPS: Partial<Record<LangCode, CuratedVerbMap>> = { es, gl, pt, ptBR, it, fr, en, va, ro, uk, el, ar, ur, hi, zh, wo };
