/**
 * Filtros del listado de sesiones.
 *
 * El estado de los filtros vive en la URL, así que este módulo hace tres cosas,
 * todas puras y testeables (directriz 5.5):
 *
 * 1. leer los `searchParams` y quedarse sólo con los valores que conoce;
 * 2. filtrar la lista de sesiones con esos valores;
 * 3. volver a escribir la URL para los enlaces de la barra de filtros.
 *
 * Quién lee el contenido del campus es `src/lib/campus.ts`: aquí sólo llega lo
 * que ya está en memoria.
 */

import { SESSION_TYPES, type Session, type SessionType } from "@/lib/campus-content";

export const SESSION_STATUSES = ["pendientes", "hechas"] as const;
export type SessionStatus = (typeof SESSION_STATUSES)[number];

export type SessionFilters = {
  /** Código de asignatura (`A4`), o `null` para todas. */
  subjectId: string | null;
  type: SessionType | null;
  status: SessionStatus | null;
  /** Sólo las sesiones de entrega (`flag === "ent"`). */
  deliverablesOnly: boolean;
  /** Texto de búsqueda, ya recortado. Cadena vacía = sin búsqueda. */
  query: string;
};

/** Sin ningún filtro puesto: el listado completo. */
export const NO_FILTERS: SessionFilters = {
  subjectId: null,
  type: null,
  status: null,
  deliverablesOnly: false,
  query: "",
};

/** Nombres de los parámetros en la URL. En español, como el resto de la interfaz. */
export const FILTER_PARAM = {
  subject: "asignatura",
  type: "tipo",
  status: "estado",
  deliverables: "entregas",
  query: "q",
} as const;

/** Valor del conmutador de entregas en la URL: `?entregas=1`. */
const DELIVERABLES_ON = "1";

/** Lo que llega en `searchParams`: un valor, varios o ninguno. */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/** Primer valor del parámetro: un `?tipo=do&tipo=learn` se queda en el primero. */
function first(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

/** El valor si está entre los permitidos; si no, `null`: lo desconocido se ignora. */
function option<T extends string>(value: string | null, allowed: readonly T[]): T | null {
  return allowed.find((candidate) => candidate === value) ?? null;
}

/**
 * Lee los filtros de la URL. Un valor desconocido (una asignatura que no
 * existe, un tipo inventado) se ignora como si no estuviera.
 */
export function parseSessionFilters(
  params: RawSearchParams,
  subjectIds: readonly string[],
): SessionFilters {
  return {
    subjectId: option(first(params[FILTER_PARAM.subject]), subjectIds),
    type: option(first(params[FILTER_PARAM.type]), SESSION_TYPES),
    status: option(first(params[FILTER_PARAM.status]), SESSION_STATUSES),
    deliverablesOnly: first(params[FILTER_PARAM.deliverables]) === DELIVERABLES_ON,
    query: (first(params[FILTER_PARAM.query]) ?? "").trim(),
  };
}

/** ¿Hay algún filtro puesto? Para ofrecer quitarlos cuando no hay resultados. */
export function hasAnyFilter(filters: SessionFilters): boolean {
  return (
    filters.subjectId !== null ||
    filters.type !== null ||
    filters.status !== null ||
    filters.deliverablesOnly ||
    filters.query !== ""
  );
}

/** La ruta del listado con estos filtros: `/sesiones?asignatura=A4&tipo=do`. */
export function sessionsHref(filters: SessionFilters): string {
  const params = new URLSearchParams();

  if (filters.subjectId !== null) params.set(FILTER_PARAM.subject, filters.subjectId);
  if (filters.type !== null) params.set(FILTER_PARAM.type, filters.type);
  if (filters.status !== null) params.set(FILTER_PARAM.status, filters.status);
  if (filters.deliverablesOnly) params.set(FILTER_PARAM.deliverables, DELIVERABLES_ON);
  if (filters.query !== "") params.set(FILTER_PARAM.query, filters.query);

  const query = params.toString();
  return query === "" ? "/sesiones" : `/sesiones?${query}`;
}

/**
 * Texto comparable: sin mayúsculas y sin acentos, para que «grafico» encuentre
 * «gráfico». Se descompone en NFD y se quitan las marcas diacríticas.
 */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/** Lo que la búsqueda mira: título, pasos, código de actividad y recursos. */
function searchHaystack(
  session: Session,
  resourceNames: ReadonlyMap<string, string>,
): string {
  return normalizeText(
    [
      session.title,
      ...session.steps,
      session.activityCode ?? "",
      ...session.resourceIds.map((id) => resourceNames.get(id) ?? ""),
    ].join(" "),
  );
}

export type SessionFilterContext = {
  /** Ids de las sesiones hechas, para el filtro de estado. */
  completed: ReadonlySet<string>;
  /** Nombre de cada recurso por su id, para buscar por recurso. */
  resourceNames: ReadonlyMap<string, string>;
};

/** Las sesiones que pasan todos los filtros, en el orden en que llegan. */
export function filterSessions(
  sessions: readonly Session[],
  filters: SessionFilters,
  context: SessionFilterContext,
): readonly Session[] {
  const query = normalizeText(filters.query);

  return sessions.filter((session) => {
    if (filters.subjectId !== null && session.subjectId !== filters.subjectId) return false;
    if (filters.type !== null && session.type !== filters.type) return false;
    if (filters.deliverablesOnly && session.flag !== "ent") return false;

    if (filters.status !== null) {
      const done = context.completed.has(session.id);
      if (done !== (filters.status === "hechas")) return false;
    }

    if (query !== "" && !searchHaystack(session, context.resourceNames).includes(query)) {
      return false;
    }

    return true;
  });
}
