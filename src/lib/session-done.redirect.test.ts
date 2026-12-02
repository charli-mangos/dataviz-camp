// Agente Testing · no modificar sin autorización del Orquestador.
import { describe, expect, it } from "vitest";

import {
  returnPathWithAnchor,
  safeReturnPath,
  SESSIONS_PATH,
  withProgressWarning,
} from "@/lib/session-done";

/**
 * Endurecimiento del filtro de la ruta de vuelta.
 *
 * `safeReturnPath` es la única entrada de la casilla que viaja en el
 * formulario y acaba en un `redirect()`, así que es la superficie por donde se
 * intentaría una redirección abierta. `session-done.test.ts` cubre los casos
 * corrientes; aquí van los retorcidos, para que el filtro no se relaje sin que
 * salte un test.
 */
describe("safeReturnPath frente a redirecciones abiertas", () => {
  const FUERA = [
    "https://otro.sitio/robar",
    "http://otro.sitio",
    "HTTPS://OTRO.SITIO",
    "//otro.sitio/robar",
    "///otro.sitio",
    "/\\otro.sitio",
    "/\\/otro.sitio",
    "\\\\otro.sitio",
    "javascript:alert(1)",
    "data:text/html,<script></script>",
    "mailto:alguien@ejemplo.es",
  ];

  for (const candidate of FUERA) {
    it(`no sale del campus con ${JSON.stringify(candidate)}`, () => {
      expect(safeReturnPath(candidate)).toBe(SESSIONS_PATH);
    });
  }

  const CON_CONTROL = [
    "/sesiones\nLocation: https://otro.sitio",
    "/sesiones\r\nSet-Cookie: robada=1",
    "/sesiones\totra",
    "\t/\\otro.sitio",
    " //otro.sitio",
  ];

  for (const candidate of CON_CONTROL) {
    it(`rechaza los caracteres de control de ${JSON.stringify(candidate)}`, () => {
      expect(safeReturnPath(candidate)).toBe(SESSIONS_PATH);
    });
  }

  it("rechaza lo que no es un texto, venga como venga", () => {
    for (const candidate of [undefined, null, 7, {}, [], true]) {
      expect(safeReturnPath(candidate)).toBe(SESSIONS_PATH);
    }
  });

  it("deja pasar las rutas del campus con sus filtros", () => {
    for (const candidate of [
      "/sesiones",
      "/sesiones?asignatura=A4",
      "/sesiones?asignatura=A4&tipo=do&estado=pendientes&entregas=1",
      "/sesiones?q=mapa+editorial",
      "/",
    ]) {
      expect(safeReturnPath(candidate)).toBe(candidate);
    }
  });

  it("lo que devuelve siempre empieza por una sola barra", () => {
    for (const candidate of [...FUERA, ...CON_CONTROL, "/sesiones?tipo=do"]) {
      const path = safeReturnPath(candidate);

      expect(path.startsWith("/")).toBe(true);
      expect(path.startsWith("//")).toBe(false);
      expect(path.startsWith("/\\")).toBe(false);
    }
  });
});

describe("la vuelta que se construye sobre esa ruta", () => {
  it("el ancla se añade a una ruta ya filtrada, no a lo que llegó", () => {
    const back = safeReturnPath("//otro.sitio");

    expect(returnPathWithAnchor(back, "A1-01")).toBe("/sesiones#A1-01");
  });

  it("el aviso se añade como parámetro, sin romper los filtros que ya hubiera", () => {
    expect(withProgressWarning("/sesiones")).toBe("/sesiones?aviso=progreso");
    expect(withProgressWarning("/sesiones?tipo=do")).toBe(
      "/sesiones?tipo=do&aviso=progreso",
    );
  });

  it("aviso y ancla juntos dejan el ancla al final, que es donde vale", () => {
    const path = returnPathWithAnchor(withProgressWarning("/sesiones?tipo=do"), "A4-07");

    expect(path).toBe("/sesiones?tipo=do&aviso=progreso#A4-07");
    expect(path.indexOf("#")).toBeGreaterThan(path.indexOf("aviso=progreso"));
  });
});
