/**
 * Agrupación del listado de sesiones por asignatura.
 *
 * Módulo puro (directriz 5.5): recibe las asignaturas y las sesiones ya
 * filtradas, y devuelve los grupos en el orden del fichero. Un grupo sin
 * sesiones no se devuelve, así que la vista no pinta huecos vacíos.
 */

import type { Session, Subject } from "@/lib/campus-content";

export type SessionGroup = {
  subject: Subject;
  sessions: readonly Session[];
};

export function groupSessionsBySubject(
  subjects: readonly Subject[],
  sessions: readonly Session[],
): readonly SessionGroup[] {
  const bySubject = new Map<string, Session[]>();

  for (const session of sessions) {
    const group = bySubject.get(session.subjectId);

    if (group === undefined) {
      bySubject.set(session.subjectId, [session]);
    } else {
      group.push(session);
    }
  }

  return subjects
    .map((subject) => ({ subject, sessions: bySubject.get(subject.id) ?? [] }))
    .filter((group) => group.sessions.length > 0);
}
