import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import SesionesPage from "@/app/sesiones/page";
import { getSessions } from "@/lib/campus";
import type { RawSearchParams } from "@/lib/session-filters";

/**
 * La pantalla se renderiza entera en el servidor, sin `<Suspense>`: estos tests
 * comprueban que el listado llega con la página y no detrás de un estado de
 * carga, que sin JavaScript no se resolvería nunca.
 *
 * La capa de datos se simula (directriz 6.4). Por defecto se mira sin cuenta,
 * que es como tiene que cargar la URL de producción en incógnito
 * (`docs/DATOS.md` 4.2).
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
  completed: { ids: [] as readonly string[], unavailable: false },
}));

vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));
vi.mock("@/lib/completed-sessions", () => ({
  getCompletedSessions: () => Promise.resolve(mocks.completed),
}));

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
  mocks.completed = { ids: [], unavailable: false };
});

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
    expect(headings[0]).toHaveTextContent("Sesiones");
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

  it("sin cuenta carga entera y ofrece entrar", async () => {
    await renderPage(ONE_SESSION);

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
      "href",
      "/entrar",
    );
    expect(screen.getByText("1 sesión")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Marcar como hecha:/ })).toBeNull();
  });

  it("con cuenta trae la casilla de cada sesión y quién ha entrado", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    await renderPage(ONE_SESSION);

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /^Marcar como hecha:/ }),
    ).toBeInTheDocument();
  });

  it("una sesión marcada sale como hecha", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };
    mocks.completed = { ids: ["A1-03"], unavailable: false };

    await renderPage({ asignatura: "A1", estado: "hechas" });

    expect(screen.getByText("1 sesión")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /^Desmarcar como hecha:/ }),
    ).toBeInTheDocument();
  });
});
