import { describe, expect, it } from "vitest";

import type { Session, Subject } from "@/lib/campus-content";
import { groupSessionsBySubject } from "@/lib/session-groups";

function makeSubject(id: string): Subject {
  return { id, name: `Asignatura ${id}`, description: "", deliverable: "" };
}

function makeSession(id: string, subjectId: string): Session {
  return {
    id,
    subjectId,
    number: 1,
    type: "learn",
    title: id,
    steps: [],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
  };
}

const SUBJECTS = [makeSubject("A1"), makeSubject("A2"), makeSubject("TFM")];

describe("groupSessionsBySubject", () => {
  it("agrupa en el orden de las asignaturas, no en el de las sesiones", () => {
    const groups = groupSessionsBySubject(SUBJECTS, [
      makeSession("TFM-01", "TFM"),
      makeSession("A1-01", "A1"),
    ]);

    expect(groups.map((group) => group.subject.id)).toEqual(["A1", "TFM"]);
  });

  it("mantiene el orden de las sesiones dentro de cada grupo", () => {
    const groups = groupSessionsBySubject(SUBJECTS, [
      makeSession("A1-01", "A1"),
      makeSession("A1-02", "A1"),
    ]);

    expect(groups[0]?.sessions.map((session) => session.id)).toEqual([
      "A1-01",
      "A1-02",
    ]);
  });

  it("no devuelve los grupos que se quedan sin sesiones", () => {
    const groups = groupSessionsBySubject(SUBJECTS, [makeSession("A2-01", "A2")]);

    expect(groups).toHaveLength(1);
    expect(groups[0]?.subject.id).toBe("A2");
  });

  it("con la lista vacía no devuelve ningún grupo", () => {
    expect(groupSessionsBySubject(SUBJECTS, [])).toEqual([]);
  });

  it("ignora las sesiones de una asignatura que no está en la lista", () => {
    expect(groupSessionsBySubject(SUBJECTS, [makeSession("A9-01", "A9")])).toEqual([]);
  });
});
