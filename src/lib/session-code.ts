/**
 * Códigos numerados del campus (Diseño 1.4): los números van en monoespaciada y
 * siempre con cero delante (`07`, no `7`).
 */

import type { Session } from "@/lib/campus-content";

/** Número de sesión dentro de su asignatura, con dos cifras: `07`. */
export function sessionNumber(session: Pick<Session, "number">): string {
  return String(session.number).padStart(2, "0");
}

/** Código visible de una sesión: `A1 · 01`. */
export function sessionCode(session: Pick<Session, "subjectId" | "number">): string {
  return `${session.subjectId} · ${sessionNumber(session)}`;
}
