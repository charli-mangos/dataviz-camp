import { render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import EntrarPage from "@/app/entrar/page";

/**
 * La pantalla de la cuenta con la capa de datos simulada (directriz 6.4): aquí
 * no se habla con Supabase.
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
  redirect: vi.fn((path: string) => {
    throw new Error(`redirect:${path}`);
  }),
}));

vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));

async function renderPage(): Promise<void> {
  render(await EntrarPage());
}

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("Tu cuenta", () => {
  it("tiene un solo encabezado de nivel 1", async () => {
    await renderPage();

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("TU CUENTA");
  });

  it("explica que el temario se ve sin cuenta", async () => {
    await renderPage();

    expect(screen.getByText(/El temario se puede mirar sin cuenta/)).toBeInTheDocument();
  });

  it("trae el formulario de entrar con sus dos campos", async () => {
    await renderPage();

    const block = screen.getByRole("region", { name: "Entrar" });

    expect(within(block).getByLabelText("Correo")).toHaveAttribute("type", "email");
    expect(within(block).getByLabelText("Contraseña")).toHaveAttribute(
      "autocomplete",
      "current-password",
    );
    expect(within(block).getByRole("button", { name: "Entrar" })).toBeInTheDocument();
  });

  it("trae el formulario de crear cuenta, con contraseña nueva", async () => {
    await renderPage();

    const block = screen.getByRole("region", { name: "Crear cuenta" });

    expect(within(block).getByLabelText("Contraseña")).toHaveAttribute(
      "autocomplete",
      "new-password",
    );
    expect(
      within(block).getByRole("button", { name: "Crear cuenta" }),
    ).toBeInTheDocument();
  });

  it("vuelve a Inicio", async () => {
    await renderPage();

    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
  });

  it("a quien ya ha entrado lo manda a Inicio", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    await expect(renderPage()).rejects.toThrow("redirect:/");
  });
});
