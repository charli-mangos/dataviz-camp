import { describe, expect, it } from "vitest";

import type { Session } from "@/lib/campus-content";
import {
  filterSessions,
  hasAnyFilter,
  NO_FILTERS,
  normalizeText,
  parseSessionFilters,
  sessionsHref,
  type SessionFilterContext,
  type SessionFilters,
} from "@/lib/session-filters";

const SUBJECT_IDS = ["A1", "A2", "TFM"];

function makeSession(overrides: Partial<Session> & Pick<Session, "id">): Session {
  return {
    subjectId: "A1",
    number: 1,
    type: "learn",
    title: "Sesión de prueba",
    steps: [],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
    ...overrides,
  };
}

// Un campus mínimo con un caso de cada cosa que se filtra.
const GRAFICOS = makeSession({
  id: "A1-01",
  title: "Gráficos básicos",
  steps: ["Leer el capítulo de color"],
  activityCode: "A1.1",
});

const MAPAS = makeSession({
  id: "A1-02",
  subjectId: "A1",
  number: 2,
  type: "do",
  title: "Rehacer un mapa",
  resourceIds: ["duckdb"],
  activityCode: "A1.2",
});

const ENTREGA = makeSession({
  id: "A2-01",
  subjectId: "A2",
  type: "do",
  title: "Informe reproducible",
  flag: "ent",
});

const TFM = makeSession({ id: "TFM-01", subjectId: "TFM", flag: "hito" });

const SESSIONS: readonly Session[] = [GRAFICOS, MAPAS, ENTREGA, TFM];

function context(completedIds: readonly string[] = []): SessionFilterContext {
  return {
    completed: new Set(completedIds),
    resourceNames: new Map([["duckdb", "DuckDB"]]),
  };
}

function filters(overrides: Partial<SessionFilters> = {}): SessionFilters {
  return { ...NO_FILTERS, ...overrides };
}

function idsOf(sessions: readonly Session[]): string[] {
  return sessions.map((session) => session.id);
}

describe("parseSessionFilters", () => {
  it("sin parámetros no pone ningún filtro", () => {
    expect(parseSessionFilters({}, SUBJECT_IDS)).toEqual(NO_FILTERS);
  });

  it("lee los cinco filtros de la URL", () => {
    expect(
      parseSessionFilters(
        {
          asignatura: "A2",
          tipo: "do",
          estado: "pendientes",
          entregas: "1",
          q: "mapa",
        },
        SUBJECT_IDS,
      ),
    ).toEqual({
      subjectId: "A2",
      type: "do",
      status: "pendientes",
      deliverablesOnly: true,
      query: "mapa",
    });
  });

  it("ignora una asignatura que no existe", () => {
    expect(parseSessionFilters({ asignatura: "A9" }, SUBJECT_IDS).subjectId).toBeNull();
  });

  it("ignora un tipo y un estado desconocidos", () => {
    const parsed = parseSessionFilters({ tipo: "leer", estado: "a-medias" }, SUBJECT_IDS);

    expect(parsed.type).toBeNull();
    expect(parsed.status).toBeNull();
  });

  it("sólo activa las entregas con el valor 1", () => {
    expect(parseSessionFilters({ entregas: "si" }, SUBJECT_IDS).deliverablesOnly).toBe(
      false,
    );
    expect(parseSessionFilters({ entregas: "1" }, SUBJECT_IDS).deliverablesOnly).toBe(
      true,
    );
  });

  it("se queda con el primer valor cuando el parámetro llega repetido", () => {
    expect(parseSessionFilters({ tipo: ["do", "learn"] }, SUBJECT_IDS).type).toBe("do");
  });

  it("recorta los espacios de la búsqueda", () => {
    expect(parseSessionFilters({ q: "  mapa  " }, SUBJECT_IDS).query).toBe("mapa");
  });
});

