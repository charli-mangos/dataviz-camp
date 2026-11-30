/**
 * Quién ha entrado.
 *
 * Único sitio que pregunta a Supabase por la sesión (directriz 5.1): las
 * pantallas reciben el resultado y no saben de dónde sale. Nunca lanza por un
 * fallo de red: el campus se puede mirar sin cuenta (`docs/DATOS.md` 4.1), así
 * que si Supabase no responde se enseña igual, sin progreso y con aviso.
 */

import { MissingSupabaseEnvError } from "@/lib/supabase/env";
import { createSupabaseServerClient, type CampusSupabaseClient } from "@/lib/supabase/server";

export type CampusUser = {
  id: string;
  /** Puede faltar si la cuenta se creó por otra vía; la interfaz lo contempla. */
  email: string | null;
};

export type AuthState = {
  /** La persona que ha entrado, o `null` si no hay sesión. */
  user: CampusUser | null;
  /** Supabase no ha respondido: no se sabe quién es, se enseña el campus anónimo. */
  unavailable: boolean;
};

/** Sin cuenta y sin incidencias: lo que ve quien llega de nuevas. */
export const ANONYMOUS: AuthState = { user: null, unavailable: false };

/** Lo poco que mira este módulo de un error de Supabase. */
export type AuthErrorLike = {
  name?: string;
  status?: number;
};

/**
 * ¿El error es una caída (red o servidor) y no un «aquí no hay sesión»?
 *
 * Entrar sin cookie devuelve error también, y eso no es una incidencia: es la
 * visita anónima de toda la vida. Sólo cuenta como caída el fallo de conexión
 * y el 5xx del servidor.
 */
export function isUnavailable(error: AuthErrorLike | null): boolean {
  if (error === null) return false;
  if (error.name === "AuthRetryableFetchError") return true;

  return error.status !== undefined && error.status >= 500;
}

/** Valida lo que devuelve Supabase antes de usarlo (directriz 5.2). */
export function toCampusUser(value: unknown): CampusUser | null {
  if (typeof value !== "object" || value === null) return null;

  const raw: Record<string, unknown> = { ...value };
  const id = raw.id;

  if (typeof id !== "string" || id === "") return null;

  return { id, email: typeof raw.email === "string" ? raw.email : null };
}

/** No se sabe quién ha entrado: el campus se enseña anónimo y con aviso. */
export const UNAVAILABLE: AuthState = { user: null, unavailable: true };

/**
 * El estado de la sesión con un cliente ya creado: así se puede simular.
 *
 * `getUser()` informa de casi todo **devolviendo** un `error`, pero no de todo:
 * en `@supabase/auth-js` 2.119.2, `_getUser` relanza lo que no sea un
 * `AuthError`, y el tiempo de espera del cerrojo que pide antes tampoco lo es.
 * Eso también es «Supabase no responde» (`docs/DATOS.md` 4.1), así que se
 * recoge igual que en `src/proxy.ts` en vez de dejar que tumbe la pantalla.
 */
export async function readAuthState(
  supabase: CampusSupabaseClient,
): Promise<AuthState> {
  try {
    const { data, error } = await supabase.auth.getUser();

    if (error !== null) {
      if (isUnavailable(error)) {
        console.error(
          `auth: Supabase no ha respondido (estado ${error.status ?? "sin estado"})`,
        );
        return UNAVAILABLE;
      }

      return ANONYMOUS;
    }

    return { user: toCampusUser(data.user), unavailable: false };
  } catch (error) {
    console.error("auth: la consulta de la sesión ha fallado", error);
    return UNAVAILABLE;
  }
}

/**
 * El estado de la sesión de esta petición.
 *
 * Preparar el cliente también puede lanzar (las cookies de la petición, por
 * ejemplo), y tampoco por eso se cae el campus. La única excepción que sí sube
 * es la de configuración que falta: eso no se tapa con un aviso, se arregla.
 */
export async function getAuthState(): Promise<AuthState> {
  try {
    const supabase = await createSupabaseServerClient();
    return await readAuthState(supabase);
  } catch (error) {
    if (error instanceof MissingSupabaseEnvError) throw error;

    console.error("auth: no se ha podido preparar la consulta de la sesión", error);
    return UNAVAILABLE;
  }
}
