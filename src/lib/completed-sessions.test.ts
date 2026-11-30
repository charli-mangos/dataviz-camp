import { afterEach, describe, expect, it, vi } from "vitest";

import { ANONYMOUS } from "@/lib/auth";
import {
  completedIdsFrom,
  getCompletedSessions,
  readCompletedSessions,
} from "@/lib/completed-sessions";
import type { CampusSupabaseClient } from "@/lib/supabase/server";

/**
 * Este fichero lo escribió Testing en el ciclo 2 para `getCompletedSessionIds`,
 * que devolvía la lista vacía porque no había dónde guardar nada —y su propio
 * comentario decía que el ciclo 3 cambiaría esa función por la consulta a
 * Supabase—. Eso es lo que ha pasado: el módulo que prueba ahora lee de la base
 * de datos y es asíncrono, así que los tests se han adaptado al contrato nuevo.
 * Lo que comprobaba entonces —sin cuenta, lista vacía, y nunca `null` ni
 * `undefined`— se mantiene aquí, porque sigue siendo lo que ve quien mira el
 * campus sin cuenta (`docs/DATOS.md` 4.1).
 *
 * Los tests no llaman a Supabase (directriz 6.4): el cliente se simula.
 */

type SelectResult = {
  data: unknown;
  error: { code?: string } | null;
};

/** Cliente simulado: `from(...).select(...).eq(...)` y nada más. */
function clientReturning(result: SelectResult): CampusSupabaseClient {
  return {
    from: () => ({
      select: () => ({
        eq: () => Promise.resolve(result),
      }),
    }),
  } as unknown as CampusSupabaseClient;
}

const USER_ID = "11111111-1111-4111-8111-111111111111";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("completedIdsFrom", () => {
  it("se queda con los ids de las filas", () => {
    expect(completedIdsFrom([{ session_id: "A1-01" }, { session_id: "A2-03" }])).toEqual([
      "A1-01",
      "A2-03",
    ]);
  });

  it("devuelve una lista vacía cuando no hay filas", () => {
    expect(completedIdsFrom([])).toEqual([]);
  });

  it("devuelve siempre una lista, nunca null ni undefined", () => {
    expect(Array.isArray(completedIdsFrom(null))).toBe(true);
    expect(Array.isArray(completedIdsFrom(undefined))).toBe(true);
    expect(Array.isArray(completedIdsFrom("A1-01"))).toBe(true);
  });

  it("tira las filas que no traen un id usable", () => {
    expect(
      completedIdsFrom([
        { session_id: "A1-01" },
        { session_id: "" },
        { session_id: 7 },
        null,
        {},
      ]),
    ).toEqual(["A1-01"]);
  });
});

describe("readCompletedSessions", () => {
  it("devuelve lo que ha marcado la persona", async () => {
    const progress = await readCompletedSessions(
      clientReturning({ data: [{ session_id: "A1-01" }], error: null }),
      USER_ID,
    );

    expect(progress).toEqual({ ids: ["A1-01"], unavailable: false });
  });

  it("devuelve la lista vacía cuando esa persona no ha marcado nada", async () => {
    const progress = await readCompletedSessions(
      clientReturning({ data: [], error: null }),
      USER_ID,
    );

    expect(progress).toEqual({ ids: [], unavailable: false });
  });

  it("no se cae si la consulta falla: avisa y devuelve la lista vacía", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const progress = await readCompletedSessions(
      clientReturning({ data: null, error: { code: "57P01" } }),
      USER_ID,
    );

    expect(progress).toEqual({ ids: [], unavailable: true });
    expect(logged).toHaveBeenCalled();
  });
});

describe("getCompletedSessions", () => {
  /*
   * Estos dos casos no llegan a crear cliente: si lo intentaran, en un test no
   * hay ni cookies de petición ni variables de entorno y la llamada fallaría.
   * Que resuelvan es la prueba de que sin cuenta no se pregunta nada.
   */
  it("sin cuenta todavía no hay ninguna sesión marcada, y no es un error", async () => {
    expect(await getCompletedSessions(ANONYMOUS)).toEqual({
      ids: [],
      unavailable: false,
    });
  });

  it("si no se sabe quién ha entrado porque Supabase no responde, avisa", async () => {
    expect(await getCompletedSessions({ user: null, unavailable: true })).toEqual({
      ids: [],
      unavailable: true,
    });
  });
});
