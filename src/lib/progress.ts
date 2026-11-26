/**
 * Cálculo de progreso del campus.
 *
 * Módulo puro (sin React, sin acceso a red ni a base de datos) y genérico: sólo
 * necesita elementos con `id` y el conjunto de ids completados, así que sirve
 * igual para las sesiones de una asignatura que para todo el campus
 * (directriz 5.5). Quién lee el contenido es `src/lib/campus.ts`.
 */

/** Cualquier cosa marcable como hecha: una sesión, hoy; otra cosa, mañana. */
export type Completable = { id: string };

export type ProgressCount = {
  done: number;
  total: number;
  /** Porcentaje entero, 0-100. */
  percent: number;
};

/** Cada sesión del campus dura unas 2,5 h (`docs/CONTENIDO-CAMPUS.md`). */
export const SESSION_HOURS = 2.5;

/** Conjunto de ids hechos, para consultar en O(1) sin recorrer la lista. */
export function completedSet(completedIds: readonly string[]): ReadonlySet<string> {
  return new Set(completedIds);
}

/**
 * Porcentaje entero de completado. Un total de 0 devuelve 0: una asignatura sin
 * sesiones no está "completa".
 */
export function percent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((done / total) * 100);
}

/** Horas pendientes aproximadas, redondeadas a la hora. */
export function hoursLeft(done: number, total: number): number {
  const left = Math.max(total - done, 0);
  return Math.round(left * SESSION_HOURS);
}

/** Recuento de hechos sobre el total, con su porcentaje. */
export function progressOf(
  items: readonly Completable[],
  completed: ReadonlySet<string>,
): ProgressCount {
  const done = items.filter((item) => completed.has(item.id)).length;
  return { done, total: items.length, percent: percent(done, items.length) };
}

/** Primer elemento no hecho, en el orden recibido: el "sigue por aquí". */
export function firstPending<T extends Completable>(
  items: readonly T[],
  completed: ReadonlySet<string>,
): T | null {
  return items.find((item) => !completed.has(item.id)) ?? null;
}
