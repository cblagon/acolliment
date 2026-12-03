import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LANGUAGES } from "@/hooks/useLanguage";
import Eines from "./Eines";

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke } },
}));
vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  localStorage.clear();
});

describe("translator language support", () => {
  it.each([...Object.keys(LANGUAGES), "de"])("submits translations in %s", async (code) => {
    invoke.mockResolvedValue({ data: { result: "Traducció" }, error: null });
    render(<MemoryRouter initialEntries={["/eines?tab=traductor"]}><Eines /></MemoryRouter>);

    fireEvent.change(screen.getByLabelText("Traduir al:"), { target: { value: code } });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Bon dia" } });
    fireEvent.click(screen.getByRole("button", { name: "Traduir" }));

    await waitFor(() => expect(invoke).toHaveBeenCalledWith("ai-text-tools", {
      body: { action: "translate", text: "Bon dia", targetLang: code },
    }));
  });
});

describe("spellchecker language support", () => {
  it.each(Object.keys(LANGUAGES))("submits corrections in %s without requesting translation", async (code) => {
    invoke.mockResolvedValue({ data: { result: "Text corregit" }, error: null });
    render(<MemoryRouter initialEntries={["/eines?tab=corrector"]}><Eines /></MemoryRouter>);

    fireEvent.change(screen.getByLabelText("Llengua del text:"), { target: { value: code } });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Text per corregir" } });
    fireEvent.click(screen.getByRole("button", { name: "Corregir" }));

    await waitFor(() => expect(invoke).toHaveBeenCalledWith("ai-text-tools", {
      body: { action: "spellcheck", text: "Text per corregir", targetLang: code },
    }));
  });

  it("defaults to the language being learned", () => {
    localStorage.setItem("apren-target-lang", "ps");
    render(<MemoryRouter initialEntries={["/eines?tab=corrector"]}><Eines /></MemoryRouter>);
    expect((screen.getByLabelText("Llengua del text:") as HTMLSelectElement).value).toBe("ps");
  });
});