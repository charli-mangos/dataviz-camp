import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { LearnPracticeChart } from "@/components/learn-practice-chart";
import type { SubjectSplitDatum } from "@/lib/chart-data";

const data: SubjectSplitDatum[] = [
  { subjectId: "A1", name: "Fundamentos", learn: 4, practice: 4, total: 8 },
  { subjectId: "TFM", name: "Trabajo Fin de Máster", learn: 9, practice: 9, total: 18 },
];

describe("LearnPracticeChart", () => {
  it("se anuncia como gráfico, con el dato principal (Diseño 5.2.8)", () => {
    render(<LearnPracticeChart data={data} />);

    expect(
      screen.getByRole("img", {
        name: "Aprender y practicar por asignatura: 13 sesiones de aprender y 13 de practicar, sobre 26 en total",
      }),
    ).toBeInTheDocument();
  });

  it("lleva leyenda de las dos series (Diseño 5.2.7)", () => {
    render(<LearnPracticeChart data={data} />);

    const chart = screen.getByRole("img", { name: /Aprender y practicar/ });

    expect(within(chart).getByText("Aprender")).toBeInTheDocument();
    expect(within(chart).getByText("Practicar")).toBeInTheDocument();
  });

  it("escribe la cifra de cada serie en su fila (Diseño 5.2.1)", () => {
    render(<LearnPracticeChart data={data} />);

    const chart = screen.getByRole("img", { name: /Aprender y practicar/ });

    expect(chart).toHaveTextContent("TFM");
    expect(within(chart).getAllByText("9")).toHaveLength(2);
    expect(within(chart).getAllByText("4")).toHaveLength(2);
  });

  it("lleva su tabla equivalente con las dos series (Diseño 5.2.2)", async () => {
    render(<LearnPracticeChart data={data} />);

    await userEvent.click(screen.getByText("Ver los datos"));

    const table = screen.getByRole("table");

    expect(
      within(table).getByRole("columnheader", { name: "Aprender" }),
    ).toBeInTheDocument();
    expect(
      within(table).getByRole("columnheader", { name: "Practicar" }),
    ).toBeInTheDocument();
    expect(
      within(table).getByRole("rowheader", { name: "TFM · Trabajo Fin de Máster" }),
    ).toBeInTheDocument();
  });

  it("aguanta una asignatura sin sesiones y la lista vacía", () => {
    render(
      <LearnPracticeChart
        data={[{ subjectId: "A9", name: "Vacía", learn: 0, practice: 0, total: 0 }]}
      />,
    );

    expect(
      screen.getByRole("img", {
        name: "Aprender y practicar por asignatura: 0 sesiones de aprender y 0 de practicar, sobre 0 en total",
      }),
    ).toBeInTheDocument();
  });
});
