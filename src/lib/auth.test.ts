import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getAuthState, isUnavailable, readAuthState, toCampusUser } from "@/lib/auth";
import { MissingSupabaseEnvError, SUPABASE_URL_VAR } from "@/lib/supabase/env";
import type { CampusSupabaseClient } from "@/lib/supabase/server";

/**
 * Los tests no llaman a Supabase (directriz 6.4): el cliente se simula con lo
 * único que mira este módulo, `auth.getUser()`, y la fábrica del cliente —que
 * necesita las cookies de la petición— también.
 */
const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createClient,
}));

type GetUserResult = {
  data: { user: unknown };
  error: { name?: string; status?: number } | null;
};

function clientReturning(result: GetUserResult): CampusSupabaseClient {
  return {
    auth: { getUser: () => Promise.resolve(result) },
  } as unknown as CampusSupabaseClient;
}

const USER = { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" };

beforeEach(() => {
  mocks.createClient.mockReset();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("isUnavailable", () => {
  it("sin error no hay caída", () => {
    expect(isUnavailable(null)).toBe(false);
  });

  it("un fallo de conexión es una caída", () => {
    expect(isUnavailable({ name: "AuthRetryableFetchError" })).toBe(true);
  });

  it("un 5xx del servidor es una caída", () => {
    expect(isUnavailable({ name: "AuthApiError", status: 503 })).toBe(true);
  });

  it("«aquí no hay sesión» no es una caída: es la visita anónima", () => {
    expect(isUnavailable({ name: "AuthSessionMissingError", status: 400 })).toBe(false);
  });
});

describe("toCampusUser", () => {
  it("se queda con el id y el correo", () => {
    expect(toCampusUser(USER)).toEqual({
      id: USER.id,
      email: "alumna@ejemplo.es",
    });
  });

  it("deja el correo en null cuando la cuenta no trae ninguno", () => {
    expect(toCampusUser({ id: USER.id })).toEqual({ id: USER.id, email: null });
  });

  it("devuelve null cuando no hay id", () => {
    expect(toCampusUser({ email: "alumna@ejemplo.es" })).toBeNull();
    expect(toCampusUser({ id: "" })).toBeNull();
  });

  it("devuelve null cuando no llega un objeto", () => {
    expect(toCampusUser(null)).toBeNull();
    expect(toCampusUser("alumna")).toBeNull();
  });
});

describe("readAuthState", () => {
  it("devuelve la persona que ha entrado", async () => {
    const state = await readAuthState(
      clientReturning({ data: { user: USER }, error: null }),
    );

    expect(state).toEqual({
      user: { id: USER.id, email: "alumna@ejemplo.es" },
      unavailable: false,
    });
  });

  it("sin cookie de sesión no hay usuario y tampoco incidencia", async () => {
    const state = await readAuthState(
      clientReturning({
        data: { user: null },
        error: { name: "AuthSessionMissingError", status: 400 },
      }),
    );

    expect(state).toEqual({ user: null, unavailable: false });
  });

  it("marca la incidencia cuando Supabase no responde", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    const state = await readAuthState(
      clientReturning({
        data: { user: null },
        error: { name: "AuthRetryableFetchError" },
      }),
    );

    expect(state).toEqual({ user: null, unavailable: true });
    expect(logged).toHaveBeenCalled();
  });
});

/**
 * Preparar el cliente también puede fallar, y entonces el campus se enseña
 * anónimo con su aviso —menos si lo que falla es la configuración, que sube
 * para que se arregle en vez de buscarla donde no está—.
 */
describe("getAuthState", () => {
  it("devuelve la sesión que lee del cliente de la petición", async () => {
    mocks.createClient.mockResolvedValue(
      clientReturning({ data: { user: USER }, error: null }),
    );

    expect(await getAuthState()).toEqual({
      user: { id: USER.id, email: "alumna@ejemplo.es" },
      unavailable: false,
    });
  });

  it("no se cae si no se puede ni preparar la consulta: avisa", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    mocks.createClient.mockRejectedValue(new TypeError("fetch failed"));

    expect(await getAuthState()).toEqual({ user: null, unavailable: true });
    expect(logged).toHaveBeenCalled();
  });

  it("una variable de entorno que falta sí sube: es configuración, no una caída", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    mocks.createClient.mockRejectedValue(new MissingSupabaseEnvError([SUPABASE_URL_VAR]));

    await expect(getAuthState()).rejects.toBeInstanceOf(MissingSupabaseEnvError);
    await expect(getAuthState()).rejects.toThrow(SUPABASE_URL_VAR);

    // Y no se disimula con el aviso de «no se ha podido cargar el progreso».
    expect(logged).not.toHaveBeenCalled();
  });
});
