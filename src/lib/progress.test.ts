import { describe, expect, it } from "vitest";

import {
  completedSet,
  firstPending,
  hoursLeft,
  percent,
  progressOf,
  SESSION_HOURS,
} from "@/lib/progress";

const items = (...ids: string[]) => ids.map((id) => ({ id }));

describe("percent", () => {
  it("devuelve 0 cuando no hay nada que contar", () => {
    expect(percent(0, 0)).toBe(0);
  });

  it("devuelve 100 cuando está todo hecho", () => {
    expect(percent(14, 14)).toBe(100);
  });

  it("redondea al entero más cercano", () => {
    expect(percent(1, 3)).toBe(33);
  });
});

describe("hoursLeft", () => {
  it("cuenta 2,5 h por sesión pendiente", () => {
    expect(SESSION_HOURS).toBe(2.5);
    expect(hoursLeft(0, 88)).toBe(220);
  });

  it("devuelve 0 cuando no queda nada pendiente", () => {
    expect(hoursLeft(88, 88)).toBe(0);
  });

  it("redondea las medias horas", () => {
    expect(hoursLeft(0, 1)).toBe(3);
  });
});

describe("progressOf", () => {
  it("devuelve 0 de 0 con una lista vacía", () => {
    expect(progressOf([], completedSet([]))).toEqual({
      done: 0,
      total: 0,
      percent: 0,
    });
  });

  it("cuenta sólo los elementos de la lista", () => {
    expect(progressOf(items("a", "b"), completedSet(["a", "z"]))).toEqual({
      done: 1,
      total: 2,
      percent: 50,
    });
  });
});

describe("firstPending", () => {
  it("devuelve el primer elemento no hecho, en el orden recibido", () => {
    expect(firstPending(items("a", "b", "c"), completedSet(["a"]))?.id).toBe("b");
  });

  it("devuelve null cuando no queda nada pendiente", () => {
    expect(firstPending(items("a"), completedSet(["a"]))).toBeNull();
  });

  it("devuelve null con una lista vacía", () => {
    expect(firstPending([], completedSet([]))).toBeNull();
  });
});
