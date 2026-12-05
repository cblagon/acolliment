import type { LangCode } from "@/hooks/useLanguage";

export type VerbFamily = "1a" | "2a" | "3a" | "irregular";
export type VerbTense = "present" | "passat" | "futur";
/** Catalan infinitive used as a stable key across languages. */
export type VerbKey = "CANTAR" | "PARLAR" | "TÉMER" | "BEURE" | "DORMIR" | "SERVIR" | "SER" | "ANAR" | "FER" | "TENIR";

export type CuratedVerb = { infinitive: string; family: VerbFamily } & Record<VerbTense, string[]>;
export type CuratedVerbMap = {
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

/** Hand-written conjugations; languages not listed fall back to AI translation. */
export const CURATED_VERB_MAPS: Partial<Record<LangCode, CuratedVerbMap>> = { es, gl, pt, it, fr, en, va };
