import { describe, expect, it } from "vitest";

import { getCompletedSessionIds } from "@/lib/completed-sessions";

/**
 * Es el único sitio del que sale la lista de sesiones hechas: el ciclo 3 cambia
 * esta función por la consulta a Supabase y las vistas no se enteran. Mientras
 * no haya cuenta, la lista está vacía y el campus entero sale pendiente.
 */
describe("getCompletedSessionIds", () => {
  it("sin cuenta todavía no hay ninguna sesión marcada", () => {
    expect(getCompletedSessionIds()).toEqual([]);
  });

  it("devuelve siempre una lista, nunca null ni undefined", () => {
    expect(Array.isArray(getCompletedSessionIds())).toBe(true);
  });
});
