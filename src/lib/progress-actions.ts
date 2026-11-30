"use server";

/**
 * Marcar y desmarcar una sesión.
 *
 * Marcar es un `insert` y desmarcar un `delete`: no hay `update` ni política
 * de `update` en la tabla (`docs/DATOS.md` 2.1). La clave primaria compuesta
 * evita duplicados, así que marcar dos veces no crea dos filas.
 *
 * Es la Server Action de un `<form>` por sesión, así que funciona sin
 * JavaScript: se envía, se guarda y se vuelve a la misma URL —con sus filtros—
 * y a la misma sesión por su ancla.
 */

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { readAuthState } from "@/lib/auth";
import { getSessions } from "@/lib/campus";
import {
  isKnownSessionId,
  MARK,
  PROGRESS_FIELD,
  returnPathWithAnchor,
  safeReturnPath,
  withProgressWarning,
} from "@/lib/session-done";
import { SESSION_PROGRESS_TABLE } from "@/lib/supabase/database";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Código de Postgres de «esa fila ya existe»: la sesión ya estaba marcada. */
const ALREADY_THERE = "23505";

export async function setSessionDone(formData: FormData): Promise<void> {
  const sessionId = formData.get(PROGRESS_FIELD.session);
  const shouldBeDone = formData.get(PROGRESS_FIELD.done) === MARK;
  const back = safeReturnPath(formData.get(PROGRESS_FIELD.returnTo));

  // Un id que no está en el temario no se escribe: se rechaza (directriz 5.2).
  if (!isKnownSessionId(sessionId, getSessions())) {
    console.error("progreso: se ha pedido marcar una sesión que no está en el temario");
    redirect(withProgressWarning(back));
  }

  const supabase = await createSupabaseServerClient();
  const { user, unavailable } = await readAuthState(supabase);

  /*
   * Hay tres casos y se distinguen a propósito:
   *
   * - Supabase no responde: no se sabe quién es, pero decir «entra» sería
   *   mentir sobre el estado de la cuenta —la persona creería que se le ha
   *   cerrado la sesión—, así que se vuelve a la misma URL con el aviso.
   * - No hay cuenta: ahí sí, a `/entrar`. La casilla no se pinta sin sesión,
   *   pero la acción se puede llamar por `POST` a pelo, así que se comprueba.
   * - Hay cuenta y todo va bien: se guarda.
   */
  if (unavailable) {
    redirect(returnPathWithAnchor(withProgressWarning(back), sessionId));
  }

  if (user === null) redirect("/entrar");

  const { error } = shouldBeDone
    ? await supabase
        .from(SESSION_PROGRESS_TABLE)
        .insert({ user_id: user.id, session_id: sessionId })
    : await supabase
        .from(SESSION_PROGRESS_TABLE)
        .delete()
        .eq("user_id", user.id)
        .eq("session_id", sessionId);

  if (error !== null && error.code !== ALREADY_THERE) {
    console.error(`progreso: no se ha podido guardar (código ${error.code ?? "sin código"})`);
    redirect(returnPathWithAnchor(withProgressWarning(back), sessionId));
  }

  revalidatePath("/", "layout");
  redirect(returnPathWithAnchor(back, sessionId));
}
