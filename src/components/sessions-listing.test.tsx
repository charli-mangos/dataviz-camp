import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionsListing } from "@/components/sessions-listing";
import { getSessions, getSubjects } from "@/lib/campus";
import type { RawSearchParams } from "@/lib/session-filters";

const sessions = getSessions();
const subjects = getSubjects();

function renderListing(params: RawSearchParams = {}): void {
  render(<SessionsListing searchParams={params} />);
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

    // Sin cuenta todavía no hay nada hecho: el progreso llega en el ciclo 3.
    expect(screen.getByText(`0/${sessionsOf("A1")} hechas`)).toBeInTheDocument();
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
});
