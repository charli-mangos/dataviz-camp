import { describe, expect, it } from "vitest";

import { firstParam, paramOption } from "@/lib/search-params";

describe("firstParam", () => {
  it("devuelve el valor cuando llega uno solo", () => {
    expect(firstParam("A4")).toBe("A4");
  });

  it("se queda con el primero cuando llega repetido", () => {
    expect(firstParam(["do", "learn"])).toBe("do");
  });

  it("devuelve null cuando el parámetro no está", () => {
    expect(firstParam(undefined)).toBeNull();
  });

  it("devuelve null cuando llega una lista vacía", () => {
    expect(firstParam([])).toBeNull();
  });

  it("respeta la cadena vacía, que es un valor", () => {
    expect(firstParam("")).toBe("");
  });
});

describe("paramOption", () => {
  const ALLOWED = ["gratis", "barato", "pago"] as const;

  it("acepta un valor de la lista", () => {
    expect(paramOption("barato", ALLOWED)).toBe("barato");
  });

  it("ignora un valor que no está en la lista", () => {
    expect(paramOption("caro", ALLOWED)).toBeNull();
  });

  it("ignora la falta de valor", () => {
    expect(paramOption(null, ALLOWED)).toBeNull();
  });

  it("sin valores permitidos no acepta ninguno", () => {
    expect(paramOption("gratis", [])).toBeNull();
  });
});
