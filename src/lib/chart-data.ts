/**
 * Las cifras de los cinco gráficos del campus (Diseño 5.3).
 *
 * Funciones puras que reciben el contenido ya cargado y el progreso de la
 * persona: no leen el JSON, no tocan la base de datos y no sabe nada de SVG
 * (directriz 5.5). Ningún gráfico inventa datos ni rellena huecos
 * (Diseño 5.3.1): con la lista vacía todo sale a cero.
 */

import {
  RESOURCE_COSTS,
  RESOURCE_KINDS,
  type Resource,
  type ResourceCost,
  type ResourceKind,
  type Session,
  type Subject,
} from "@/lib/campus-content";
import { completedSet, percent, progressOf } from "@/lib/progress";

/** Una barra del gráfico de progreso por asignatura (Diseño 5.3.1). */
export type SubjectProgressDatum = {
  subjectId: string;
  name: string;
  done: number;
  total: number;
  /** Porcentaje entero, 0-100. */
  percent: number;
};

/** Progreso de cada asignatura, en el orden en que llegan las asignaturas. */
export function subjectProgressData(
  subjects: readonly Subject[],
  sessions: readonly Session[],
  completedIds: readonly string[],
): readonly SubjectProgressDatum[] {
  const completed = completedSet(completedIds);

  return subjects.map((subject) => {
    const own = sessions.filter((session) => session.subjectId === subject.id);
    const count = progressOf(own, completed);

    return {
      subjectId: subject.id,
      name: subject.name,
      done: count.done,
      total: count.total,
      percent: count.percent,
    };
  });
}

/** Los totales del campus que salen de las barras, para el `aria-label`. */
export function progressTotals(
  data: readonly SubjectProgressDatum[],
): { done: number; total: number; percent: number } {
  const done = data.reduce((sum, item) => sum + item.done, 0);
  const total = data.reduce((sum, item) => sum + item.total, 0);

  return { done, total, percent: percent(done, total) };
}

/** Una barra apilada del gráfico de aprender y practicar (Diseño 5.3.3). */
export type SubjectSplitDatum = {
  subjectId: string;
  name: string;
  learn: number;
  practice: number;
  total: number;
};

/** Cuántas sesiones de aprender y de practicar tiene cada asignatura. */
export function subjectSplitData(
  subjects: readonly Subject[],
  sessions: readonly Session[],
): readonly SubjectSplitDatum[] {
  return subjects.map((subject) => {
    const own = sessions.filter((session) => session.subjectId === subject.id);
    const learn = own.filter((session) => session.type === "learn").length;

    return {
      subjectId: subject.id,
      name: subject.name,
      learn,
      practice: own.length - learn,
      total: own.length,
    };
  });
}

export type SplitTotals = {
  learn: number;
  practice: number;
  total: number;
};

/** Los totales de las dos series, para el dato principal del `aria-label`. */
export function splitTotals(data: readonly SubjectSplitDatum[]): SplitTotals {
  return data.reduce<SplitTotals>(
    (sum, item) => ({
      learn: sum.learn + item.learn,
      practice: sum.practice + item.practice,
      total: sum.total + item.total,
    }),
    { learn: 0, practice: 0, total: 0 },
  );
}

/** Una categoría de los gráficos de recursos: su cifra y su parte del total. */
export type CategoryDatum<Id extends string> = {
  id: Id;
  value: number;
  /** Parte del total, en porcentaje entero. */
  percent: number;
};

function categorize<Id extends string>(
  ids: readonly Id[],
  values: ReadonlyMap<Id, number>,
  total: number,
): readonly CategoryDatum<Id>[] {
  return ids.map((id) => {
    const value = values.get(id) ?? 0;
    return { id, value, percent: percent(value, total) };
  });
}

/**
 * Recursos por tipo, en el orden canónico del modelo de datos: el color sigue
 * a la categoría, no a su posición en el ranking (Diseño 5.1.2).
 */
export function resourceKindData(
  resources: readonly Resource[],
): readonly CategoryDatum<ResourceKind>[] {
  const counts = new Map<ResourceKind, number>();

  for (const resource of resources) {
    counts.set(resource.kind, (counts.get(resource.kind) ?? 0) + 1);
  }

  return categorize(RESOURCE_KINDS, counts, resources.length);
}

/** Recursos por coste, en el orden gratis → barato → de pago (Diseño 5.3.5). */
export function resourceCostData(
  resources: readonly Resource[],
): readonly CategoryDatum<ResourceCost>[] {
  const counts = new Map<ResourceCost, number>();

  for (const resource of resources) {
    counts.set(resource.cost, (counts.get(resource.cost) ?? 0) + 1);
  }

  return categorize(RESOURCE_COSTS, counts, resources.length);
}

export type SessionStateCounts = {
  done: number;
  pending: number;
  total: number;
  /** Porcentaje entero de sesiones hechas. */
  percent: number;
};

/** Lo que cuenta la rejilla de las 88 sesiones: hechas y pendientes. */
export function sessionStateCounts(
  sessions: readonly Session[],
  completedIds: readonly string[],
): SessionStateCounts {
  const count = progressOf(sessions, completedSet(completedIds));

  return {
    done: count.done,
    pending: count.total - count.done,
    total: count.total,
    percent: count.percent,
  };
}
