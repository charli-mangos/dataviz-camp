import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionsListing } from "@/components/sessions-listing";
import { getSessions, getSubjects } from "@/lib/campus";
import type { CompletedSessions } from "@/lib/completed-sessions";
import type { RawSearchParams } from "@/lib/session-filters";

const sessions = getSessions();
const subjects = getSubjects();

const NOTHING_DONE: CompletedSessions = { ids: [], unavailable: false };

type ListingOptions = {
  signedIn?: boolean;
  completed?: CompletedSessions;
};

/** Por defecto, lo que se ve sin cuenta: el temario entero y sin progreso. */
function renderListing(
  params: RawSearchParams = {},
  options: ListingOptions = {},
): void {
  render(
    <SessionsListing
      searchParams={params}
      signedIn={options.signedIn ?? false}
      completed={options.completed ?? NOTHING_DONE}
    />,
  );
}

/** Lo que ve quien ha entrado, con lo que tenga marcado. */
function withAccount(ids: string[] = []): ListingOptions {
  return { signedIn: true, completed: { ids, unavailable: false } };
}

function sessionsOf(subjectId: string): number {
  return sessions.filter((session) => session.subjectId === subjectId).length;
}

describe("SessionsListing", () => {
  it("lista todas las sesiones del campus agrupadas por asignatura", () => {
    renderListing();

    expect(screen.getByText(`${sessions.length} sesiones`)).toBeInTheDocument();

    for (const subject of subjects) {
      expect(screen.getByRole("region", { name: subject.name })).toBeInTheDocument();
    }
  });

  it("cada sesión lleva su id, para las anclas de Inicio", () => {
    renderListing();

    for (const session of sessions) {
      expect(document.getElementById(session.id)).not.toBeNull();
    }
  });

  it("cuenta las hechas sobre el total de cada asignatura", () => {
    renderListing();

    // Sin cuenta no hay nada hecho: el campus entero sale pendiente.
    expect(screen.getByText(`0/${sessionsOf("A1")} hechas`)).toBeInTheDocument();
  });

  it("cuenta lo que la persona lleva hecho de esa asignatura", () => {
    renderListing({ asignatura: "A1" }, withAccount(["A1-01", "A1-02"]));

    expect(screen.getByText(`2/${sessionsOf("A1")} hechas`)).toBeInTheDocument();
  });

  it("filtra por asignatura, como enlaza Inicio", () => {
    renderListing({ asignatura: "A4" });

    expect(screen.getByText(`${sessionsOf("A4")} sesiones`)).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: subjects[0]?.name })).toBeNull();
  });

  it("filtra por tipo de sesión", () => {
    renderListing({ tipo: "do" });

    const practicar = sessions.filter((session) => session.type === "do").length;

    expect(screen.getByText(`${practicar} sesiones`)).toBeInTheDocument();
  });

  it("filtra sólo las entregas", () => {
    renderListing({ entregas: "1" });

    const deliverables = sessions.filter((session) => session.flag === "ent").length;

    expect(screen.getByText(`${deliverables} sesiones`)).toBeInTheDocument();
  });

  it("busca sin distinguir acentos ni mayúsculas", () => {
    const matches = sessions.filter((session) =>
      session.title.toLowerCase().includes("gráficos"),
    );

    renderListing({ q: "GRAFICOS" });

    expect(matches.length).toBeGreaterThan(0);
    expect(screen.getByText(matches[0]?.title ?? "")).toBeInTheDocument();
  });

  it("escribe el recuento en singular cuando sólo coincide una sesión", () => {
    renderListing({ q: "codificacion" });

    expect(screen.getByText("1 sesión")).toBeInTheDocument();
  });

  it("ignora un filtro desconocido como si no estuviera", () => {
    renderListing({ tipo: "leer", asignatura: "A9" });

    expect(screen.getByText(`${sessions.length} sesiones`)).toBeInTheDocument();
  });

  it("avisa cuando ninguna sesión coincide y ofrece quitar los filtros", () => {
    renderListing({ q: "no-existe-esta-palabra" });

    expect(
      screen.getByText("Ninguna sesión coincide con estos filtros."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Quitar los filtros" })).toHaveAttribute(
      "href",
      "/sesiones",
    );
  });

  it("rotula el listado con un único encabezado de nivel 2", () => {
    renderListing();

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Listado");
  });

  it("enseña el recuento junto al rótulo del listado, fuera de la barra", () => {
    renderListing();

    const bar = screen.getByRole("region", { name: "Filtros" });

    expect(bar).not.toHaveTextContent(`${sessions.length} sesiones`);
    expect(screen.getByText(`${sessions.length} sesiones`)).toBeInTheDocument();
  });

  it("filtra las hechas, que ya devuelven algo", () => {
    renderListing({ estado: "hechas" }, withAccount(["A1-01", "A3-02"]));

    expect(screen.getByText("2 sesiones")).toBeInTheDocument();
    expect(document.getElementById("A1-01")).not.toBeNull();
    expect(document.getElementById("A1-02")).toBeNull();
  });

  it("filtra las pendientes dejando fuera las hechas", () => {
    renderListing({ estado: "pendientes" }, withAccount(["A1-01"]));

    expect(screen.getByText(`${sessions.length - 1} sesiones`)).toBeInTheDocument();
    expect(document.getElementById("A1-01")).toBeNull();
  });

  it("con cuenta, cada sesión visible trae su casilla", () => {
    renderListing({ q: "codificacion" }, withAccount());

    const marcar = screen.getAllByRole("button", { name: /^Marcar como hecha:/ });

    expect(marcar).toHaveLength(1);
  });

  it("sin cuenta avisa de que hace falta entrar para marcar", () => {
    renderListing({ q: "codificacion" });

    expect(screen.getByText(/para marcarlas como\s+hechas hace falta entrar/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Entrar o crear cuenta" }),
    ).toHaveAttribute("href", "/entrar");
  });

  it("con cuenta no insiste con el aviso de entrar", () => {
    renderListing({ q: "codificacion" }, withAccount());

    expect(screen.queryByRole("link", { name: "Entrar o crear cuenta" })).toBeNull();
  });

  it("si el progreso no se ha podido cargar, el listado se ve igual y avisa", () => {
    renderListing(
      { q: "codificacion" },
      { signedIn: true, completed: { ids: [], unavailable: true } },
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      /No se ha podido cargar tu progreso/,
    );
    expect(screen.getByText("1 sesión")).toBeInTheDocument();
  });

  it("avisa cuando el último cambio no se ha guardado", () => {
    renderListing({ q: "codificacion", aviso: "progreso" }, withAccount());

    expect(screen.getByRole("status")).toHaveTextContent(
      /No se ha podido guardar ese cambio/,
    );
  });

  it("al marcar se vuelve a la misma URL con sus filtros", () => {
    renderListing({ asignatura: "A1", tipo: "do" }, withAccount());

    const [boton] = screen.getAllByRole("button", { name: /^Marcar como hecha:/ });
    const form = boton?.closest("form");

    expect(form).not.toBeNull();
    expect(new FormData(form as HTMLFormElement).get("volver")).toBe(
      "/sesiones?asignatura=A1&tipo=do",
    );
  });
});
