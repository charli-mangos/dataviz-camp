import { describe, expect, it } from "vitest";

import type { Resource } from "@/lib/campus-content";
import {
  filterResources,
  hasAnyResourceFilter,
  NO_RESOURCE_FILTERS,
  parseResourceFilters,
  resourcesHref,
  type ResourceFilters,
} from "@/lib/resource-filters";

const SUBJECT_IDS = ["A1", "A4", "TFM"] as const;

function makeResource(overrides: Partial<Resource> = {}): Resource {
  return {
    id: "wilke",
    subjectId: "A1",
    name: "Fundamentals of Data Visualization",
    url: "https://clauswilke.com/dataviz/",
    cost: "gratis",
    kind: "lectura",
    ...overrides,
  };
}

const LIBRARY: readonly Resource[] = [
  makeResource(),
  makeResource({ id: "cairo", cost: "barato" }),
  makeResource({ id: "svelte", subjectId: "A4", kind: "curso" }),
  makeResource({ id: "newline", subjectId: "A4", kind: "curso", cost: "pago" }),
  makeResource({ id: "dvs", subjectId: "TFM", kind: "comunidad" }),
];

function filters(overrides: Partial<ResourceFilters> = {}): ResourceFilters {
  return { ...NO_RESOURCE_FILTERS, ...overrides };
}

function ids(resources: readonly Resource[]): string[] {
  return resources.map((resource) => resource.id);
}

describe("parseResourceFilters", () => {
  it("sin parámetros no pone ningún filtro", () => {
    expect(parseResourceFilters({}, SUBJECT_IDS)).toEqual(NO_RESOURCE_FILTERS);
  });

  it("lee la asignatura, el tipo y el coste de la URL", () => {
    expect(
      parseResourceFilters(
        { asignatura: "A4", tipo: "curso", coste: "pago" },
        SUBJECT_IDS,
      ),
    ).toEqual({ subjectId: "A4", kind: "curso", cost: "pago" });
  });

  it("ignora una asignatura que no existe", () => {
    expect(parseResourceFilters({ asignatura: "A9" }, SUBJECT_IDS).subjectId).toBeNull();
  });

  it("ignora un tipo de recurso inventado", () => {
    expect(parseResourceFilters({ tipo: "pódcast" }, SUBJECT_IDS).kind).toBeNull();
  });

  it("ignora un coste inventado", () => {
    expect(parseResourceFilters({ coste: "caro" }, SUBJECT_IDS).cost).toBeNull();
  });

  it("se queda con el primer valor cuando el parámetro llega repetido", () => {
    expect(
      parseResourceFilters({ tipo: ["curso", "lectura"] }, SUBJECT_IDS).kind,
    ).toBe("curso");
  });

  it("ignora un parámetro repetido cuyo primer valor no vale", () => {
    expect(parseResourceFilters({ tipo: ["caro", "curso"] }, SUBJECT_IDS).kind).toBeNull();
  });

  it("trata una lista vacía como si el parámetro no estuviera", () => {
    expect(parseResourceFilters({ asignatura: [] }, SUBJECT_IDS).subjectId).toBeNull();
  });

  it("sin asignaturas conocidas no acepta ninguna", () => {
    expect(parseResourceFilters({ asignatura: "A1" }, []).subjectId).toBeNull();
  });
});

describe("hasAnyResourceFilter", () => {
  it("es falso sin ningún filtro", () => {
    expect(hasAnyResourceFilter(NO_RESOURCE_FILTERS)).toBe(false);
  });

  it("es cierto con cualquiera de los tres puesto", () => {
    expect(hasAnyResourceFilter(filters({ subjectId: "A4" }))).toBe(true);
    expect(hasAnyResourceFilter(filters({ kind: "curso" }))).toBe(true);
    expect(hasAnyResourceFilter(filters({ cost: "gratis" }))).toBe(true);
  });
});

describe("resourcesHref", () => {
  it("sin filtros es la ruta pelada", () => {
    expect(resourcesHref(NO_RESOURCE_FILTERS)).toBe("/recursos");
  });

  it("escribe los filtros puestos, siempre en el mismo orden", () => {
    expect(
      resourcesHref(filters({ subjectId: "A4", kind: "curso", cost: "pago" })),
    ).toBe("/recursos?asignatura=A4&tipo=curso&coste=pago");
  });

  it("deja fuera los filtros quitados", () => {
    expect(resourcesHref(filters({ cost: "gratis" }))).toBe("/recursos?coste=gratis");
  });

  it("vuelve y da la vuelta: lo que escribe, lo vuelve a leer igual", () => {
    const original = filters({ subjectId: "A4", kind: "curso", cost: "pago" });
    const href = resourcesHref(original);
    const query = Object.fromEntries(new URLSearchParams(href.split("?")[1] ?? ""));

    expect(parseResourceFilters(query, SUBJECT_IDS)).toEqual(original);
  });
});

describe("filterResources", () => {
  it("sin filtros devuelve la biblioteca entera", () => {
    expect(filterResources(LIBRARY, NO_RESOURCE_FILTERS)).toHaveLength(LIBRARY.length);
  });

  it("filtra por asignatura", () => {
    expect(ids(filterResources(LIBRARY, filters({ subjectId: "A4" })))).toEqual([
      "svelte",
      "newline",
    ]);
  });

  it("filtra por tipo", () => {
    expect(ids(filterResources(LIBRARY, filters({ kind: "comunidad" })))).toEqual([
      "dvs",
    ]);
  });

  it("filtra por coste", () => {
    expect(ids(filterResources(LIBRARY, filters({ cost: "barato" })))).toEqual(["cairo"]);
  });

  it("combina los tres filtros", () => {
    expect(
      ids(filterResources(LIBRARY, filters({ subjectId: "A4", kind: "curso", cost: "pago" }))),
    ).toEqual(["newline"]);
  });

  it("devuelve la lista vacía cuando la combinación no existe", () => {
    expect(
      filterResources(LIBRARY, filters({ subjectId: "TFM", cost: "pago" })),
    ).toHaveLength(0);
  });

  it("con la biblioteca vacía devuelve la lista vacía", () => {
    expect(filterResources([], filters({ cost: "gratis" }))).toHaveLength(0);
  });

  it("conserva el orden en que llegan los recursos", () => {
    expect(ids(filterResources(LIBRARY, filters({ cost: "gratis" })))).toEqual([
      "wilke",
      "svelte",
      "dvs",
    ]);
  });
});
