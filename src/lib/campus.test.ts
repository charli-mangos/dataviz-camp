import { describe, expect, it } from "vitest";

import {
  campusProgress,
  getDeliverables,
  getResourceNames,
  getResources,
  getResourcesByIds,
  getSessions,
  getSessionsBySubject,
  getSubject,
  getSubjects,
  nextSession,
  subjectProgress,
} from "@/lib/campus";

const allSessionIds = (): string[] => getSessions().map((session) => session.id);

describe("contenido del campus", () => {
  it("carga las 8 asignaturas, 88 sesiones y 62 recursos", () => {
    expect(getSubjects()).toHaveLength(8);
    expect(getSessions()).toHaveLength(88);
    expect(getResources()).toHaveLength(62);
  });

  it("tiene 8 entregas, una por asignatura", () => {
    const deliverables = getDeliverables();

    expect(deliverables).toHaveLength(8);
    expect(new Set(deliverables.map((session) => session.subjectId)).size).toBe(8);
  });

  it("no deja ningún recurso huérfano: todos los resourceIds existen", () => {
    const known = new Set(getResources().map((resource) => resource.id));
    const orphans = getSessions().flatMap((session) =>
      session.resourceIds.filter((id) => !known.has(id)),
    );

    expect(orphans).toEqual([]);
  });

  it("no repite ningún id de sesión", () => {
    const ids = allSessionIds();

    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("getSubject", () => {
  it("devuelve la asignatura por su código", () => {
    expect(getSubject("A1")?.name).toBe("Fundamentos de visualización");
  });

  it("devuelve null si el código no existe", () => {
    expect(getSubject("A9")).toBeNull();
  });
});

describe("getSessionsBySubject", () => {
  it("devuelve las sesiones de la asignatura en orden de number", () => {
    const sessions = getSessionsBySubject("A1");

    expect(sessions).toHaveLength(8);
    expect(sessions.map((session) => session.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
  });

  it("devuelve una lista vacía para una asignatura desconocida", () => {
    expect(getSessionsBySubject("A9")).toEqual([]);
  });
});

describe("getResourcesByIds", () => {
  it("respeta el orden en que llegan los ids", () => {
    const [first, second] = getResources();
    if (first === undefined || second === undefined) {
      throw new Error("el campus tiene que traer recursos");
    }

    const resources = getResourcesByIds([second.id, first.id]);

    expect(resources.map((resource) => resource.id)).toEqual([second.id, first.id]);
  });

  it("devuelve una lista vacía cuando no se pide ningún id", () => {
    expect(getResourcesByIds([])).toEqual([]);
  });
});

describe("getResourceNames", () => {
  it("indexa el nombre de cada recurso por su id", () => {
    const names = getResourceNames();
    const [first] = getResources();

    if (first === undefined) throw new Error("el campus tiene que traer recursos");

    expect(names.size).toBe(getResources().length);
    expect(names.get(first.id)).toBe(first.name);
  });

  it("no conoce un id que no es de ningún recurso", () => {
    expect(getResourceNames().get("no-existe")).toBeUndefined();
  });
});

describe("subjectProgress", () => {
  it("devuelve 0 cuando no hay nada hecho", () => {
    expect(subjectProgress("A1", [])).toEqual({ done: 0, total: 8, percent: 0 });
  });

  it("cuenta la mitad de una asignatura a medias", () => {
    const half = getSessionsBySubject("A1")
      .slice(0, 4)
      .map((session) => session.id);

    expect(subjectProgress("A1", half)).toEqual({ done: 4, total: 8, percent: 50 });
  });

  it("no cuenta las sesiones hechas de otra asignatura", () => {
    const otherSubject = getSessionsBySubject("A2").map((session) => session.id);

    expect(subjectProgress("A1", otherSubject)).toEqual({
      done: 0,
      total: 8,
      percent: 0,
    });
  });
});

describe("campusProgress", () => {
  it("con la lista vacía deja el campus entero por delante", () => {
    expect(campusProgress([])).toEqual({
      done: 0,
      total: 88,
      percent: 0,
      hoursLeft: 220,
      deliverablesDone: 0,
      deliverablesTotal: 8,
    });
  });

  it("con todo completado no deja horas ni entregas pendientes", () => {
    expect(campusProgress(allSessionIds())).toEqual({
      done: 88,
      total: 88,
      percent: 100,
      hoursLeft: 0,
      deliverablesDone: 8,
      deliverablesTotal: 8,
    });
  });

  it("ignora los ids que no son de ninguna sesión", () => {
    expect(campusProgress(["no-existe"]).done).toBe(0);
  });
});

describe("nextSession", () => {
  it("con la lista vacía propone la primera sesión del fichero", () => {
    expect(nextSession([])?.id).toBe(getSessions()[0]?.id);
  });

  it("salta las sesiones ya hechas", () => {
    const sessions = getSessions();
    const doneIds = sessions.slice(0, 3).map((session) => session.id);

    expect(nextSession(doneIds)?.id).toBe(sessions[3]?.id);
  });

  it("devuelve null cuando no queda ninguna sesión pendiente", () => {
    expect(nextSession(allSessionIds())).toBeNull();
  });
});
