import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SessionGridChart } from "@/components/session-grid-chart";
import type { Session } from "@/lib/campus";

const session = (id: string, subjectId: string, title: string): Session => ({
  id,
  subjectId,
  number: 1,
  type: "learn",
  title,
  steps: [],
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

describe("SessionGridChart", () => {
  it("mantiene la rejilla anunciada con su recuento (Diseño 5.3.2)", () => {
    render(
      <SessionGridChart
        sessions={sessions}
        completedIds={["A1-01"]}
        nextSessionId="A1-02"
      />,
    );

    expect(
      screen.getByRole("img", { name: "Progreso por sesión: 1 de 3 sesiones hechas" }),
    ).toBeInTheDocument();
  });

  it("escribe la leyenda de los tres estados (Diseño 5.2.1)", () => {
    render(
      <SessionGridChart
        sessions={sessions}
        completedIds={["A1-01"]}
        nextSessionId="A1-02"
      />,
    );

    expect(screen.getByText("Hechas 1")).toBeInTheDocument();
    expect(screen.getByText("Pendientes 2")).toBeInTheDocument();
    expect(screen.getByText("La siguiente")).toBeInTheDocument();
  });

  it("no nombra «la siguiente» cuando no queda ninguna", () => {
    render(
      <SessionGridChart
        sessions={sessions}
        completedIds={["A1-01", "A1-02", "A2-01"]}
        nextSessionId={null}
      />,
    );

    expect(screen.getByText("Hechas 3")).toBeInTheDocument();
    expect(screen.queryByText("La siguiente")).not.toBeInTheDocument();
  });

  it("lleva su tabla equivalente (Diseño 5.2.2)", async () => {
    render(
      <SessionGridChart
        sessions={sessions}
        completedIds={["A1-01"]}
        nextSessionId="A1-02"
      />,
    );

    await userEvent.click(screen.getByText("Ver los datos"));

    const table = screen.getByRole("table");

    expect(
      within(table).getByRole("rowheader", { name: "Pendientes" }).parentElement
        ?.textContent,
    ).toContain("2");
    expect(
      within(table).getByRole("rowheader", { name: "Total" }).parentElement?.textContent,
    ).toContain("3");
  });

  it("aguanta el campus sin sesiones", () => {
    render(<SessionGridChart sessions={[]} completedIds={[]} nextSessionId={null} />);

    expect(screen.getByText("Hechas 0")).toBeInTheDocument();
    expect(screen.getByText("Pendientes 0")).toBeInTheDocument();
  });
});