describe("hasAnyFilter", () => {
  it("es falso sin ningún filtro puesto", () => {
    expect(hasAnyFilter(NO_FILTERS)).toBe(false);
  });

  it("es cierto con un solo filtro, incluida la búsqueda", () => {
    expect(hasAnyFilter(filters({ query: "mapa" }))).toBe(true);
    expect(hasAnyFilter(filters({ deliverablesOnly: true }))).toBe(true);
    expect(hasAnyFilter(filters({ subjectId: "A1" }))).toBe(true);
  });
});

describe("sessionsHref", () => {
  it("sin filtros apunta al listado completo", () => {
    expect(sessionsHref(NO_FILTERS)).toBe("/sesiones");
  });

  it("escribe en la URL sólo los filtros puestos", () => {
    expect(sessionsHref(filters({ subjectId: "A4", type: "do" }))).toBe(
      "/sesiones?asignatura=A4&tipo=do",
    );
  });

  it("escribe el conmutador de entregas y la búsqueda", () => {
    expect(sessionsHref(filters({ deliverablesOnly: true, query: "mapa editorial" }))).toBe(
      "/sesiones?entregas=1&q=mapa+editorial",
    );
  });
});

describe("normalizeText", () => {
  it("quita mayúsculas y acentos", () => {
    expect(normalizeText("Cartografía ÁÉÍÓÚ")).toBe("cartografia aeiou");
  });
});

describe("filterSessions", () => {
  it("sin filtros devuelve todas las sesiones, en el orden recibido", () => {
    expect(idsOf(filterSessions(SESSIONS, NO_FILTERS, context()))).toEqual([
      "A1-01",
      "A1-02",
      "A2-01",
      "TFM-01",
    ]);
  });

  it("con la lista vacía devuelve la lista vacía", () => {
    expect(filterSessions([], NO_FILTERS, context())).toEqual([]);
  });

  it("filtra por asignatura", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ subjectId: "A1" }), context()))).toEqual([
      "A1-01",
      "A1-02",
    ]);
  });

  it("filtra por tipo de sesión", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ type: "learn" }), context()))).toEqual([
      "A1-01",
      "TFM-01",
    ]);
  });

  it("filtra las pendientes con las sesiones ya hechas", () => {
    expect(
      idsOf(filterSessions(SESSIONS, filters({ status: "pendientes" }), context(["A1-01"]))),
    ).toEqual(["A1-02", "A2-01", "TFM-01"]);
  });

  it("filtra las hechas", () => {
    expect(
      idsOf(filterSessions(SESSIONS, filters({ status: "hechas" }), context(["A1-01"]))),
    ).toEqual(["A1-01"]);
  });

  it("sin nada hecho, el filtro de hechas no devuelve nada", () => {
    expect(filterSessions(SESSIONS, filters({ status: "hechas" }), context())).toEqual([]);
  });

  it("filtra sólo las entregas, sin contar los hitos", () => {
    expect(
      idsOf(filterSessions(SESSIONS, filters({ deliverablesOnly: true }), context())),
    ).toEqual(["A2-01"]);
  });

  it("busca en el título sin distinguir mayúsculas ni acentos", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ query: "GRAFICOS" }), context()))).toEqual([
      "A1-01",
    ]);
  });

  it("busca en los pasos", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ query: "capítulo" }), context()))).toEqual([
      "A1-01",
    ]);
  });

  it("busca por código de actividad", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ query: "a1.2" }), context()))).toEqual([
      "A1-02",
    ]);
  });

  it("busca por el nombre de los recursos de la sesión", () => {
    expect(idsOf(filterSessions(SESSIONS, filters({ query: "duckdb" }), context()))).toEqual([
      "A1-02",
    ]);
  });

  it("aplica varios filtros a la vez", () => {
    expect(
      idsOf(
        filterSessions(
          SESSIONS,
          filters({ subjectId: "A1", type: "do", status: "pendientes", query: "mapa" }),
          context(["A1-01"]),
        ),
      ),
    ).toEqual(["A1-02"]);
  });

  it("devuelve la lista vacía cuando ninguna sesión coincide", () => {
    expect(
      filterSessions(SESSIONS, filters({ subjectId: "A2", type: "learn" }), context()),
    ).toEqual([]);
  });
});
