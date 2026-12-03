// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { ChartDataTable } from "@/components/chart-data-table";
import { ResourceCostChart } from "@/components/resource-cost-chart";
import { SESSION_DETAILS_GROUP, SessionRow } from "@/components/session-row";
import { SubjectProgressChart } from "@/components/subject-progress-chart";
import type { Session } from "@/lib/campus";

/**
 * El alcance del acordeón nativo.
 *
 * El ciclo 6 agrupa las 88 filas del listado con `<details name>`, de modo que
 * abrir una cierra la anterior sin una línea de JavaScript. La otra mitad del
 * encargo —y la que se rompe en silencio— es que **los `<details>` de los
 * gráficos se queden fuera del grupo**: si alguien le pusiera `name` a
 * `ChartDataTable`, abrir «Ver los datos» de un gráfico cerraría la sesión que
 * el alumno tuviera abierta, y al revés. Son dos cosas sin relación y no
 * pueden compartir grupo.
 *
 * `session-row.test.tsx` ya comprueba que las filas sí lo comparten; aquí se
 * fija lo contrario para todo lo demás.
 */
vi.mock("@/lib/progress-actions", () => ({ setSessionDone: vi.fn() }));

const session: Session = {
  id: "A4-07",
  subjectId: "A4",
  number: 7,
  type: "learn",
  title: "Interacción y beeswarm",
  steps: ["Tutorial de Svelte."],
  resourceIds: [],
  activityCode: "A4.3",
  flag: null,
  outcome: "Saber animar.",
};

function renderChartTable() {
  return render(
    <ChartDataTable
      caption="Tres recursos por coste"
      columns={["Coste", "Recursos"]}
      rows={[{ header: "Gratis", cells: ["59"] }]}
    />,
  );
}

describe("los desplegables de los gráficos no entran en el acordeón", () => {
  it("la tabla de un gráfico no lleva `name`", () => {
    const { container } = renderChartTable();

    const details = container.querySelector("details");

    expect(details).not.toBeNull();
    expect(details?.hasAttribute("name")).toBe(false);
  });

  it("el gráfico de coste no mete su tabla en ningún grupo", () => {
    const { container } = render(
      <ResourceCostChart
        data={[
          { id: "gratis", value: 59, percent: 95 },
          { id: "barato", value: 2, percent: 3 },
          { id: "pago", value: 1, percent: 2 },
        ]}
        total={62}
      />,
    );

    for (const details of container.querySelectorAll("details")) {
      expect(details.hasAttribute("name")).toBe(false);
    }
  });

  it("el gráfico de progreso tampoco", () => {
    const { container } = render(
      <SubjectProgressChart
        data={[{ subjectId: "A1", name: "Fundamentos", done: 4, total: 8, percent: 50 }]}
      />,
    );

    for (const details of container.querySelectorAll("details")) {
      expect(details.hasAttribute("name")).toBe(false);
    }
  });

  it("ningún desplegable de gráfico usa el grupo de las sesiones", () => {
    const { container } = renderChartTable();

    for (const details of container.querySelectorAll("details")) {
      expect(details.getAttribute("name")).not.toBe(SESSION_DETAILS_GROUP);
    }
  });

  it("con una fila y un gráfico juntos, sólo la fila está agrupada", () => {
    const { container } = render(
      <ul>
        <SessionRow session={session} />
      </ul>,
    );
    renderChartTable();

    const agrupados = [...document.querySelectorAll("details[name]")];
    const sueltos = [...document.querySelectorAll("details:not([name])")];

    expect(agrupados).toHaveLength(1);
    expect(agrupados[0]?.getAttribute("name")).toBe(SESSION_DETAILS_GROUP);
    expect(sueltos.length).toBeGreaterThan(0);
    expect(container.querySelector("details[name]")).not.toBeNull();
  });
});

describe("la fila deja llegar por separado al desplegable y al enlace", () => {
  it("el resumen y el enlace de la sesión son dos elementos distintos", () => {
    render(
      <ul>
        <SessionRow session={session} />
      </ul>,
    );

    const grupo = screen.getByRole("group");
    const resumen = grupo.querySelector("summary");
    const enlace = within(grupo).getByRole("link", { name: /Interacción y beeswarm/ });

    expect(resumen).not.toBeNull();
    expect(enlace).toHaveAttribute("href", "/sesiones/A4-07");

    // El enlace va dentro del resumen —contenido interactivo anidado, que el
    // HTML permite—, pero no es el resumen: por teclado son dos paradas.
    expect(resumen?.contains(enlace)).toBe(true);
    expect(enlace).not.toBe(resumen);
  });

  it("ni el resumen ni el enlace se sacan del orden de tabulación", () => {
    render(
      <ul>
        <SessionRow session={session} />
      </ul>,
    );

    const grupo = screen.getByRole("group");
    const resumen = grupo.querySelector("summary");
    const enlace = within(grupo).getByRole("link", { name: /Interacción y beeswarm/ });

    expect(resumen?.getAttribute("tabindex")).not.toBe("-1");
    expect(enlace.getAttribute("tabindex")).not.toBe("-1");
  });

  it("el enlace lleva a la pantalla de la sesión, no al ancla del listado", () => {
    render(
      <ul>
        <SessionRow session={session} />
      </ul>,
    );

    const enlace = within(screen.getByRole("group")).getByRole("link", {
      name: /Interacción y beeswarm/,
    });

    expect(enlace.getAttribute("href")).toBe("/sesiones/A4-07");
    expect(enlace.getAttribute("href")).not.toContain("#");
  });
});
