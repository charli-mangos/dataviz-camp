import { describe, expect, it } from "vitest";

import type { Session } from "@/lib/campus-content";
import { getResources, getSessions } from "@/lib/campus";
import {
  countSessionsUsing,
  resourceDomain,
  resourceUsageCounts,
} from "@/lib/resource-usage";

function makeSession(id: string, resourceIds: string[]): Session {
  return {
    id,
    subjectId: "A1",
    number: 1,
    type: "learn",
    title: `Sesión ${id}`,
    steps: [],
    resourceIds,
    activityCode: null,
    flag: null,
    outcome: null,
  };
}

const SESSIONS: readonly Session[] = [
  makeSession("A1-01", ["wilke", "dw"]),
  makeSession("A1-02", ["wilke"]),
  makeSession("A1-03", []),
];

describe("countSessionsUsing", () => {
  it("cuenta las sesiones que piden ese recurso", () => {
    expect(countSessionsUsing(SESSIONS, "wilke")).toBe(2);
  });

  it("devuelve 0 cuando ninguna sesión lo usa", () => {
    expect(countSessionsUsing(SESSIONS, "tidy")).toBe(0);
  });

  it("devuelve 0 cuando no hay sesiones", () => {
    expect(countSessionsUsing([], "wilke")).toBe(0);
  });

  it("cuenta sesiones, no apariciones: un id repetido cuenta una vez", () => {
    const repeated = [makeSession("A1-01", ["wilke", "wilke"])];

    expect(countSessionsUsing(repeated, "wilke")).toBe(1);
  });
});

describe("resourceUsageCounts", () => {
  it("devuelve la misma cuenta que mirar recurso a recurso", () => {
    const counts = resourceUsageCounts(SESSIONS);

    expect(counts.get("wilke")).toBe(2);
    expect(counts.get("dw")).toBe(1);
  });

  it("deja fuera del índice los recursos que no usa nadie", () => {
    expect(resourceUsageCounts(SESSIONS).has("tidy")).toBe(false);
  });

  it("sin sesiones devuelve un índice vacío", () => {
    expect(resourceUsageCounts([]).size).toBe(0);
  });

  it("no cuenta dos veces un id repetido en la misma sesión", () => {
    const repeated = [makeSession("A1-01", ["wilke", "wilke"])];

    expect(resourceUsageCounts(repeated).get("wilke")).toBe(1);
  });

  it("cuadra con el temario real: el índice y la cuenta directa coinciden", () => {
    const sessions = getSessions();
    const counts = resourceUsageCounts(sessions);

    for (const resource of getResources()) {
      expect(counts.get(resource.id) ?? 0).toBe(
        countSessionsUsing(sessions, resource.id),
      );
    }
  });
});

describe("resourceDomain", () => {
  it("se queda con el dominio del enlace", () => {
    expect(resourceDomain("https://clauswilke.com/dataviz/")).toBe("clauswilke.com");
  });

  it("también sin barra final", () => {
    expect(resourceDomain("https://www.datawrapper.de")).toBe("www.datawrapper.de");
  });

  it("quita el esquema sea cual sea", () => {
    expect(resourceDomain("http://ejemplo.es/ruta")).toBe("ejemplo.es");
  });

  it("devuelve cadena vacía cuando no hay URL", () => {
    expect(resourceDomain("")).toBe("");
  });

  it("deja fuera la ruta, aunque tenga varios tramos", () => {
    expect(resourceDomain("https://github.com/Financial-Times/chart-doctor")).toBe(
      "github.com",
    );
  });
});
