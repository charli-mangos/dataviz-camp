/**
 * Contenido del campus: tipos y lectura validada de `content/campus.json`.
 *
 * El JSON es la fuente de verdad del temario (ver `docs/CONTENIDO-CAMPUS.md`) y
 * es estático: vive en el repositorio, no en la base de datos. Se importa con
 * ruta relativa porque está fuera de `src/`, donde apunta el alias `@/`.
 *
 * `resolveJsonModule` tipa el JSON con tipos anchos (`string` en vez de
 * `"learn" | "do"`), así que la lectura se valida en tiempo de ejecución
 * (directriz 5.2) y así se obtienen los tipos literales sin ningún `as`.
 */

import rawCampus from "../../content/campus.json";

export const RESOURCE_COSTS = ["gratis", "barato", "pago"] as const;
export type ResourceCost = (typeof RESOURCE_COSTS)[number];

export const RESOURCE_KINDS = [
  "lectura",
  "curso",
  "herramienta",
  "datos",
  "comunidad",
] as const;
export type ResourceKind = (typeof RESOURCE_KINDS)[number];

export const SESSION_TYPES = ["learn", "do"] as const;
export type SessionType = (typeof SESSION_TYPES)[number];

export const SESSION_FLAGS = ["ent", "hito"] as const;
/** `ent` = entrega de la asignatura, `hito` = hito del TFM. */
export type SessionFlag = (typeof SESSION_FLAGS)[number];

/**
 * Nombre visible de cada tipo de recurso (`Lectura`, `Curso`…). Lo trae el
 * propio contenido para no reescribir las etiquetas en la interfaz.
 */
export type ResourceKindLabels = Readonly<Record<ResourceKind, string>>;

export type Subject = {
  id: string;
  name: string;
  description: string;
  deliverable: string;
};

export type Resource = {
  id: string;
  subjectId: string;
  name: string;
  url: string;
  cost: ResourceCost;
  kind: ResourceKind;
};

export type Session = {
  id: string;
  subjectId: string;
  number: number;
  type: SessionType;
  title: string;
  steps: string[];
  resourceIds: string[];
  activityCode: string | null;
  flag: SessionFlag | null;
  outcome: string | null;
};

export type CampusContent = {
  /**
   * URL de la «guía del máster», el otro artifact de Carlos (clave `guia` del
   * JSON). Obligatoria: si faltara, el enlace de la navegación desaparecería
   * sin que nadie se entere, y el cargador no se calla nada (directriz 5.2).
   */
  guideUrl: string;
  /**
   * Etiquetas de los tipos de recurso (clave `tiposDeRecurso` del JSON).
   * Obligatorias, y las cinco: si faltaran, la biblioteca y la barra de filtros
   * enseñarían el valor crudo del dato (`lectura` en vez de `Lectura`).
   */
  resourceKindLabels: ResourceKindLabels;
  subjects: Subject[];
  resources: Resource[];
  sessions: Session[];
};

function fail(where: string, expected: string): never {
  throw new Error(`content/campus.json: ${where} no es ${expected}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function record(value: unknown, where: string): Record<string, unknown> {
  if (!isRecord(value)) fail(where, "un objeto");
  return value;
}

function list(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value)) fail(where, "una lista");
  return value;
}

function text(value: unknown, where: string): string {
  if (typeof value !== "string") fail(where, "un texto");
  return value;
}

function nullableText(value: unknown, where: string): string | null {
  return value === null ? null : text(value, where);
}

function count(value: unknown, where: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) fail(where, "un número");
  return value;
}

function textList(value: unknown, where: string): string[] {
  return list(value, where).map((item, index) => text(item, `${where}[${index}]`));
}

function literal<T extends string>(
  value: unknown,
  allowed: readonly T[],
  where: string,
): T {
  const found = allowed.find((option) => option === value);
  if (found === undefined) fail(where, `uno de ${allowed.join(" | ")}`);
  return found;
}

function nullableLiteral<T extends string>(
  value: unknown,
  allowed: readonly T[],
  where: string,
): T | null {
  return value === null ? null : literal(value, allowed, where);
}

/**
 * Las cinco etiquetas de tipo de recurso. Se escriben una a una para que el
 * tipo salga de la validación y no de una conversión (directriz 2.1).
 */
function parseResourceKindLabels(value: unknown, where: string): ResourceKindLabels {
  const raw = record(value, where);

  return {
    lectura: text(raw.lectura, `${where}.lectura`),
    curso: text(raw.curso, `${where}.curso`),
    herramienta: text(raw.herramienta, `${where}.herramienta`),
    datos: text(raw.datos, `${where}.datos`),
    comunidad: text(raw.comunidad, `${where}.comunidad`),
  };
}

function parseSubject(value: unknown, where: string): Subject {
  const raw = record(value, where);
  return {
    id: text(raw.id, `${where}.id`),
    name: text(raw.name, `${where}.name`),
    description: text(raw.description, `${where}.description`),
    deliverable: text(raw.deliverable, `${where}.deliverable`),
  };
}

function parseResource(value: unknown, where: string): Resource {
  const raw = record(value, where);
  return {
    id: text(raw.id, `${where}.id`),
    subjectId: text(raw.subjectId, `${where}.subjectId`),
    name: text(raw.name, `${where}.name`),
    url: text(raw.url, `${where}.url`),
    cost: literal(raw.cost, RESOURCE_COSTS, `${where}.cost`),
    kind: literal(raw.kind, RESOURCE_KINDS, `${where}.kind`),
  };
}

function parseSession(value: unknown, where: string): Session {
  const raw = record(value, where);
  return {
    id: text(raw.id, `${where}.id`),
    subjectId: text(raw.subjectId, `${where}.subjectId`),
    number: count(raw.number, `${where}.number`),
    type: literal(raw.type, SESSION_TYPES, `${where}.type`),
    title: text(raw.title, `${where}.title`),
    steps: textList(raw.steps, `${where}.steps`),
    resourceIds: textList(raw.resourceIds, `${where}.resourceIds`),
    activityCode: nullableText(raw.activityCode, `${where}.activityCode`),
    flag: nullableLiteral(raw.flag, SESSION_FLAGS, `${where}.flag`),
    outcome: nullableText(raw.outcome, `${where}.outcome`),
  };
}

/** Valida una estructura cualquiera con la forma del campus. Lanza si no cuadra. */
export function parseCampusContent(value: unknown): CampusContent {
  const raw = record(value, "la raíz");
  return {
    guideUrl: text(raw.guia, "guia"),
    resourceKindLabels: parseResourceKindLabels(raw.tiposDeRecurso, "tiposDeRecurso"),
    subjects: list(raw.subjects, "subjects").map((item, index) =>
      parseSubject(item, `subjects[${index}]`),
    ),
    resources: list(raw.resources, "resources").map((item, index) =>
      parseResource(item, `resources[${index}]`),
    ),
    sessions: list(raw.sessions, "sessions").map((item, index) =>
      parseSession(item, `sessions[${index}]`),
    ),
  };
}

/** El contenido del campus, leído y validado una sola vez. */
export function loadCampusContent(): CampusContent {
  return parseCampusContent(rawCampus);
}
