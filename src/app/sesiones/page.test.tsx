import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import SesionesPage from "@/app/sesiones/page";
import { getSessions } from "@/lib/campus";
import type { RawSearchParams } from "@/lib/session-filters";

/**
 * La pantalla se renderiza entera en el servidor, sin `<Suspense>`: estos tests
 * comprueban que el listado llega con la página y no detrás de un estado de
 * carga, que sin JavaScript no se resolvería nunca.
 */
async function renderPage(params: RawSearchParams = {}): Promise<void> {
  render(await SesionesPage({ searchParams: Promise.resolve(params) }));
}

/**
 * Lo que se comprueba de la cabecera no depende del listado, y buscar por rol
 * entre las 88 sesiones y sus recursos es lento: para eso se renderiza la
 * pantalla con una búsqueda que deja una sola sesión.
 */
const ONE_SESSION: RawSearchParams = { q: "codificacion" };

describe("Sesiones", () => {
  it("tiene un solo encabezado de nivel 1", async () => {
    await renderPage(ONE_SESSION);

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("SESIONES");
  });

  it("vuelve a Inicio", async () => {
    await renderPage(ONE_SESSION);

    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute("href", "/");
  });

  it("trae el listado en la propia página, sin estado de carga por medio", async () => {
    await renderPage();

    expect(screen.queryByText("Cargando las sesiones…")).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Filtros" })).toBeInTheDocument();
    expect(screen.getByText(`${getSessions().length} sesiones`)).toBeInTheDocument();
    expect(document.getElementById("A1-01")).not.toBeNull();
  });

  it("aplica los filtros que trae la URL", async () => {
    await renderPage({ asignatura: "A3" });

    const sessions = getSessions().filter((session) => session.subjectId === "A3");

    expect(screen.getByText(`${sessions.length} sesiones`)).toBeInTheDocument();
    expect(document.getElementById("A3-01")).not.toBeNull();
    expect(document.getElementById("A1-01")).toBeNull();
  });
});
