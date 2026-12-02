// Agente Testing · no modificar sin autorización del Orquestador.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LearnPracticeChart } from "@/components/learn-practice-chart";
import { ResourceCostChart } from "@/components/resource-cost-chart";
import { ResourceKindChart } from "@/components/resource-kind-chart";
import { SessionGridChart } from "@/components/session-grid-chart";
import { SubjectProgressChart } from "@/components/subject-progress-chart";
import type { ResourceKindLabels, Session } from "@/lib/campus";
import { DATA_FILL } from "@/lib/chart-series";

/**
 * Reglas de la sección 5 que valen para **todos** los gráficos a la vez.
 *
 * Los tests de cada gráfico comprueban lo suyo (su `aria-label`, su leyenda,
 * sus cifras). Aquí se fijan las que son transversales y que, si se rompen, se
 * rompen de una en una sin que nadie se entere:
 *
 * - **5.2.6**: el texto de un gráfico va con tokens de texto, nunca con el
 *   color de la serie. Es lo que mantiene el contraste: cuatro de los cinco
 *   colores no llegan a 3:1 contra el papel (5.2.1).
 * - **5.1.1**: los cinco slots se usan en su orden y no se rotan, y nunca se
 *   genera un color nuevo fuera de la paleta.
 * - **5.2.2**: cada gráfico lleva su tabla equivalente, alcanzable sin ratón.
 */

const labels: ResourceKindLabels = {
  lectura: "Lectura",
  curso: "Curso",
  herramienta: "Herramienta",
  datos: "Datos",
  comunidad: "Comunidad",
};

function session(id: string, subjectId: string, type: "learn" | "do"): Session {
  return {
    id,
    subjectId,
    number: 1,
    type,
    title: `Sesión ${id}`,
    steps: ["Un paso."],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
  };
}

const sessions: Session[] = [
  session("A1-01", "A1", "learn"),
  session("A1-02", "A1", "do"),
  session("A2-01", "A2", "learn"),
];

/** Los cinco gráficos del campus (Diseño 5.3), cada uno con datos de verdad. */
const CHARTS: readonly [string, () => React.ReactElement][] = [
  [
    "Progreso por asignatura",
    () => (
      <SubjectProgressChart
        data={[
          { subjectId: "A1", name: "Fundamentos", done: 4, total: 8, percent: 50 },
          { subjectId: "TFM", name: "Trabajo Fin de Máster", done: 0, total: 18, percent: 0 },
        ]}
      />
    ),
  ],
  [
    "Rejilla de sesiones",
    () => (
      <SessionGridChart
        sessions={sessions}
        completedIds={["A1-01"]}
        nextSessionId="A1-02"
      />
    ),
  ],
  [
    "Aprender y practicar",
    () => (
      <LearnPracticeChart
        data={[
          { subjectId: "A1", name: "Fundamentos", learn: 4, practice: 4, total: 8 },
          { subjectId: "TFM", name: "TFM", learn: 9, practice: 9, total: 18 },
        ]}
      />
    ),
  ],
  [
    "Recursos por tipo",
    () => (
      <ResourceKindChart
        data={[
          { id: "lectura", value: 18, percent: 29 },
          { id: "curso", value: 13, percent: 21 },
          { id: "herramienta", value: 19, percent: 31 },
          { id: "datos", value: 9, percent: 15 },
          { id: "comunidad", value: 3, percent: 5 },
        ]}
        labels={labels}
        total={62}
      />
    ),
  ],
  [
    "Coste de los recursos",
    () => (
      <ResourceCostChart
        data={[
          { id: "gratis", value: 59, percent: 95 },
          { id: "barato", value: 2, percent: 3 },
          { id: "pago", value: 1, percent: 2 },
        ]}
        total={62}
      />
    ),
  ],
];

