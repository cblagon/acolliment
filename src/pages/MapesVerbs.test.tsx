import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { LANGUAGES } from "@/hooks/useLanguage";
import { invokeQueued } from "@/lib/aiQueue";
import MapesVerbs from "./MapesVerbs";
vi.mock("@/lib/aiQueue", () => ({ invokeQueued: vi.fn() }));
afterEach(() => { cleanup(); localStorage.clear(); vi.clearAllMocks(); });
it.each(Object.keys(LANGUAGES))("uses %s for verbs independently of Catalan help", async (code) => {
  localStorage.setItem("apren-help-lang", "ca");
  localStorage.setItem("apren-target-lang", code);
  vi.mocked(invokeQueued).mockImplementation(async (_fn, body: any) => ({ lines: body.lines.map((s: string) => `${code}: ${s}`) }));
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  expect((screen.getByLabelText("Llengua dels verbs:") as HTMLSelectElement).value).toBe(code);
  expect((screen.getByLabelText("Llengua de les explicacions:") as HTMLSelectElement).value).toBe("ca");
  if (code === "ca") {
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
  vi.mocked(invokeQueued).mockImplementation(async (_fn, body: any) => ({ lines: body.lines.map((s: string) => `${body.targetLang}: ${s}`) }));
  render(<MemoryRouter><MapesVerbs /></MemoryRouter>);
  await screen.findByText("en: jo canto");
  fireEvent.click(screen.getByRole("button", { name: /Futur/ }));
  await screen.findByText("en: jo cantaré");
  fireEvent.change(screen.getByLabelText("Llengua dels verbs:"), { target: { value: "gl" } });
  await screen.findByText("gl: jo cantaré");
  expect(screen.queryByText("en: jo cantaré")).not.toBeInTheDocument();
});
