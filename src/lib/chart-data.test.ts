import { describe, expect, it } from "vitest";

import {
  progressTotals,
  resourceCostData,
  resourceKindData,
  sessionStateCounts,
  splitTotals,
  subjectProgressData,
  subjectSplitData,
} from "@/lib/chart-data";
import type { Resource, Session, Subject } from "@/lib/campus-content";

const subject = (id: string, name: string): Subject => ({
  id,
  name,
  description: "Descripción.",
  deliverable: "Entrega.",
});

const session = (
  id: string,
  subjectId: string,
  type: "learn" | "do",
): Session => ({
  id,
  subjectId,
  number: 1,
  type,
  title: "Sesión",
  steps: [],
  resourceIds: [],
  activityCode: null,
  flag: null,
  outcome: null,
});

const resource = (
  id: string,
  kind: Resource["kind"],
  cost: Resource["cost"],
): Resource => ({
  id,
  subjectId: "A1",
  name: "Recurso",
  url: "https://ejemplo.org/x",
  cost,
  kind,
});

const subjects = [subject("A1", "Fundamentos"), subject("A2", "Análisis")];

const sessions = [
  session("A1-01", "A1", "learn"),
  session("A1-02", "A1", "do"),
  session("A2-01", "A2", "learn"),
  session("A2-02", "A2", "learn"),
  session("A2-03", "A2", "do"),
  session("A2-04", "A2", "do"),
];

describe("subjectProgressData", () => {
  it("cuenta las sesiones hechas de cada asignatura", () => {
    expect(subjectProgressData(subjects, sessions, ["A1-01", "A2-03"])).toEqual([
      { subjectId: "A1", name: "Fundamentos", done: 1, total: 2, percent: 50 },
      { subjectId: "A2", name: "Análisis", done: 1, total: 4, percent: 25 },
    ]);
  });

  it("devuelve todo a cero cuando no hay nada hecho (Diseño 5.3.1)", () => {
    const data = subjectProgressData(subjects, sessions, []);

    expect(data.map((item) => item.done)).toEqual([0, 0]);
    expect(data.map((item) => item.percent)).toEqual([0, 0]);
  });

  it("ignora un id completado que no es de ninguna sesión", () => {
    const data = subjectProgressData(subjects, sessions, ["XX-99"]);

    expect(data.map((item) => item.done)).toEqual([0, 0]);
  });

  it("una asignatura sin sesiones devuelve 0 de 0 y 0%", () => {
    expect(subjectProgressData([subject("A9", "Vacía")], sessions, [])).toEqual([
      { subjectId: "A9", name: "Vacía", done: 0, total: 0, percent: 0 },
    ]);
  });

  it("devuelve la lista vacía sin asignaturas", () => {
    expect(subjectProgressData([], sessions, [])).toEqual([]);
  });
});

describe("progressTotals", () => {
  it("suma las barras y saca el porcentaje del campus", () => {
    expect(progressTotals(subjectProgressData(subjects, sessions, ["A1-01"]))).toEqual({
      done: 1,
      total: 6,
      percent: 17,
    });
  });

  it("devuelve 0% sin barras, en vez de dividir por cero", () => {
    expect(progressTotals([])).toEqual({ done: 0, total: 0, percent: 0 });
  });
});

describe("subjectSplitData", () => {
  it("separa las sesiones de aprender y de practicar de cada asignatura", () => {
    expect(subjectSplitData(subjects, sessions)).toEqual([
      { subjectId: "A1", name: "Fundamentos", learn: 1, practice: 1, total: 2 },
      { subjectId: "A2", name: "Análisis", learn: 2, practice: 2, total: 4 },
    ]);
  });

  it("una asignatura sin sesiones queda a cero en las dos series", () => {
    expect(subjectSplitData([subject("A9", "Vacía")], sessions)).toEqual([
      { subjectId: "A9", name: "Vacía", learn: 0, practice: 0, total: 0 },
    ]);
  });
});

describe("splitTotals", () => {
  it("suma las dos series de todas las asignaturas", () => {
    expect(splitTotals(subjectSplitData(subjects, sessions))).toEqual({
      learn: 3,
      practice: 3,
      total: 6,
    });
  });

  it("devuelve ceros con la lista vacía", () => {
    expect(splitTotals([])).toEqual({ learn: 0, practice: 0, total: 0 });
  });
});

describe("resourceKindData", () => {
  const resources = [
    resource("a", "lectura", "gratis"),
    resource("b", "lectura", "gratis"),
    resource("c", "herramienta", "barato"),
  ];

  it("cuenta los recursos de cada tipo y su parte del total", () => {
    expect(resourceKindData(resources)).toEqual([
      { id: "lectura", value: 2, percent: 67 },
      { id: "curso", value: 0, percent: 0 },
      { id: "herramienta", value: 1, percent: 33 },
      { id: "datos", value: 0, percent: 0 },
      { id: "comunidad", value: 0, percent: 0 },
    ]);
  });

  it("mantiene el orden canónico de los tipos (Diseño 5.1.2)", () => {
    expect(resourceKindData(resources).map((item) => item.id)).toEqual([
      "lectura",
      "curso",
      "herramienta",
      "datos",
      "comunidad",
    ]);
  });

  it("devuelve los cinco tipos a cero con la biblioteca vacía", () => {
    expect(resourceKindData([]).map((item) => item.value)).toEqual([0, 0, 0, 0, 0]);
  });
});

describe("resourceCostData", () => {
  it("cuenta los tres tramos en orden: gratis, barato, de pago", () => {
    const resources = [
      resource("a", "lectura", "gratis"),
      resource("b", "curso", "gratis"),
      resource("c", "curso", "pago"),
    ];

    expect(resourceCostData(resources)).toEqual([
      { id: "gratis", value: 2, percent: 67 },
      { id: "barato", value: 0, percent: 0 },
      { id: "pago", value: 1, percent: 33 },
    ]);
  });

  it("devuelve los tres tramos a cero con la biblioteca vacía", () => {
    expect(resourceCostData([])).toEqual([
      { id: "gratis", value: 0, percent: 0 },
      { id: "barato", value: 0, percent: 0 },
      { id: "pago", value: 0, percent: 0 },
    ]);
  });
});

describe("sessionStateCounts", () => {
  it("cuenta hechas y pendientes de la rejilla", () => {
    expect(sessionStateCounts(sessions, ["A1-01", "A1-02", "A2-01"])).toEqual({
      done: 3,
      pending: 3,
      total: 6,
      percent: 50,
    });
  });

  it("sin progreso están todas pendientes", () => {
    expect(sessionStateCounts(sessions, [])).toEqual({
      done: 0,
      pending: 6,
      total: 6,
      percent: 0,
    });
  });

  it("sin sesiones no hay nada que contar", () => {
    expect(sessionStateCounts([], [])).toEqual({
      done: 0,
      pending: 0,
      total: 0,
      percent: 0,
    });
  });
});
