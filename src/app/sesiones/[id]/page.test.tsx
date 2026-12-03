import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import SesionPage, { generateMetadata } from "@/app/sesiones/[id]/page";
import { getSessions } from "@/lib/campus";
import type { RawSearchParams } from "@/lib/search-params";

/**
 * La pantalla de una sesión con la capa de datos simulada (directriz 6.4).
 * `notFound()` lanza, igual que en Next: así se comprueba que un id inventado
 * da 404 y no una pantalla a medias.
 */
const mocks = vi.hoisted(() => ({
  auth: { user: null as { id: string; email: string | null } | null, unavailable: false },
  completed: { ids: [] as readonly string[], unavailable: false },
  notFound: vi.fn(() => {
    throw new Error("notFound");
  }),
}));

vi.mock("next/navigation", () => ({ notFound: mocks.notFound }));
vi.mock("@/lib/auth", () => ({ getAuthState: () => Promise.resolve(mocks.auth) }));
vi.mock("@/lib/completed-sessions", () => ({
  getCompletedSessions: () => Promise.resolve(mocks.completed),
}));

beforeEach(() => {
  mocks.auth = { user: null, unavailable: false };
  mocks.completed = { ids: [], unavailable: false };
});

afterEach(() => {
  vi.clearAllMocks();
});

async function renderPage(
  id: string,
  searchParams: RawSearchParams = {},
): Promise<void> {
  render(
    await SesionPage({
      params: Promise.resolve({ id }),
      searchParams: Promise.resolve(searchParams),
    }),
  );
}

const sessions = getSessions();
const first = sessions[0];
const second = sessions[1];
const last = sessions[sessions.length - 1];

if (first === undefined || second === undefined || last === undefined) {
  throw new Error("el campus tiene que traer sesiones");
}

describe("la pantalla de una sesión", () => {
  it("titula con la sesión y lleva un solo encabezado de nivel 1", async () => {
    await renderPage("A1-03");

    const headings = screen.getAllByRole("heading", { level: 1 });
    const session = sessions.find((candidate) => candidate.id === "A1-03");

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(session?.title ?? "");
  });

  /*
   * Las 88 responden, y se comprueba por la vía barata: `generateMetadata`
   * pasa por la misma búsqueda que la pantalla y no renderiza nada. Pintar 88
   * pantallas enteras tardaría medio minuto para decir lo mismo.
   */
  it("responde para las 88 sesiones del campus, no sólo para una", async () => {
    expect(sessions).toHaveLength(88);

    for (const session of sessions) {
      const metadata = await generateMetadata({
        params: Promise.resolve({ id: session.id }),
        searchParams: Promise.resolve({}),
      });

      expect(metadata.title).toBe(`${session.title} — dataViz`);
    }

    expect(mocks.notFound).not.toHaveBeenCalled();
  });

  it("pinta también la última sesión del campus", async () => {
    await renderPage(last.id);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(last.title);
  });

  it("un id que no está en el temario da 404", async () => {
    await expect(renderPage("A9-99")).rejects.toThrow("notFound");
    expect(mocks.notFound).toHaveBeenCalled();
  });

  it("una ruta con basura también da 404", async () => {
    await expect(renderPage("../../etc/passwd")).rejects.toThrow("notFound");
  });

  it("vuelve al listado por el ancla de la sesión", async () => {
    await renderPage("A1-03");

    expect(screen.getByRole("link", { name: /Todas las sesiones/ })).toHaveAttribute(
      "href",
      "/sesiones#A1-03",
    );
  });

  it("navega a la anterior y a la siguiente", async () => {
    await renderPage(second.id);

    expect(screen.getByRole("link", { name: /Sesión anterior/ })).toHaveAttribute(
      "href",
      `/sesiones/${first.id}`,
    );
    expect(screen.getByRole("link", { name: /Sesión siguiente/ })).toHaveAttribute(
      "href",
      `/sesiones/${sessions[2]?.id ?? ""}`,
    );
  });

  it("la primera sesión no ofrece anterior", async () => {
    await renderPage(first.id);

    expect(screen.queryByRole("link", { name: /Sesión anterior/ })).toBeNull();
    expect(screen.getByRole("link", { name: /Sesión siguiente/ })).toBeInTheDocument();
  });

  it("la última no ofrece siguiente", async () => {
    await renderPage(last.id);

    expect(screen.getByRole("link", { name: /Sesión anterior/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Sesión siguiente/ })).toBeNull();
  });

  it("sin cuenta se lee entera y la casilla invita a entrar", async () => {
    await renderPage("A1-03");

    expect(screen.queryByRole("button", { name: /como hecha/ })).toBeNull();
    expect(
      screen.getByRole("link", { name: /^Entra para guardar el progreso de:/ }),
    ).toHaveAttribute("href", "/entrar");
  });

  it("con cuenta trae la casilla y vuelve a esta misma pantalla al marcar", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };

    await renderPage("A1-03");

    expect(
      screen.getByRole("button", { name: /^Marcar como hecha:/ }),
    ).toBeInTheDocument();

    /*
     * A dónde vuelve el formulario al guardar. Es un campo oculto: no tiene
     * rol accesible y no se puede buscar por él, pero es el contrato de la
     * acción (que desde aquí se vuelve aquí, no al listado), así que se mira.
     */
    expect(document.querySelector('input[name="volver"]')).toHaveAttribute(
      "value",
      "/sesiones/A1-03",
    );
  });

  it("una sesión marcada sale como hecha", async () => {
    mocks.auth = {
      user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" },
      unavailable: false,
    };
    mocks.completed = { ids: ["A1-03"], unavailable: false };

    await renderPage("A1-03");

    expect(
      screen.getByRole("button", { name: /^Desmarcar como hecha:/ }),
    ).toBeInTheDocument();
  });

  it("si el guardado ha fallado, la URL lo trae y la pantalla lo cuenta", async () => {
    await renderPage("A1-03", { aviso: "progreso" });

    expect(screen.getByText(/No se ha podido guardar ese cambio/)).toBeInTheDocument();
  });

  it("si no se ha podido leer el progreso, se ve igual y avisa", async () => {
    mocks.completed = { ids: [], unavailable: true };

    await renderPage("A1-03");

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByText(/No se ha podido cargar tu progreso/)).toBeInTheDocument();
  });
});

describe("el título de la pestaña", () => {
  it("es el de la sesión", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ id: "A1-03" }),
      searchParams: Promise.resolve({}),
    });

    const session = sessions.find((candidate) => candidate.id === "A1-03");

    expect(metadata.title).toBe(`${session?.title} — dataViz`);
    expect(metadata.description).toContain("Fundamentos de visualización");
  });

  it("un id inventado no lanza aquí: lo dice y ya", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ id: "A9-99" }),
      searchParams: Promise.resolve({}),
    });

    expect(metadata.title).toBe("Esa sesión no existe — dataViz");
  });
});
