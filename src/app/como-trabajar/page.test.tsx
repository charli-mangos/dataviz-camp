import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import ComoTrabajarPage from "@/app/como-trabajar/page";
import { getGuideUrl, getResourcesByIds } from "@/lib/campus";

/**
 * «Cómo trabajar» es contenido estático portado del artifact original: lo que
 * se comprueba es que los textos están, literales, y que la jerarquía de
 * encabezados no salta (directriz 3.6).
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
}));

vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
});

async function renderPage(): Promise<void> {
  render(await ComoTrabajarPage());
}

const SECTIONS = [
  "1. El cuaderno del campus",
  "2. El repo del campus",
  "3. El diario visual",
  "4. Publicar las entregas",
  "Cómo es una sesión",
  "Si te atascas",
];

describe("Cómo trabajar", () => {
  it("tiene un solo encabezado de nivel 1", async () => {
    await renderPage();

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Cómo trabajar en el campus");
  });

  it("trae la entradilla sobre las cuatro herramientas, literal", async () => {
    await renderPage();

    expect(
      screen.getByText(
        "Cuatro herramientas que aparecen en muchas sesiones. Prepáralas una vez, en tu primera sesión o antes, y el resto irá solo.",
      ),
    ).toBeInTheDocument();
  });

  it("trae las seis secciones del método como encabezados de nivel 2", async () => {
    await renderPage();

    for (const title of SECTIONS) {
      expect(
        screen.getByRole("heading", { level: 2, name: title }),
      ).toBeInTheDocument();
    }
  });

  it("no salta niveles de encabezado: sólo hay 1 y 2", async () => {
    await renderPage();

    const levels = screen
      .getAllByRole("heading")
      .map((heading) => Number(heading.tagName.slice(1)));

    expect(new Set(levels)).toEqual(new Set([1, 2]));
  });

  it("trae la plantilla del cuaderno en un bloque de código", async () => {
    await renderPage();

    expect(
      screen.getByText(/## A1·01 · Codificación, ejes y color/),
    ).toBeInTheDocument();
  });

  it("trae el árbol de carpetas del repo", async () => {
    await renderPage();

    expect(screen.getByText(/master-dataviz\//)).toBeInTheDocument();
  });

  it("explica qué cuenta como idea, con el ejemplo del artifact", async () => {
    await renderPage();

    expect(
      screen.getByText(/«El capítulo habla del color» no es una idea/),
    ).toBeInTheDocument();
  });

  it("enumera lo que lleva cada entrega publicada", async () => {
    await renderPage();

    expect(screen.getByText("Imagen principal.")).toBeInTheDocument();
    expect(screen.getByText("La pregunta que responde, en una frase.")).toBeInTheDocument();
    expect(screen.getByText("Herramientas usadas.")).toBeInTheDocument();
    expect(
      screen.getByText("Enlaces al repo y, si existe, a la versión interactiva."),
    ).toBeInTheDocument();
    expect(screen.getByText("Dos o tres líneas sobre qué aprendiste.")).toBeInTheDocument();
  });

  it("dice cuándo marcar una sesión como hecha", async () => {
    await renderPage();

    expect(
      screen.getByText(
        "Márcala como hecha solo cuando tengas lo de «Al terminar tendrás».",
      ),
    ).toBeInTheDocument();
  });

  it("remite a la rúbrica de la guía del campus, en otra pestaña", async () => {
    await renderPage();

    const guide = screen.getByRole("link", { name: /guía del campus/ });

    expect(guide).toHaveAttribute("href", getGuideUrl());
    expect(guide).toHaveAttribute("target", "_blank");
    expect(guide.getAttribute("rel")).toContain("noopener");
  });

  it("remite a la comunidad que trae el temario", async () => {
    await renderPage();

    const [society] = getResourcesByIds(["dvs"]);
    const link = screen.getByRole("link", { name: /Data Visualization Society/ });

    expect(society).toBeDefined();
    expect(link).toHaveAttribute("href", society?.url ?? "");
  });

  it("marca Cómo trabajar como la pantalla actual en la navegación", async () => {
    await renderPage();

    expect(screen.getByRole("link", { name: "Cómo trabajar" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("con cuenta enseña el correo en la cabecera", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    await renderPage();

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
  });
});
