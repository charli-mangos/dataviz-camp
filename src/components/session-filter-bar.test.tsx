import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionFilterBar } from "@/components/session-filter-bar";
import type { Subject } from "@/lib/campus";
import { NO_FILTERS, type SessionFilters } from "@/lib/session-filters";

const SUBJECTS: readonly Subject[] = [
  { id: "A1", name: "Fundamentos", description: "", deliverable: "" },
  { id: "A2", name: "Análisis", description: "", deliverable: "" },
];

function renderBar(overrides: Partial<SessionFilters> = {}): void {
  render(
    <SessionFilterBar subjects={SUBJECTS} filters={{ ...NO_FILTERS, ...overrides }} />,
  );
}

describe("SessionFilterBar", () => {
  it("se presenta como la región de filtros", () => {
    renderBar();

    expect(screen.getByRole("region", { name: "Filtros" })).toBeInTheDocument();
  });

  it("ofrece el campo de búsqueda con su rótulo", () => {
    renderBar({ query: "mapa" });

    expect(screen.getByLabelText("Buscar")).toHaveValue("mapa");
    expect(screen.getByRole("button", { name: "Buscar" })).toBeInTheDocument();
  });

  it("busca con un formulario GET, para que funcione sin JavaScript", () => {
    renderBar();

    const form = screen.getByRole("search", { name: "Buscar sesiones" });

    expect(form).toHaveAttribute("method", "get");
    expect(form).toHaveAttribute("action", "/sesiones");
  });

  it("lleva los demás filtros en campos ocultos al buscar", () => {
    renderBar({ subjectId: "A2", type: "do", deliverablesOnly: true });

    // Un campo oculto no tiene rol accesible a propósito: se consulta por el
    // nombre con el que se enviará, que es lo que importa aquí.
    const form = screen.getByRole("search", { name: "Buscar sesiones" });

    if (!(form instanceof HTMLFormElement)) throw new Error("no es un formulario");

    expect(form.elements.namedItem("asignatura")).toHaveValue("A2");
    expect(form.elements.namedItem("tipo")).toHaveValue("do");
    expect(form.elements.namedItem("entregas")).toHaveValue("1");
  });

  it("ofrece una asignatura por código, más «Todas»", () => {
    renderBar();

    expect(
      screen.getByRole("link", { name: "Todas las asignaturas" }),
    ).toHaveAttribute("href", "/sesiones");

    expect(
      screen.getByRole("link", { name: "Asignatura A1: Fundamentos" }),
    ).toHaveAttribute("href", "/sesiones?asignatura=A1");
  });

  it("ofrece los filtros de tipo y de estado como enlaces", () => {
    renderBar();

    expect(screen.getByRole("link", { name: "Aprender" })).toHaveAttribute(
      "href",
      "/sesiones?tipo=learn",
    );
    expect(screen.getByRole("link", { name: "Practicar" })).toHaveAttribute(
      "href",
      "/sesiones?tipo=do",
    );
    expect(screen.getByRole("link", { name: "Pendientes" })).toHaveAttribute(
      "href",
      "/sesiones?estado=pendientes",
    );
    expect(screen.getByRole("link", { name: "Hechas" })).toHaveAttribute(
      "href",
      "/sesiones?estado=hechas",
    );
  });

  it("marca como actual el filtro puesto", () => {
    renderBar({ type: "learn" });

    expect(
      screen.getByRole("link", { name: "Aprender", current: true }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Practicar", current: false }),
    ).toBeInTheDocument();
  });

  it("conserva los demás filtros al cambiar uno", () => {
    renderBar({ subjectId: "A1", query: "mapa" });

    expect(screen.getByRole("link", { name: "Practicar" })).toHaveAttribute(
      "href",
      "/sesiones?asignatura=A1&tipo=do&q=mapa",
    );
  });

  it("el conmutador de entregas las activa cuando están quitadas", () => {
    renderBar();

    expect(screen.getByRole("link", { name: "Sólo entregas" })).toHaveAttribute(
      "href",
      "/sesiones?entregas=1",
    );
  });

  it("el conmutador de entregas las quita cuando ya están puestas", () => {
    renderBar({ deliverablesOnly: true });

    expect(
      screen.getByRole("link", { name: "Sólo entregas", current: true }),
    ).toHaveAttribute("href", "/sesiones");
  });

  it("no lleva el recuento: va junto al rótulo del listado, fuera de la fila", () => {
    renderBar();

    expect(screen.getByRole("region", { name: "Filtros" })).not.toHaveTextContent(
      /sesion/i,
    );
  });
});
