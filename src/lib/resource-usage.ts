/**
 * Lo que se sabe de un recurso mirando el temario: cuántas sesiones lo usan y
 * de qué sitio es el enlace.
 *
 * Es lógica de dominio, no presentación (directriz 5.5): funciones puras que
 * reciben las sesiones ya cargadas y no leen el JSON ni tocan la base de datos.
 */

import type { Session } from "@/lib/campus-content";

/**
 * Cuántas sesiones usan ese recurso.
 *
 * Se cuentan sesiones, no apariciones: si una sesión repitiera el mismo id en
 * su lista de recursos seguiría contando una vez.
 */
export function countSessionsUsing(
  sessions: readonly Session[],
  resourceId: string,
): number {
  return sessions.filter((session) => session.resourceIds.includes(resourceId)).length;
}

/**
 * Lo mismo para todos los recursos de una vez, en un índice por id.
 *
 * La vista de recursos pinta 62 tarjetas: recorrer las 88 sesiones por cada
 * una serían 5.456 comparaciones, y con el índice es un recorrido y punto. Un
 * recurso que no use ninguna sesión no aparece en el índice: la cuenta se lee
 * con `?? 0`.
 */
export function resourceUsageCounts(
  sessions: readonly Session[],
): ReadonlyMap<string, number> {
  const counts = new Map<string, number>();

  for (const session of sessions) {
    for (const resourceId of new Set(session.resourceIds)) {
      counts.set(resourceId, (counts.get(resourceId) ?? 0) + 1);
    }
  }

  return counts;
}

/**
 * De qué sitio es el enlace: `https://clauswilke.com/dataviz/` →
 * `clauswilke.com`. Se enseña bajo el nombre del recurso para saber a dónde
 * lleva antes de tocarlo, como en el artifact original.
 */
export function resourceDomain(url: string): string {
  return url.replace(/^[a-z]+:\/\//i, "").split("/")[0] ?? "";
}