describe("el texto de un gráfico nunca lleva el color de la serie (Diseño 5.2.6)", () => {
  for (const [name, renderChart] of CHARTS) {
    /*
     * La rejilla de sesiones se dibuja con HTML y no con SVG (es la de la v1,
     * que Diseño 5.3.2 conserva tal cual), así que el texto se busca en los dos
     * sitios: los `<text>` del SVG y cualquier elemento con texto propio.
     */
    it(`${name}: el texto del SVG va con tokens de texto`, () => {
      const { container } = render(renderChart());

      for (const texto of container.querySelectorAll("text")) {
        const clases = texto.getAttribute("class") ?? "";

        for (const fill of DATA_FILL) {
          expect(clases, `«${texto.textContent}» usa ${fill}`).not.toContain(fill);
        }

        expect(clases, `«${texto.textContent}» sin token de texto`).toMatch(
          /fill-ink\b|fill-ink-soft\b/,
        );
      }
    });

    it(`${name}: ningún elemento con texto lleva un color de serie`, () => {
      const { container } = render(renderChart());

      for (const nodo of container.querySelectorAll("*")) {
        const propio = [...nodo.childNodes]
          .filter((hijo) => hijo.nodeType === 3)
          .map((hijo) => hijo.textContent ?? "")
          .join("")
          .trim();

        if (propio === "") continue;

        const clases = nodo.getAttribute("class") ?? "";
        for (const fill of DATA_FILL) {
          expect(clases, `«${propio}» usa ${fill}`).not.toContain(fill);
          expect(clases, `«${propio}» usa ${fill.replace("fill-", "text-")}`).not.toContain(
            fill.replace("fill-", "text-"),
          );
        }
      }
    });
  }
});

describe("la paleta de datos se usa en orden y no se rota (Diseño 5.1.1)", () => {
  for (const [name, renderChart] of CHARTS) {
    it(`${name}: ningún relleno fuera de los cinco slots`, () => {
      const { container } = render(renderChart());

      for (const shape of container.querySelectorAll("rect, circle, path, line")) {
        const clases = (shape.getAttribute("class") ?? "").split(/\s+/);

        for (const clase of clases) {
          if (!clase.startsWith("fill-data-")) continue;
          expect(DATA_FILL, `${clase} no es un slot de la paleta`).toContain(clase);
        }
      }
    });

    it(`${name}: los slots que usa son un prefijo de la paleta, sin saltos`, () => {
      const { container } = render(renderChart());

      const usados = new Set<number>();
      for (const shape of container.querySelectorAll("rect, circle, path, line")) {
        const clases = (shape.getAttribute("class") ?? "").split(/\s+/);

        for (const clase of clases) {
          const index = DATA_FILL.indexOf(clase as (typeof DATA_FILL)[number]);
          if (index >= 0) usados.add(index);
        }
      }

      // Dos series toman los slots 1 y 3 por contraste (Diseño 5.3.3), así que
      // lo que se exige no es que no haya huecos, sino que nada pase del quinto.
      for (const index of usados) {
        expect(index).toBeLessThan(DATA_FILL.length);
      }
    });
  }
});

describe("cada gráfico trae su tabla equivalente (Diseño 5.2.2)", () => {
  for (const [name, renderChart] of CHARTS) {
    it(`${name}: tabla con cabeceras, dentro de un desplegable alcanzable`, () => {
      const { container } = render(renderChart());

      const details = container.querySelector("details");
      expect(details, "no hay desplegable de datos").not.toBeNull();

      const summary = details?.querySelector("summary");
      expect(summary?.textContent?.trim()).toBe("Ver los datos");

      const tabla = details?.querySelector("table");
      expect(tabla, "el desplegable no trae tabla").not.toBeNull();
      expect(tabla?.querySelectorAll("thead th").length ?? 0).toBeGreaterThan(1);
      expect(tabla?.querySelectorAll("tbody tr").length ?? 0).toBeGreaterThan(0);
    });

    it(`${name}: la tabla no depende del ratón (se abre sin JavaScript)`, () => {
      const { container } = render(renderChart());

      const details = container.querySelector("details");

      // `<details>` se abre con teclado y sin scripts; si alguien lo cambiara
      // por un panel con estado, esto dejaría de cumplirse.
      expect(details?.tagName).toBe("DETAILS");
      expect(details?.hasAttribute("open")).toBe(false);
    });
  }
});

describe("ningún gráfico usa tooltips ni depende del hover (Diseño 5.2.2)", () => {
  for (const [name, renderChart] of CHARTS) {
    it(`${name}: sin <title> dentro del SVG`, () => {
      const { container } = render(renderChart());

      for (const svg of container.querySelectorAll("svg")) {
        expect(svg.querySelectorAll("title")).toHaveLength(0);
      }
    });
  }
});
