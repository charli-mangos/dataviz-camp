// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionGroup } from "@/components/session-group";
import type { Session, Subject } from "@/lib/campus";

const subject: Subject = {
  id: "A3",
  name: "Cartografía y geodatos",
  description: "Mapas que dicen algo.",
  deliverable: "P2 · Mapa editorial de Murcia",
};

function session(overrides: Partial<Session> & Pick<Session, "id">): Session {
  return {
    subjectId: "A3",
    number: 1,
    type: "learn",
    title: "Proyecciones",
    steps: ["Un paso."],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
    ...overrides,
  };
}

const sessions: Session[] = [
  session({ id: "A3-01", number: 1, title: "Proyecciones" }),
  session({ id: "A3-02", number: 2, title: "Coropletas", type: "do" }),
];

describe("SessionGroup", () => {
  it("encabeza el grupo con el nombre de la asignatura, en nivel 3", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={sessions}
        progress={{ done: 0, total: 10, percent: 0 }}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: "Cartografía y geodatos" }),
    ).toBeInTheDocument();
  });

  it("da nombre a la región del grupo con ese encabezado", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={sessions}
        progress={{ done: 0, total: 10, percent: 0 }}
      />,
    );

    expect(
      screen.getByRole("region", { name: "Cartografía y geodatos" }),
    ).toBeInTheDocument();
  });

  it("muestra el código de la asignatura, que es como se distingue (Diseño 2.4)", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={sessions}
        progress={{ done: 0, total: 10, percent: 0 }}
      />,
    );

    expect(screen.getByText("A3")).toBeInTheDocument();
  });

  it("cuenta las hechas sobre el total de la asignatura, no sobre lo filtrado", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={[sessions[0] as Session]}
        progress={{ done: 3, total: 10, percent: 30 }}
      />,
    );

    expect(screen.getByText("3/10 hechas")).toBeInTheDocument();
  });

  it("pinta una fila por sesión visible", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={sessions}
        progress={{ done: 0, total: 10, percent: 0 }}
      />,
    );

    // La primera lista es la del grupo; las de dentro de cada fila son los
    // pasos y los recursos del desplegable.
    const group = screen.getAllByRole("list")[0] as HTMLElement;
    const rows = within(group)
      .getAllByRole("listitem")
      .filter((row) => row.parentElement === group);

    expect(rows).toHaveLength(2);
    expect(screen.getByText("Proyecciones")).toBeInTheDocument();
    expect(screen.getByText("Coropletas")).toBeInTheDocument();
  });

  it("mantiene el orden en que llegan las sesiones", () => {
    render(
      <SessionGroup
        subject={subject}
        sessions={sessions}
        progress={{ done: 0, total: 10, percent: 0 }}
      />,
    );

    const group = screen.getAllByRole("list")[0] as HTMLElement;
    const rows = within(group)
      .getAllByRole("listitem")
      .filter((row) => row.parentElement === group);

    expect(rows[0]).toHaveAttribute("id", "A3-01");
    expect(rows[1]).toHaveAttribute("id", "A3-02");
  });
});
