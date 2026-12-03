/**
 * Moverse de una sesión a otra: buscar una por su id y saber cuál va antes y
 * cuál va después.
 *
 * Es lógica de dominio, pura y testeable (directriz 5.5): recibe las sesiones
 * ya cargadas y no lee el JSON ni toca la base de datos. El orden es el del
 * contenido del campus, que es el del temario; no se reordena aquí.
 */

import type { Session } from "@/lib/campus-content";

/** La sesión anterior y la siguiente. `null` en los extremos del campus. */
export type SessionNeighbours = {
  previous: Session | null;
  next: Session | null;
};

/** Una sesión que no está en el temario no tiene vecinas. */
export const NO_NEIGHBOURS: SessionNeighbours = { previous: null, next: null };

/** La sesión con ese id, o `null` si no está en la lista. */
export function findSession(
  sessions: readonly Session[],
  sessionId: string,
): Session | null {
  return sessions.find((session) => session.id === sessionId) ?? null;
}

/**
 * La anterior y la siguiente en el orden en que llegan las sesiones.
 *
 * La primera sesión del campus no tiene anterior y la última no tiene
 * siguiente: ahí va `null` y la pantalla no pinta ese enlace.
 */
export function sessionNeighbours(
  sessions: readonly Session[],
  sessionId: string,
): SessionNeighbours {
  const index = sessions.findIndex((session) => session.id === sessionId);

  if (index === -1) return NO_NEIGHBOURS;

  return {
    previous: sessions[index - 1] ?? null,
    next: sessions[index + 1] ?? null,
  };
}
