import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { LANGUAGES } from "@/hooks/useLanguage";
import { invokeQueued } from "@/lib/aiQueue";
import MapesVerbs from "./MapesVerbs";
import { CURATED_VERB_MAPS } from "@/data/verbMaps";
vi.mock("@/lib/aiQueue", () => ({ invokeQueued: vi.fn() }));
afterEach(() => { cleanup(); localStorage.clear(); vi.clearAllMocks(); });
it.each(Object.keys(LANGUAGES))("uses %s for verbs independently of Catalan help", async (code) => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", code);
  vi.mocked(invokeQueued).mockImplementation(async (_fn, body: any) => ({ lines: body.lines.map((s: string) => `${code}: ${s}`) }));
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  expect((screen.getByLabelText("Llengua dels verbs:") as HTMLSelectElement).value).toBe(code);
  expect((screen.getByLabelText("Llengua de les explicacions:") as HTMLSelectElement).value).toBe("ca");
  if (code in CURATED_VERB_MAPS) {
    expect(screen.getByText(CURATED_VERB_MAPS[code as keyof typeof CURATED_VERB_MAPS]!.verbs.CANTAR.present[0])).toBeInTheDocument();
    expect(invokeQueued).not.toHaveBeenCalledWith("ai-text-tools", expect.objectContaining({ targetLang: code, lines: expect.arrayContaining(["jo canto"]) }));
  } else if (code === "ca") {
    expect(invokeQueued).not.toHaveBeenCalled();
    expect(screen.getByText("jo canto")).toBeInTheDocument();
  } else {
    await waitFor(() => expect(screen.getByText(`${code}: jo canto`)).toBeInTheDocument());
    expect(invokeQueued).toHaveBeenCalledWith("ai-text-tools", expect.objectContaining({ targetLang: code, lines: expect.arrayContaining(["jo canto", "ell/ella canta"]) }));
  }
});
it("translates the selected tense and clears old language forms when switching", async () => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", "en");
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  await screen.findByText("I sing");
  fireEvent.click(screen.getByRole("button", { name: /Futur/ }));
  await screen.findByText("I will sing");
  fireEvent.change(screen.getByLabelText("Llengua dels verbs:"), { target: { value: "gl" } });
  await screen.findByText("eu cantarei");
  expect(screen.queryByText("I will sing")).not.toBeInTheDocument();
});

it("uses real Spanish, French and Valencian forms", async () => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", "es");
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  expect(screen.getByText("yo tengo")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Llengua dels verbs:"), { target: { value: "fr" } });
  expect(await screen.findByText("j'ai")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Llengua dels verbs:"), { target: { value: "va" } });
  expect(await screen.findByText("jo servisc")).toBeInTheDocument();
});

it.each([
  ["ur", "میں گاتا ہوں", "میں نے گایا", "میں گاؤں گا"],
  ["ptBR", "eu canto", "eu cantei", "eu cantarei"],
  ["wo", "maa ngi woy", "woyoon naa", "dinaa woy"],
])("shows %s in all tenses without requesting AI conjugations", async (code, present, past, future) => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", code);
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  expect(await screen.findByText(present)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Passat/ }));
  expect(await screen.findByText(past)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /Futur/ }));
  expect(await screen.findByText(future)).toBeInTheDocument();
  expect(invokeQueued).not.toHaveBeenCalled();
});

it("resets the family filter when switching to a language with different families", async () => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", "es");
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name: /3a conjugació/ }));
  fireEvent.change(screen.getByLabelText("Llengua dels verbs:"), { target: { value: "wo" } });
  expect(await screen.findByText("maa ngi woy")).toBeInTheDocument();
});
