import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ResourceKindChart } from "@/components/resource-kind-chart";
import type { ResourceKindLabels } from "@/lib/campus";
import type { CategoryDatum } from "@/lib/chart-data";
import type { ResourceKind } from "@/lib/campus-content";

const labels: ResourceKindLabels = {
  lectura: "Lectura",
  curso: "Curso",
  herramienta: "Herramienta",
  datos: "Datos",
  comunidad: "Comunidad",
};

const data: CategoryDatum<ResourceKind>[] = [
  { id: "lectura", value: 18, percent: 29 },
  { id: "curso", value: 13, percent: 21 },
  { id: "herramienta", value: 19, percent: 31 },
  { id: "datos", value: 9, percent: 15 },
  { id: "comunidad", value: 3, percent: 5 },
];

describe("ResourceKindChart", () => {
  it("se anuncia como gráfico, con las cinco cifras (Diseño 5.2.8)", () => {
    render(<ResourceKindChart data={data} labels={labels} total={62} />);

    expect(
      screen.getByRole("img", {
        name: "Recursos por tipo: 62 recursos del campus; Lectura 18, Curso 13, Herramienta 19, Datos 9, Comunidad 3",
      }),
    ).toBeInTheDocument();
  });

  it("escribe el nombre y la cifra de cada categoría (Diseño 5.2.1)", () => {
    render(<ResourceKindChart data={data} labels={labels} total={62} />);

    const chart = screen.getByRole("img", { name: /Recursos por tipo/ });

    expect(within(chart).getByText("Herramienta")).toBeInTheDocument();
    expect(chart).toHaveTextContent("19 · 31%");
    expect(chart).toHaveTextContent("3 · 5%");
  });

  it("lleva su tabla equivalente (Diseño 5.2.2)", async () => {
    render(<ResourceKindChart data={data} labels={labels} total={62} />);

    await userEvent.click(screen.getByText("Ver los datos"));

    const table = screen.getByRole("table");
    const row = within(table).getByRole("rowheader", { name: "Comunidad" }).parentElement;

    expect(row?.textContent).toContain("3");
    expect(
      within(table).getByRole("columnheader", { name: "Recursos" }),
    ).toBeInTheDocument();
  });

  it("se ve a cero con la biblioteca vacía (Diseño 5.3.1)", () => {
    render(
      <ResourceKindChart
        data={data.map((item) => ({ ...item, value: 0, percent: 0 }))}
        labels={labels}
        total={0}
      />,
    );

    expect(
      screen.getByRole("img", { name: /^Recursos por tipo: 0 recursos del campus/ }),
    ).toBeInTheDocument();
  });
});
