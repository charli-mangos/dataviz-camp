/**
 * Las sesiones que una persona tiene marcadas como hechas.
 *
 * Es lo único del campus que es de cada usuario, así que vive en Supabase
 * ligado a la cuenta (`docs/DATOS.md` 1). Sigue siendo el único sitio del que
 * sale la lista: las vistas la reciben y no saben de dónde viene.
 *
 * Dos reglas que vienen de la especificación:
 *
 * - **Sin cuenta, lista vacía** (`docs/DATOS.md` 4.1): el temario se mira sin
 *   entrar, sólo que sin progreso. No es un error.
 * - **Si Supabase no responde, lista vacía y aviso**: un campus que no se
 *   puede leer porque la base de datos duerme no se cae; se enseña entero y se
 *   avisa de que el progreso no ha podido cargarse.
 */

import type { AuthState } from "@/lib/auth";
import { SESSION_PROGRESS_TABLE } from "@/lib/supabase/database";
import { MissingSupabaseEnvError } from "@/lib/supabase/env";
import {
  createSupabaseServerClient,
  type CampusSupabaseClient,
} from "@/lib/supabase/server";

export type CompletedSessions = {
  /** Ids de las sesiones hechas, tal como están en `content/campus.json`. */
  ids: readonly string[];
  /** No se ha podido leer el progreso (proyecto pausado, red caída). */
  unavailable: boolean;
};

/** Nada marcado y sin incidencias: lo que ve quien no ha entrado. */
export const NO_COMPLETED_SESSIONS: CompletedSessions = { ids: [], unavailable: false };

/**
 * Se queda con los `session_id` de las filas que devuelve Supabase y tira lo
 * que no sea un texto (directriz 5.2): la columna es `text` y sin clave ajena,
 * así que lo que llega se comprueba antes de contar nada con él.
 */
export function completedIdsFrom(rows: unknown): readonly string[] {
  if (!Array.isArray(rows)) return [];

  const ids: string[] = [];

  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;

    const sessionId: unknown = { ...row }.session_id;
    if (typeof sessionId === "string" && sessionId !== "") ids.push(sessionId);
  }

  return ids;
}

/** No se ha podido leer el progreso: el campus se enseña igual, con aviso. */
export const PROGRESS_UNAVAILABLE: CompletedSessions = { ids: [], unavailable: true };

/**
 * La consulta, con un cliente ya creado: así se puede simular en los tests.
 *
 * Un fallo de la base de datos llega **devuelto** en `error`, pero la llamada
 * también puede lanzar (la red se corta a mitad, el cliente no llega a hablar).
 * Para quien mira la pantalla las dos cosas son la misma, así que se tratan
 * igual —lista vacía y aviso— y nunca sube una excepción a la vista.
 */
export async function readCompletedSessions(
  supabase: CampusSupabaseClient,
  userId: string,
): Promise<CompletedSessions> {
  try {
    // El filtro por usuario lo garantiza RLS (`auth.uid() = user_id`), pero se
    // escribe igual: la política protege, la consulta explica.
    const { data, error } = await supabase
      .from(SESSION_PROGRESS_TABLE)
      .select("session_id")
      .eq("user_id", userId);

    if (error !== null) {
      console.error(`progreso: no se ha podido leer (código ${error.code ?? "sin código"})`);
      return PROGRESS_UNAVAILABLE;
    }

    return { ids: completedIdsFrom(data), unavailable: false };
  } catch (error) {
    console.error("progreso: la consulta ha fallado", error);
    return PROGRESS_UNAVAILABLE;
  }
}

/**
 * El progreso de quien ha entrado en esta petición.
 *
 * Preparar el cliente puede lanzar igual que en `getAuthState`, y con la misma
 * excepción: la configuración que falta sí sube, para que se arregle.
 */
export async function getCompletedSessions(auth: AuthState): Promise<CompletedSessions> {
  if (auth.unavailable) return PROGRESS_UNAVAILABLE;
  if (auth.user === null) return NO_COMPLETED_SESSIONS;

  try {
    const supabase = await createSupabaseServerClient();
    return await readCompletedSessions(supabase, auth.user.id);
  } catch (error) {
    if (error instanceof MissingSupabaseEnvError) throw error;

    console.error("progreso: no se ha podido preparar la consulta", error);
    return PROGRESS_UNAVAILABLE;
  }
}
