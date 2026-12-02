// Agente Testing · no modificar sin autorización del Orquestador.
import { describe, expect, it, vi } from "vitest";

import { readAuthState } from "@/lib/auth";
import type { CampusSupabaseClient } from "@/lib/supabase/server";

/**
 * La promesa de `docs/DATOS.md` 4.1 y del criterio 4 del ciclo 3: si Supabase
 * no responde, **el campus se ve igual**, sin progreso y con aviso. Nunca una
 * pantalla rota.
 *
 * `readAuthState` mira el `error` que devuelve `getUser()`, que es como
 * supabase-js informa de casi todo. Esta prueba cubre el otro camino: que la
 * llamada **lance**. `proxy.ts` sí se protege de eso con un `try/catch`; aquí
 * se comprueba si la lectura de la sesión aguanta lo mismo.
 */
function clientThatThrows(error: unknown): CampusSupabaseClient {
  return {
    auth: {
      getUser: () => Promise.reject(error),
    },
  } as unknown as CampusSupabaseClient;
}

function clientReturning(result: {
  data: { user: unknown };
  error: { name?: string; status?: number } | null;
}): CampusSupabaseClient {
  return {
    auth: { getUser: () => Promise.resolve(result) },
  } as unknown as CampusSupabaseClient;
}

describe("readAuthState cuando Supabase no responde", () => {
  it("trata como caída el error de red que devuelve supabase-js", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const state = await readAuthState(
      clientReturning({ data: { user: null }, error: { name: "AuthRetryableFetchError" } }),
    );

    expect(state).toEqual({ user: null, unavailable: true });
    expect(logged).toHaveBeenCalled();

    logged.mockRestore();
  });

  it("trata como caída un 5xx del servidor", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const state = await readAuthState(
      clientReturning({ data: { user: null }, error: { status: 503 } }),
    );

    expect(state).toEqual({ user: null, unavailable: true });

    logged.mockRestore();
  });

  it("no confunde «aquí no hay sesión» con una caída", async () => {
    const state = await readAuthState(
      clientReturning({
        data: { user: null },
        error: { name: "AuthSessionMissingError", status: 400 },
      }),
    );

    expect(state).toEqual({ user: null, unavailable: false });
  });

  it("no revienta si la llamada lanza en vez de devolver error", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(
      readAuthState(clientThatThrows(new TypeError("fetch failed"))),
    ).resolves.toEqual({ user: null, unavailable: true });

    logged.mockRestore();
  });
});
