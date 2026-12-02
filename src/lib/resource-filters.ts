/**
 * Filtros de la biblioteca de recursos.
 *
 * Mismo patrón que `src/lib/session-filters.ts`: el estado vive en la URL, se
 * lee quedándose sólo con los valores conocidos, se filtra con funciones puras
 * y se vuelve a escribir la URL para los enlaces de la barra. Así la vista
 * sigue siendo de servidor y funciona sin JavaScript.
 */

import {
  RESOURCE_COSTS,
  RESOURCE_KINDS,
  type Resource,
  type ResourceCost,
  type ResourceKind,
} from "@/lib/campus-content";
import {
  firstParam,
  paramOption,
  type RawSearchParams,
} from "@/lib/search-params";

export type ResourceFilters = {
  /** Código de asignatura (`A4`), o `null` para todas. */
  subjectId: string | null;
  kind: ResourceKind | null;
  cost: ResourceCost | null;
};

/** Sin ningún filtro puesto: la biblioteca completa. */
export const NO_RESOURCE_FILTERS: ResourceFilters = {
  subjectId: null,
  kind: null,
  cost: null,
};

/** Nombres de los parámetros en la URL. En español, como el resto. */
export const RESOURCE_FILTER_PARAM = {
  subject: "asignatura",
  kind: "tipo",
  cost: "coste",
} as const;

/**
 * Lee los filtros de la URL. Un valor desconocido (una asignatura que no
 * existe, un tipo inventado) se ignora como si no estuviera.
 */
export function parseResourceFilters(
  params: RawSearchParams,
  subjectIds: readonly string[],
): ResourceFilters {
  return {
    subjectId: paramOption(firstParam(params[RESOURCE_FILTER_PARAM.subject]), subjectIds),
    kind: paramOption(firstParam(params[RESOURCE_FILTER_PARAM.kind]), RESOURCE_KINDS),
    cost: paramOption(firstParam(params[RESOURCE_FILTER_PARAM.cost]), RESOURCE_COSTS),
  };
}

/** ¿Hay algún filtro puesto? Para ofrecer quitarlos cuando no hay resultados. */
export function hasAnyResourceFilter(filters: ResourceFilters): boolean {
  return filters.subjectId !== null || filters.kind !== null || filters.cost !== null;
}

/** La ruta de la biblioteca con estos filtros: `/recursos?asignatura=A4`. */
export function resourcesHref(filters: ResourceFilters): string {
  const params = new URLSearchParams();

  if (filters.subjectId !== null) {
    params.set(RESOURCE_FILTER_PARAM.subject, filters.subjectId);
  }
  if (filters.kind !== null) params.set(RESOURCE_FILTER_PARAM.kind, filters.kind);
  if (filters.cost !== null) params.set(RESOURCE_FILTER_PARAM.cost, filters.cost);

  const query = params.toString();
  return query === "" ? "/recursos" : `/recursos?${query}`;
}

/** Los recursos que pasan todos los filtros, en el orden en que llegan. */
export function filterResources(
  resources: readonly Resource[],
  filters: ResourceFilters,
): readonly Resource[] {
  return resources.filter((resource) => {
    if (filters.subjectId !== null && resource.subjectId !== filters.subjectId) {
      return false;
    }
    if (filters.kind !== null && resource.kind !== filters.kind) return false;
    if (filters.cost !== null && resource.cost !== filters.cost) return false;

    return true;
  });
}
