import { describe, expect, it } from "vitest";

import type { Session } from "@/lib/campus-content";
import {
  findSession,
  NO_NEIGHBOURS,
  sessionNeighbours,
} from "@/lib/session-navigation";

function session(id: string, number: number): Session {
  return {
    id,
    subjectId: "A1",
    number,
    type: "learn",
    title: `Sesión ${number}`,
    steps: [],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
  };
}

const sessions: Session[] = [
  session("A1-01", 1),
  session("A1-02", 2),
  session("A1-03", 3),
];

describe("findSession", () => {
  it("devuelve la sesión con ese id", () => {
    expect(findSession(sessions, "A1-02")?.title).toBe("Sesión 2");
  });

  it("devuelve null cuando el id no está en el temario", () => {
    expect(findSession(sessions, "A9-99")).toBeNull();
  });

  it("devuelve null con la lista vacía", () => {
    expect(findSession([], "A1-01")).toBeNull();
  });

  it("no acepta un id a medias ni con otra caja", () => {
    expect(findSession(sessions, "A1-0")).toBeNull();
    expect(findSession(sessions, "a1-02")).toBeNull();
  });
});

describe("sessionNeighbours", () => {
  it("devuelve la anterior y la siguiente en el orden de la lista", () => {
    const { previous, next } = sessionNeighbours(sessions, "A1-02");

    expect(previous?.id).toBe("A1-01");
    expect(next?.id).toBe("A1-03");
  });

  it("la primera sesión no tiene anterior", () => {
    const { previous, next } = sessionNeighbours(sessions, "A1-01");

    expect(previous).toBeNull();
    expect(next?.id).toBe("A1-02");
  });

  it("la última sesión no tiene siguiente", () => {
    const { previous, next } = sessionNeighbours(sessions, "A1-03");

    expect(previous?.id).toBe("A1-02");
    expect(next).toBeNull();
  });

  it("una sesión sola no tiene ni una ni otra", () => {
    expect(sessionNeighbours([session("A1-01", 1)], "A1-01")).toEqual(NO_NEIGHBOURS);
  });

  it("un id que no existe no tiene vecinas", () => {
    expect(sessionNeighbours(sessions, "A9-99")).toEqual(NO_NEIGHBOURS);
  });

  it("con la lista vacía no tiene vecinas", () => {
    expect(sessionNeighbours([], "A1-01")).toEqual(NO_NEIGHBOURS);
  });
});
