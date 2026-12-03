import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ResourceCostChart } from "@/components/resource-cost-chart";
import type { CategoryDatum } from "@/lib/chart-data";
import type { ResourceCost } from "@/lib/campus-content";

const data: CategoryDatum<ResourceCost>[] = [
  { id: "gratis", value: 59, percent: 95 },
  { id: "barato", value: 2, percent: 3 },
  { id: "pago", value: 1, percent: 2 },
];

describe("ResourceCostChart", () => {
  it("se anuncia como gráfico, con el dato principal (Diseño 5.2.8)", () => {
    render(<ResourceCostChart data={data} total={62} />);

    expect(
      screen.getByRole("img", {
        name: "Coste de los recursos: de 62 recursos del campus, gratis 59 (95%), barato 2 (3%), de pago 1 (2%)",
      }),
    ).toBeInTheDocument();
  });

  it("escribe el nombre y la cifra de los tres tramos (Diseño 5.2.1)", () => {
    render(<ResourceCostChart data={data} total={62} />);

    const chart = screen.getByRole("img", { name: /Coste de los recursos/ });

    expect(within(chart).getByText("Gratis")).toBeInTheDocument();
    expect(within(chart).getByText("De pago")).toBeInTheDocument();
    expect(chart).toHaveTextContent("59 · 95%");
    expect(chart).toHaveTextContent("1 · 2%");
  });

  it("cuenta en la entradilla cuánto del campus es gratis", () => {
    render(<ResourceCostChart data={data} total={62} />);

    expect(
      screen.getByText("59 de los 62 recursos son gratis: el 95% del campus."),
    ).toBeInTheDocument();
  });

  it("lleva su tabla equivalente (Diseño 5.2.2)", async () => {
    render(<ResourceCostChart data={data} total={62} />);

    await userEvent.click(screen.getByText("Ver los datos"));

    const table = screen.getByRole("table");
    const row = within(table).getByRole("rowheader", { name: "De pago" }).parentElement;

    expect(row?.textContent).toContain("1");
    expect(within(table).getByRole("columnheader", { name: "Coste" })).toBeInTheDocument();
  });

  it("se ve a cero con la biblioteca vacía (Diseño 5.3.1)", () => {
    render(
      <ResourceCostChart
        data={data.map((item) => ({ ...item, value: 0, percent: 0 }))}
        total={0}
      />,
    );

    expect(
      screen.getByRole("img", { name: /^Coste de los recursos: de 0 recursos/ }),
    ).toBeInTheDocument();
  });
});
