import { describe, expect, it } from "vitest";

import { DATA_FILL, dataFill } from "@/lib/chart-series";

describe("la paleta de datos (Diseño 5.1)", () => {
  it("tiene cinco slots y ni uno más", () => {
    expect(DATA_FILL).toHaveLength(5);
  });

  it("devuelve el slot en el orden de la paleta, que no se rota (Diseño 5.1.1)", () => {
    expect(dataFill(0)).toBe("fill-data-1");
    expect(dataFill(2)).toBe("fill-data-3");
    expect(dataFill(4)).toBe("fill-data-5");
  });

  it("fuera de los cinco slots vuelve al primero, sin inventar un color", () => {
    expect(dataFill(5)).toBe("fill-data-1");
    expect(dataFill(-1)).toBe("fill-data-1");
  });

  it("todos los rellenos son tokens de la paleta, nunca un color suelto", () => {
    for (const fill of DATA_FILL) {
      expect(fill).toMatch(/^fill-data-[1-5]$/);
    }
  });
});
