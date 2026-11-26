import { describe, expect, it } from "vitest";

import { sessionCode, sessionNumber } from "@/lib/session-code";

describe("sessionNumber", () => {
  it("pone un cero delante en los números de una cifra", () => {
    expect(sessionNumber({ number: 7 })).toBe("07");
  });

  it("deja igual los números de dos cifras", () => {
    expect(sessionNumber({ number: 18 })).toBe("18");
  });
});

describe("sessionCode", () => {
  it("junta el código de la asignatura y el número de la sesión", () => {
    expect(sessionCode({ subjectId: "A1", number: 1 })).toBe("A1 · 01");
  });

  it("vale igual para el TFM", () => {
    expect(sessionCode({ subjectId: "TFM", number: 12 })).toBe("TFM · 12");
  });
});
