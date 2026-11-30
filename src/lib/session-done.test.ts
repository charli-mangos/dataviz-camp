import { describe, expect, it } from "vitest";

import { getSessions } from "@/lib/campus";
import {
  isKnownSessionId,
  returnPathWithAnchor,
  safeReturnPath,
  SESSIONS_PATH,
  withProgressWarning,
} from "@/lib/session-done";

const SESSIONS = [{ id: "A1-01" }, { id: "A1-02" }];

describe("isKnownSessionId", () => {
  it("acepta un id que está en el temario", () => {
    expect(isKnownSessionId("A1-02", SESSIONS)).toBe(true);
  });

  it("rechaza un id inventado", () => {
    expect(isKnownSessionId("A9-99", SESSIONS)).toBe(false);
  });

  it("rechaza lo que no es un texto", () => {
    expect(isKnownSessionId(null, SESSIONS)).toBe(false);
    expect(isKnownSessionId(7, SESSIONS)).toBe(false);
    expect(isKnownSessionId("", SESSIONS)).toBe(false);
  });

  it("rechaza todo cuando no hay temario que comparar", () => {
    expect(isKnownSessionId("A1-01", [])).toBe(false);
  });

  it("valida contra el temario de verdad del campus", () => {
    const sessions = getSessions();
    const first = sessions[0];

    expect(first).toBeDefined();
    expect(isKnownSessionId(first?.id, sessions)).toBe(true);
    expect(isKnownSessionId("sesion-que-no-existe", sessions)).toBe(false);
  });
});

describe("safeReturnPath", () => {
  it("deja pasar una ruta de la propia app, con sus filtros", () => {
    expect(safeReturnPath("/sesiones?asignatura=A4&tipo=do")).toBe(
      "/sesiones?asignatura=A4&tipo=do",
    );
  });

  it("rechaza una URL de fuera", () => {
    expect(safeReturnPath("https://otro.sitio/robar")).toBe(SESSIONS_PATH);
  });

  it("rechaza las que parecen rutas pero son otro dominio", () => {
    expect(safeReturnPath("//otro.sitio")).toBe(SESSIONS_PATH);
    expect(safeReturnPath("/\\otro.sitio")).toBe(SESSIONS_PATH);
  });

  it("rechaza lo que trae espacios o ancla", () => {
    expect(safeReturnPath("/sesiones#A1-01")).toBe(SESSIONS_PATH);
    expect(safeReturnPath("/sesiones con espacio")).toBe(SESSIONS_PATH);
  });

  it("rechaza lo que no es un texto", () => {
    expect(safeReturnPath(undefined)).toBe(SESSIONS_PATH);
    expect(safeReturnPath(null)).toBe(SESSIONS_PATH);
  });
});

describe("returnPathWithAnchor", () => {
  it("vuelve a la misma sesión", () => {
    expect(returnPathWithAnchor("/sesiones?tipo=do", "A4-07")).toBe(
      "/sesiones?tipo=do#A4-07",
    );
  });
});

describe("withProgressWarning", () => {
  it("añade el aviso a una ruta sin parámetros", () => {
    expect(withProgressWarning("/sesiones")).toBe("/sesiones?aviso=progreso");
  });

  it("lo añade a los parámetros que ya había", () => {
    expect(withProgressWarning("/sesiones?tipo=do")).toBe(
      "/sesiones?tipo=do&aviso=progreso",
    );
  });
});
