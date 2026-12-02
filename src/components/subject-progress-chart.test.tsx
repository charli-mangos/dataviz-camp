import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SubjectProgressChart } from "@/components/subject-progress-chart";
import type { SubjectProgressDatum } from "@/lib/chart-data";

const data: SubjectProgressDatum[] = [
  { subjectId: "A1", name: "Fundamentos", done: 4, total: 8, percent: 50 },
  { subjectId: "A4", name: "Visualización web", done: 0, total: 14, percent: 0 },
];

describe("SubjectProgressChart", () => {
  it("se anuncia como gráfico, con el dato principal (Diseño 5.2.8)", () => {
    render(<SubjectProgressChart data={data} />);

    expect(
      screen.getByRole("img", {
        name: "Progreso por asignatura: 4 de 22 sesiones hechas (18%), repartidas en 2 asignaturas",
      }),
    ).toBeInTheDocument();
  });

  it("escribe la cifra de cada barra al lado (Diseño 5.2.1)", () => {
    render(<SubjectProgressChart data={data} />);

    const chart = screen.getByRole("img", { name: /Progreso por asignatura/ });

    expect(chart).toHaveTextContent("4/8 · 50%");
    expect(chart).toHaveTextContent("0/14 · 0%");
    expect(chart).toHaveTextContent("A1");
    expect(chart).toHaveTextContent("A4");
  });

  it("lleva su tabla equivalente, alcanzable sin ratón (Diseño 5.2.2)", async () => {
    render(<SubjectProgressChart data={data} />);

    await userEvent.click(screen.getByText("Ver los datos"));

    const table = screen.getByRole("table");
    const row = within(table).getByRole("rowheader", {
      name: "A1 · Fundamentos",
    }).parentElement;

    expect(row).not.toBeNull();
    expect(within(table).getByRole("columnheader", { name: "Hechas" })).toBeInTheDocument();
    expect(row?.textContent).toContain("50%");
  });

  it("se ve igual a cero cuando no hay progreso (Diseño 5.3.1)", () => {
    render(
      <SubjectProgressChart
        data={[{ subjectId: "A1", name: "Fundamentos", done: 0, total: 8, percent: 0 }]}
      />,
    );

    expect(
      screen.getByRole("img", {
        name: "Progreso por asignatura: 0 de 8 sesiones hechas (0%), repartidas en 1 asignatura",
      }),
    ).toBeInTheDocument();
  });

  it("aguanta la lista vacía sin romper el gráfico", () => {
    render(<SubjectProgressChart data={[]} />);

    expect(
      screen.getByRole("img", { name: /0 de 0 sesiones hechas/ }),
    ).toBeInTheDocument();
  });
});
