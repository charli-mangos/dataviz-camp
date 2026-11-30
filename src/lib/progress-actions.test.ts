import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getSessions } from "@/lib/campus";
import { setSessionDone } from "@/lib/progress-actions";
import { MARK, PROGRESS_FIELD, UNMARK } from "@/lib/session-done";

/**
 * Marcar y desmarcar con el cliente simulado (directriz 6.4): no se escribe en
 * Supabase. Lo que se comprueba es qué operación se pide, con qué datos, y que
 * un id que no está en el temario **no llega a la base de datos**.
 *
 * `redirect()` lanza, igual que en producción, así que todos los casos acaban
 * en `rejects` con la ruta de vuelta.
 */
type Write = {
  table: string;
  kind: "insert" | "delete";
  values?: unknown;
  filters: [string, unknown][];
};

const mocks = vi.hoisted(() => ({
  writes: [] as unknown[],
  error: null as { code?: string } | null,
  unavailable: false,
  user: { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" } as
    | { id: string; email: string | null }
    | null,
  redirect: vi.fn((path: string) => {
    throw new Error(`redirect:${path}`);
  }),
  revalidatePath: vi.fn(),
}));

vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: () =>
    Promise.resolve({
      from: (table: string) => ({
        insert: (values: unknown) => {
          mocks.writes.push({ table, kind: "insert", values, filters: [] });
          return Promise.resolve({ error: mocks.error });
        },
        delete: () => {
          const write = { table, kind: "delete", filters: [] as [string, unknown][] };
          mocks.writes.push(write);

          const chain = {
            eq: (column: string, value: unknown) => {
              write.filters.push([column, value]);
              return chain;
            },
            then: (
              resolve: (result: { error: { code?: string } | null }) => unknown,
            ) => resolve({ error: mocks.error }),
          };

          return chain;
        },
      }),
    }),
}));

vi.mock("@/lib/auth", () => ({
  readAuthState: () =>
    Promise.resolve({ user: mocks.user, unavailable: mocks.unavailable }),
}));

function form(sessionId: string, done: string, returnTo = "/sesiones?tipo=do"): FormData {
  const formData = new FormData();
  formData.append(PROGRESS_FIELD.session, sessionId);
  formData.append(PROGRESS_FIELD.done, done);
  formData.append(PROGRESS_FIELD.returnTo, returnTo);
  return formData;
}

function writes(): Write[] {
  return mocks.writes as Write[];
}

const KNOWN = getSessions()[0]?.id ?? "";

beforeEach(() => {
  mocks.writes.length = 0;
  mocks.error = null;
  mocks.unavailable = false;
  mocks.user = { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" };
});

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe("setSessionDone", () => {
  it("marcar es un insert con la persona y la sesión", async () => {
    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow(
      `redirect:/sesiones?tipo=do#${KNOWN}`,
    );

    expect(writes()).toEqual([
      {
        table: "session_progress",
        kind: "insert",
        values: {
          user_id: "11111111-1111-4111-8111-111111111111",
          session_id: KNOWN,
        },
        filters: [],
      },
    ]);
  });

  it("desmarcar es un delete de esa fila, no un update", async () => {
    await expect(setSessionDone(form(KNOWN, UNMARK))).rejects.toThrow("redirect:");

    const [write] = writes();

    expect(write?.kind).toBe("delete");
    expect(write?.filters).toEqual([
      ["user_id", "11111111-1111-4111-8111-111111111111"],
      ["session_id", KNOWN],
    ]);
  });

  it("vuelve a la misma URL con sus filtros y a la misma sesión", async () => {
    await expect(
      setSessionDone(form(KNOWN, MARK, "/sesiones?asignatura=A1&estado=hechas")),
    ).rejects.toThrow(`redirect:/sesiones?asignatura=A1&estado=hechas#${KNOWN}`);
  });

  it("manda repintar el campus después de guardar", async () => {
    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow("redirect:");

    expect(mocks.revalidatePath).toHaveBeenCalledWith("/", "layout");
  });

  it("un id que no está en el temario se rechaza sin escribir nada", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);

    await expect(setSessionDone(form("Z9-99", MARK))).rejects.toThrow(
      "redirect:/sesiones?tipo=do&aviso=progreso",
    );

    expect(writes()).toEqual([]);
    expect(logged).toHaveBeenCalled();
  });

  it("una ruta de vuelta de fuera de la app no se usa", async () => {
    await expect(
      setSessionDone(form(KNOWN, MARK, "https://otro.sitio/robar")),
    ).rejects.toThrow(`redirect:/sesiones#${KNOWN}`);
  });

  it("sin cuenta no escribe: manda a entrar", async () => {
    mocks.user = null;

    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow("redirect:/entrar");

    expect(writes()).toEqual([]);
  });

  /*
   * Con sesión válida y Supabase caído no se sabe quién es, pero mandar a
   * `/entrar` sería mentir sobre el estado de la cuenta: la persona creería que
   * se le ha cerrado la sesión. Se vuelve a la misma URL con el aviso.
   */
  it("si Supabase no responde, vuelve con aviso y no manda a entrar", async () => {
    mocks.unavailable = true;
    mocks.user = null;

    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow(
      `redirect:/sesiones?tipo=do&aviso=progreso#${KNOWN}`,
    );

    expect(mocks.redirect).not.toHaveBeenCalledWith("/entrar");
    expect(writes()).toEqual([]);
  });

  it("si marcar falla, avisa en la vuelta en vez de caerse", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.error = { code: "57P01" };

    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow(
      `redirect:/sesiones?tipo=do&aviso=progreso#${KNOWN}`,
    );

    expect(logged).toHaveBeenCalled();
  });

  it("marcar dos veces la misma sesión no es un error", async () => {
    // Clave primaria compuesta: la segunda vez Postgres devuelve 23505
    // (`docs/DATOS.md` 2.3) y eso significa que ya estaba marcada.
    mocks.error = { code: "23505" };

    await expect(setSessionDone(form(KNOWN, MARK))).rejects.toThrow(
      `redirect:/sesiones?tipo=do#${KNOWN}`,
    );
  });
});
