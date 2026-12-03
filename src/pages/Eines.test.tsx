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