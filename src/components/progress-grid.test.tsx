import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProgressGrid } from "@/components/progress-grid";
import type { Session } from "@/lib/campus";

const session = (id: string, subjectId: string, title: string): Session => ({
  id,
  subjectId,
  number: 1,
  type: "learn",
  title,
  steps: ["Un paso."],
  resourceIds: [],
  activityCode: null,
  flag: null,
  outcome: null,
});

const sessions: Session[] = [
  session("A1-01", "A1", "Codificación"),
  session("A1-02", "A1", "Práctica"),
  session("A2-01", "A2", "SQL"),
];

describe("ProgressGrid", () => {
  it("anuncia el recuento de sesiones hechas", () => {
    render(
      <ProgressGrid sessions={sessions} completedIds={["A1-01"]} nextSessionId="A1-02" />,
    );

    expect(
      screen.getByRole("img", { name: "Progreso por sesión: 1 de 3 sesiones hechas" }),
    ).toBeInTheDocument();
  });

  it("anuncia cero hechas cuando no hay nada completado", () => {
    render(
      <ProgressGrid sessions={sessions} completedIds={[]} nextSessionId="A1-01" />,
    );

    expect(
      screen.getByRole("img", { name: "Progreso por sesión: 0 de 3 sesiones hechas" }),
    ).toBeInTheDocument();
  });

  it("pone una celda por sesión, con su asignatura y su título", () => {
    render(
      <ProgressGrid sessions={sessions} completedIds={[]} nextSessionId="A1-01" />,
    );

    expect(screen.getByTitle("A1 · Codificación")).toBeInTheDocument();
    expect(screen.getByTitle("A1 · Práctica")).toBeInTheDocument();
    expect(screen.getByTitle("A2 · SQL")).toBeInTheDocument();
  });

  it("no pinta ninguna celda cuando no hay sesiones", () => {
    render(<ProgressGrid sessions={[]} completedIds={[]} nextSessionId={null} />);

    expect(
      screen.getByRole("img", { name: "Progreso por sesión: 0 de 0 sesiones hechas" }),
    ).toBeEmptyDOMElement();
  });
});
