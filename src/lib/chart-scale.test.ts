import { describe, expect, it } from "vitest";

import { SEGMENT_GAP, barLength, maxValue, stackSegments } from "@/lib/chart-scale";

describe("maxValue", () => {
  it("devuelve el valor más alto de la serie", () => {
    expect(maxValue([8, 12, 18, 4])).toBe(18);
  });

  it("devuelve 0 con la serie vacía", () => {
    expect(maxValue([])).toBe(0);
  });

  it("devuelve 0 cuando todos los valores son 0", () => {
    expect(maxValue([0, 0, 0])).toBe(0);
  });
});

describe("barLength", () => {
  it("el valor máximo ocupa el hueco entero", () => {
    expect(barLength(18, 18, 192)).toBe(192);
  });

  it("la mitad del máximo ocupa la mitad del hueco", () => {
    expect(barLength(9, 18, 192)).toBe(96);
  });

  it("devuelve 0 cuando el valor es 0", () => {
    expect(barLength(0, 18, 192)).toBe(0);
  });

  it("devuelve 0 cuando el máximo es 0, en vez de dividir por cero", () => {
    expect(barLength(0, 0, 192)).toBe(0);
  });

  it("devuelve 0 con un hueco de 0", () => {
    expect(barLength(5, 18, 0)).toBe(0);
  });

  it("trata un valor negativo como 0", () => {
    expect(barLength(-5, 18, 192)).toBe(0);
  });
});

describe("stackSegments", () => {
  it("reparte el hueco entre los tramos y deja 2 px entre ellos (Diseño 5.2.4)", () => {
    const [learn, practice] = stackSegments([7, 7], 102);

    expect(learn).toEqual({ offset: 0, length: 50 });
    expect(practice).toEqual({ offset: 52, length: 50 });
  });

  it("la barra mide el hueco pedido, huecos incluidos", () => {
    const segments = stackSegments([59, 2, 1], 400);
    const last = segments[segments.length - 1];

    expect(last).not.toBeUndefined();
    expect((last?.offset ?? 0) + (last?.length ?? 0)).toBeCloseTo(400);
  });

  it("descuenta un hueco por cada frontera entre tramos con valor", () => {
    const segments = stackSegments([1, 1, 1], 100);
    const total = segments.reduce((sum, segment) => sum + segment.length, 0);

    expect(total).toBeCloseTo(100 - 2 * SEGMENT_GAP);
  });

  it("un tramo que vale 0 no deja hueco ni ocupa sitio", () => {
    const [first, empty, last] = stackSegments([5, 0, 5], 100);
    const afterFirst = (first?.length ?? 0) + SEGMENT_GAP;

    // Con dos tramos con valor sólo hay una frontera: 100 - 2 px de hueco.
    expect(first?.length).toBeCloseTo(49);
    expect(empty).toEqual({ offset: afterFirst, length: 0 });
    expect(last?.offset).toBe(afterFirst);
  });

  it("devuelve todos los tramos a cero cuando no hay nada que repartir", () => {
    expect(stackSegments([0, 0, 0], 400)).toEqual([
      { offset: 0, length: 0 },
      { offset: 0, length: 0 },
      { offset: 0, length: 0 },
    ]);
  });

  it("devuelve la lista vacía sin tramos", () => {
    expect(stackSegments([], 400)).toEqual([]);
  });
});
