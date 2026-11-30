import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { AuthState } from "@/lib/auth";
import { getCompletedSessions, readCompletedSessions } from "@/lib/completed-sessions";
import { MissingSupabaseEnvError, SUPABASE_KEY_VAR } from "@/lib/supabase/env";
import type { CampusSupabaseClient } from "@/lib/supabase/server";

/**
 * La otra mitad de la promesa de `docs/DATOS.md` 4.1: si Supabase no responde,
 * el campus se ve igual, sin progreso y con aviso.
 *
 * `src/lib/completed-sessions.test.ts` cubre lo que la consulta **devuelve**;
 * esto cubre lo que **lanza**, que es el camino que se tapó tras el fallo F1 de
 * la primera vuelta: un `fetch` que revienta a mitad o un cliente que no se
 * puede ni preparar no pueden tumbar la pantalla. Va en un fichero aparte para
 * no meter mocks de módulo en el otro, que a propósito no tiene ninguno.
 *
 * Los tests no llaman a Supabase (directriz 6.4).
 */
const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createClient,
}));

const USER_ID = "11111111-1111-4111-8111-111111111111";

const SIGNED_IN: AuthState = {
  user: { id: USER_ID, email: "alumna@ejemplo.es" },
  unavailable: false,
};

/** Cliente cuyo `select` no devuelve un error: lo lanza. */
function clientThatThrows(error: unknown): CampusSupabaseClient {
  return {
    from: () => ({
      select: () => ({
        eq: () => Promise.reject(error),
      }),
    }),
  } as unknown as CampusSupabaseClient;
}

function clientWithRows(ids: string[]): CampusSupabaseClient {
  return {
    from: () => ({
      select: () => ({
        eq: () =>
          Promise.resolve({
            data: ids.map((id) => ({ session_id: id })),
            error: null,
          }),
      }),
    }),
  } as unknown as CampusSupabaseClient;
}

beforeEach(() => {
  mocks.createClient.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("readCompletedSessions cuando la consulta lanza", () => {
  it("devuelve la lista vacía con aviso en vez de reventar", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(
      readCompletedSessions(clientThatThrows(new TypeError("fetch failed")), USER_ID),
    ).resolves.toEqual({ ids: [], unavailable: true });

    expect(logged).toHaveBeenCalled();
  });
});

describe("getCompletedSessions cuando no se puede ni preparar la consulta", () => {
  it("lee el progreso con el cliente de la petición", async () => {
    mocks.createClient.mockResolvedValue(clientWithRows(["A1-01"]));

    expect(await getCompletedSessions(SIGNED_IN)).toEqual({
      ids: ["A1-01"],
      unavailable: false,
    });
  });

  it("devuelve la lista vacía con aviso si crear el cliente lanza", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    mocks.createClient.mockRejectedValue(new Error("no hay cookies de petición"));

    expect(await getCompletedSessions(SIGNED_IN)).toEqual({
      ids: [],
      unavailable: true,
    });
    expect(logged).toHaveBeenCalled();
  });

  it("una variable de entorno que falta sí sube: es configuración, no una caída", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    mocks.createClient.mockRejectedValue(new MissingSupabaseEnvError([SUPABASE_KEY_VAR]));

    await expect(getCompletedSessions(SIGNED_IN)).rejects.toBeInstanceOf(
      MissingSupabaseEnvError,
    );
    await expect(getCompletedSessions(SIGNED_IN)).rejects.toThrow(SUPABASE_KEY_VAR);

    expect(logged).not.toHaveBeenCalled();
  });
});
