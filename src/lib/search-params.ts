/**
 * Lectura de los parámetros de la URL, compartida por los filtros del campus.
 *
 * Las dos vistas con filtros (`/sesiones` y `/recursos`) guardan su estado en
 * la URL y lo leen igual: el primer valor del parámetro, y sólo si está entre
 * los que se conocen. Las dos reglas viven aquí para no escribirlas dos veces.
 */

/** Lo que llega en `searchParams`: un valor, varios o ninguno. */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/** Primer valor del parámetro: un `?tipo=do&tipo=learn` se queda en el primero. */
export function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

/** El valor si está entre los permitidos; si no, `null`: lo desconocido se ignora. */
export function paramOption<T extends string>(
  value: string | null,
  allowed: readonly T[],
): T | null {
  return allowed.find((candidate) => candidate === value) ?? null;
}
