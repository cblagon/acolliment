import { describe, expect, it } from "vitest";
import { CURATED_VERB_MAPS, type VerbKey } from "./verbMaps";

const keys: VerbKey[] = ["CANTAR", "PARLAR", "TÉMER", "BEURE", "DORMIR", "SERVIR", "SER", "ANAR", "FER", "TENIR"];

describe("new verb-language tables", () => {
  it.each(["ptBR", "ur", "hi", "ar", "zh", "el", "ro", "uk", "wo"] as const)("provides all ten verbs and six persons in every tense for %s", (language) => {
    const map = CURATED_VERB_MAPS[language]!;
    expect(Object.keys(map.verbs).sort()).toEqual([...keys].sort());
    for (const key of keys) {
      const verb = map.verbs[key];
      expect(map.families[verb.family]).toBeDefined();
      for (const tense of ["present", "passat", "futur"] as const) {
        expect(verb[tense]).toHaveLength(6);
        expect(verb[tense].every((form) => form.trim().length > 0)).toBe(true);
      }
    }
  });
  it("uses Brazilian você and vocês, not the Portuguese vós paradigm", () => {
    const v = CURATED_VERB_MAPS.ptBR!.verbs.CANTAR;
    expect(v.present).toEqual(["eu canto", "você canta", "ele/ela canta", "nós cantamos", "vocês cantam", "eles/elas cantam"]);
    expect(v.passat[3]).toBe("nós cantamos");
    expect(v.futur[4]).toBe("vocês cantarão");
  });
  it("uses Urdu ergative past forms and its own future", () => {
    const v = CURATED_VERB_MAPS.ur!.verbs.CANTAR;
    expect(v.present[0]).toBe("میں گاتا ہوں");
    expect(v.passat[0]).toBe("میں نے گایا");
    expect(v.futur[0]).toBe("میں گاؤں گا");
  });
  it("does not append a yeh before plural Arabic singing endings", () => {
    expect(CURATED_VERB_MAPS.ar!.verbs.CANTAR.present[5]).toBe("هم يغنّون");
  });
  it("uses Chinese time expressions rather than suffixing every verb with 了", () => {
    expect(CURATED_VERB_MAPS.zh!.verbs.DORMIR.passat[0]).toBe("我 以前睡觉");
    expect(CURATED_VERB_MAPS.zh!.verbs.TENIR.passat[0]).toBe("我 以前有");
  });
  it("distinguishes Wolof stative present from explicit past time", () => {
    expect(CURATED_VERB_MAPS.wo!.verbs.TENIR.present[0]).toBe("am naa");
    expect(CURATED_VERB_MAPS.wo!.verbs.TENIR.passat[0]).toBe("amoon naa");
    expect(CURATED_VERB_MAPS.wo!.verbs.ANAR.futur[0]).toBe("dinaa dem");
  });
});