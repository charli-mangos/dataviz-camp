import { describe, expect, it } from "vitest";

import { loadCampusContent, parseCampusContent } from "@/lib/campus-content";

const subject = {
  id: "A1",
  name: "Fundamentos de visualización",
  description: "Elegir el gráfico con intención.",
  deliverable: "5 gráficos rehechos",
};

const resource = {
  id: "wilke",
  subjectId: "A1",
  name: "Fundamentals of Data Visualization",
  url: "https://clauswilke.com/dataviz/",
  cost: "gratis",
  kind: "lectura",
};

const session = {
  id: "A1-01",
  subjectId: "A1",
  number: 1,
  type: "learn",
  title: "Codificación, ejes y color",
  steps: ["Lee los capítulos 2, 3 y 4."],
  resourceIds: ["wilke"],
  activityCode: null,
  flag: null,
  outcome: "3 reglas propias en el cuaderno.",
};

const content = { subjects: [subject], resources: [resource], sessions: [session] };

describe("parseCampusContent", () => {
  it("acepta un contenido bien formado y conserva los valores literales", () => {
    const parsed = parseCampusContent(content);

    expect(parsed.sessions[0]?.type).toBe("learn");
    expect(parsed.resources[0]?.cost).toBe("gratis");
    expect(parsed.sessions[0]?.flag).toBeNull();
  });

  it("acepta las sesiones marcadas como entrega o hito", () => {
    const parsed = parseCampusContent({
      ...content,
      sessions: [{ ...session, flag: "ent" }],
    });

    expect(parsed.sessions[0]?.flag).toBe("ent");
  });

  it("rechaza un valor que no es un objeto", () => {
    expect(() => parseCampusContent(null)).toThrow(/la raíz/);
  });

  it("rechaza una lista de asignaturas que falta", () => {
    expect(() => parseCampusContent({ ...content, subjects: undefined })).toThrow(
      /subjects/,
    );
  });

  it("rechaza un tipo de sesión desconocido", () => {
    expect(() =>
      parseCampusContent({ ...content, sessions: [{ ...session, type: "ver" }] }),
    ).toThrow(/sessions\[0\]\.type/);
  });

  it("rechaza un coste de recurso desconocido", () => {
    expect(() =>
      parseCampusContent({ ...content, resources: [{ ...resource, cost: "caro" }] }),
    ).toThrow(/resources\[0\]\.cost/);
  });

  it("rechaza unos pasos que no son textos", () => {
    expect(() =>
      parseCampusContent({ ...content, sessions: [{ ...session, steps: [1] }] }),
    ).toThrow(/sessions\[0\]\.steps\[0\]/);
  });
});

describe("loadCampusContent", () => {
  it("lee content/campus.json sin lanzar", () => {
    expect(() => loadCampusContent()).not.toThrow();
  });
});
