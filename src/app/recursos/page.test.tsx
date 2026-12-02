import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import RecursosPage from "@/app/recursos/page";
import { getResources, getSessions } from "@/lib/campus";
import { filterResources, NO_RESOURCE_FILTERS } from "@/lib/resource-filters";
import { countSessionsUsing, resourceDomain } from "@/lib/resource-usage";
import type { RawSearchParams } from "@/lib/search-params";

/**
 * La pantalla se renderiza entera en el servidor y los filtros viven en la URL,
 * así que estos tests cargan la página con sus `searchParams` y comprueban lo
 * que llega en el HTML. La capa de datos se simula (directriz 6.4).
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
}));

vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
});

async function renderPage(params: RawSearchParams = {}): Promise<void> {
  render(await RecursosPage({ searchParams: Promise.resolve(params) }));
}

/** Cuántos recursos quedan con esos filtros, según la propia lógica. */
function expected(params: Partial<typeof NO_RESOURCE_FILTERS>): number {
  return filterResources(getResources(), { ...NO_RESOURCE_FILTERS, ...params }).length;
}

describe("Recursos", () => {
  it("tiene un solo encabezado de nivel 1", async () => {
    await renderPage({ asignatura: "A7" });

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("BIBLIOTECA DE RECURSOS");
  });

  it("trae los 62 recursos del campus en la propia página", async () => {
    await renderPage();

    const total = getResources().length;

    expect(total).toBe(62);
    expect(screen.getByText(`${total} recursos`)).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Filtros" })).toBeInTheDocument();

    const library = screen.getByRole("region", { name: "Biblioteca" });

    expect(within(library).getAllByRole("listitem")).toHaveLength(total);
  });

  it("filtra por asignatura desde la URL", async () => {
    await renderPage({ asignatura: "A7" });

    expect(screen.getByText(`${expected({ subjectId: "A7" })} recursos`)).toBeInTheDocument();
  });

  it("filtra por tipo desde la URL", async () => {
    await renderPage({ tipo: "comunidad" });

    expect(screen.getByText(`${expected({ kind: "comunidad" })} recursos`)).toBeInTheDocument();
  });

  it("filtra por coste desde la URL", async () => {
    await renderPage({ coste: "pago" });

    expect(screen.getByText(`${expected({ cost: "pago" })} recurso`)).toBeInTheDocument();
  });

  it("combina los tres filtros", async () => {
    await renderPage({ asignatura: "A4", tipo: "lectura", coste: "gratis" });

    const count = expected({ subjectId: "A4", kind: "lectura", cost: "gratis" });

    expect(count).toBeGreaterThan(0);
    expect(screen.getByText(`${count} recursos`)).toBeInTheDocument();
  });

  it("ignora los valores que no conoce y enseña la biblioteca entera", async () => {
    await renderPage({ asignatura: "A9", tipo: "pódcast", coste: "caro" });

    expect(screen.getByText(`${getResources().length} recursos`)).toBeInTheDocument();
  });

  it("cuando la combinación no deja nada, lo dice y ofrece quitar los filtros", async () => {
    await renderPage({ asignatura: "A7", coste: "pago" });

    expect(
      screen.getByText("Ningún recurso coincide con estos filtros."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Quitar los filtros" })).toHaveAttribute(
      "href",
      "/recursos",
    );
  });

  it("la cuenta de «sesiones lo usan» cuadra con los datos del temario", async () => {
    await renderPage({ asignatura: "A7" });

    const resources = filterResources(getResources(), {
      ...NO_RESOURCE_FILTERS,
      subjectId: "A7",
    });

    expect(resources).not.toHaveLength(0);

    for (const resource of resources) {
      const used = countSessionsUsing(getSessions(), resource.id);
      const label = used === 1 ? "1 sesión lo usa" : `${used} sesiones lo usan`;

      expect(
        screen.getByText(`${label} · ${resourceDomain(resource.url)}`),
      ).toBeInTheDocument();
    }
  });

  it("marca Recursos como la pantalla actual en la navegación", async () => {
    await renderPage({ asignatura: "A7" });

    expect(screen.getByRole("link", { name: "Recursos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("sin cuenta se ve igual y ofrece entrar", async () => {
    await renderPage({ asignatura: "A7" });

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
      "href",
      "/entrar",
    );
  });

  it("con cuenta enseña el correo en la cabecera", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    await renderPage({ asignatura: "A7" });

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
  });
});
