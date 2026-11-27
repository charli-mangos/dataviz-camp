/**
 * Las sesiones que una persona tiene marcadas como hechas.
 *
 * Es lo único del campus que es de cada usuario, así que vivirá en Supabase
 * ligado a la cuenta (`docs/CONTENIDO-CAMPUS.md`). Hasta que haya cuenta —
 * ciclo 3 — no hay dónde guardarlo y el progreso se calcula con la lista vacía.
 *
 * Está aquí, en un único sitio, para que cablear Supabase sea cambiar esta
 * función y nada más: las vistas no saben de dónde sale la lista.
 */
export function getCompletedSessionIds(): readonly string[] {
  return [];
}
