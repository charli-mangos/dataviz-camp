/**
 * Acceso al contenido del campus y a su progreso.
 *
 * Única puerta de entrada al temario para las vistas (directriz 5.1): los
 * componentes llaman aquí y no leen el JSON ni calculan progreso por su cuenta.
 */

import {
  loadCampusContent,
  type CampusContent,
  type Resource,
  type ResourceKind,
  type ResourceKindLabels,
  type Session,
  type Subject,
} from "@/lib/campus-content";
import {
  completedSet,
  firstPending,
  hoursLeft,
  progressOf,
  type ProgressCount,
} from "@/lib/progress";
import {
  findSession,
  sessionNeighbours,
  type SessionNeighbours,
} from "@/lib/session-navigation";

export type { SessionNeighbours } from "@/lib/session-navigation";

export type {
  CampusContent,
  Resource,
  ResourceCost,
  ResourceKind,
  ResourceKindLabels,
  Session,
  SessionFlag,
  SessionType,
  Subject,
} from "@/lib/campus-content";

/** Se lee y valida una sola vez: el contenido es estático. */
const content: CampusContent = loadCampusContent();

/** Índice de nombres de recurso, también una sola vez. */
const resourceNames: ReadonlyMap<string, string> = new Map(
  content.resources.map((resource) => [resource.id, resource.name]),
);

export function getCampusContent(): CampusContent {
  return content;
}

/**
 * URL de la guía del campus. Sale de la clave `guia` de `content/campus.json`:
 * la navegación la enlaza desde ahí y no desde una constante escrita a mano.
 *
 * El cargador la exige, así que aquí siempre hay una: si faltara en el
 * contenido, el fallo salta al leer el fichero y no en pantalla.
 */
export function getGuideUrl(): string {
  return content.guideUrl;
}

/** Etiqueta visible de un tipo de recurso (`lectura` → `Lectura`). */
export function getResourceKindLabel(kind: ResourceKind): string {
  return content.resourceKindLabels[kind];
}

/**
 * Las cinco etiquetas de tipo de recurso. Para la barra de filtros y las
 * tarjetas de la biblioteca, que las necesitan todas.
 */
export function getResourceKindLabels(): ResourceKindLabels {
  return content.resourceKindLabels;
}

export function getSubjects(): readonly Subject[] {
  return content.subjects;
}

export function getSessions(): readonly Session[] {
  return content.sessions;
}

export function getResources(): readonly Resource[] {
  return content.resources;
}

/** La asignatura con ese código (`A1`…`TFM`), o `null` si no existe. */
export function getSubject(subjectId: string): Subject | null {
  return content.subjects.find((subject) => subject.id === subjectId) ?? null;
}

/**
 * La sesión con ese id (`A1-03`), o `null` si no está en el temario. La
 * pantalla de una sesión la usa para decidir si responde o da 404.
 */
export function getSession(sessionId: string): Session | null {
  return findSession(content.sessions, sessionId);
}

/** La sesión anterior y la siguiente, en el orden del campus. */
export function getSessionNeighbours(sessionId: string): SessionNeighbours {
  return sessionNeighbours(content.sessions, sessionId);
}

/** Las sesiones de una asignatura, en orden de `number`. */
export function getSessionsBySubject(subjectId: string): readonly Session[] {
  return content.sessions
    .filter((session) => session.subjectId === subjectId)
    .sort((a, b) => a.number - b.number);
}

/** Nombre de cada recurso por su id. Para buscar por recurso sin recorrer la lista. */
export function getResourceNames(): ReadonlyMap<string, string> {
  return resourceNames;
}

/** Los recursos de esos ids, en el orden en que llegan. Ignora los desconocidos. */
export function getResourcesByIds(ids: readonly string[]): readonly Resource[] {
  const byId = new Map(content.resources.map((resource) => [resource.id, resource]));

  return ids
    .map((id) => byId.get(id))
    .filter((resource): resource is Resource => resource !== undefined);
}

/** Progreso de una asignatura. Una asignatura desconocida devuelve 0 de 0. */
export function subjectProgress(
  subjectId: string,
  completedIds: readonly string[],
): ProgressCount {
  return progressOf(getSessionsBySubject(subjectId), completedSet(completedIds));
}

export type CampusProgress = ProgressCount & {
  /** Horas pendientes aproximadas, a 2,5 h por sesión. */
  hoursLeft: number;
  deliverablesDone: number;
  deliverablesTotal: number;
};

/** Expediente completo: sesiones, horas pendientes y entregas conseguidas. */
export function campusProgress(completedIds: readonly string[]): CampusProgress {
  const completed = completedSet(completedIds);
  const sessions = progressOf(content.sessions, completed);
  const deliverables = progressOf(getDeliverables(), completed);

  return {
    ...sessions,
    hoursLeft: hoursLeft(sessions.done, sessions.total),
    deliverablesDone: deliverables.done,
    deliverablesTotal: deliverables.total,
  };
}

/** Las entregas del campus: una por asignatura. */
export function getDeliverables(): readonly Session[] {
  return content.sessions.filter((session) => session.flag === "ent");
}

/** Primera sesión no hecha, en el orden del fichero. `null` si no queda ninguna. */
export function nextSession(completedIds: readonly string[]): Session | null {
  return firstPending(content.sessions, completedSet(completedIds));
}
