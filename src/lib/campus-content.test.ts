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

const tiposDeRecurso = {
  lectura: "Lectura",
  curso: "Curso",
  herramienta: "Herramienta",
  datos: "Datos",
  comunidad: "Comunidad",
};

/*
 * El contenido de prueba trae los dos metadatos (`guia` y `tiposDeRecurso`)
 * porque el cargador los exige: si faltan, la interfaz se degradaría en
 * silencio y eso es justo lo que la validación tiene que impedir
 * (directriz 5.2).
 */
const content = {
  guia: "https://claude.ai/artifact/VXEuWowefJXB9ZacBtfkuB",
  tiposDeRecurso,
  subjects: [subject],
  resources: [resource],
  sessions: [session],
};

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

/*
 * Los dos metadatos del ciclo 4. No son opcionales: si faltan, la interfaz se
 * degrada sin avisar —desaparece el enlace de la guía, o las etiquetas pasan a
 * ser el valor crudo del dato— y eso es justo lo que el cargador tiene que
 * cortar, nombrando el campo como hace con todo lo demás (directriz 5.2).
 */
describe("parseCampusContent, metadatos del contenido", () => {
  it("lee la URL de la guía del máster", () => {
    expect(parseCampusContent(content).guideUrl).toBe(
      "https://claude.ai/artifact/VXEuWowefJXB9ZacBtfkuB",
    );
  });

  it("lee las cinco etiquetas de tipo de recurso", () => {
    expect(parseCampusContent(content).resourceKindLabels).toEqual(tiposDeRecurso);
  });

  it("rechaza un contenido sin la guía, en vez de quedarse sin enlace", () => {
    expect(() => parseCampusContent({ ...content, guia: undefined })).toThrow(/guia/);
  });

  it("rechaza una guía que no es un texto", () => {
    expect(() => parseCampusContent({ ...content, guia: 42 })).toThrow(/guia/);
  });

  it("rechaza un contenido sin las etiquetas, en vez de enseñar el valor crudo", () => {
    expect(() => parseCampusContent({ ...content, tiposDeRecurso: undefined })).toThrow(
      /tiposDeRecurso/,
    );
  });

  it("rechaza unas etiquetas que no son un objeto", () => {
    expect(() => parseCampusContent({ ...content, tiposDeRecurso: "Lectura" })).toThrow(
      /tiposDeRecurso/,
    );
  });

  it("rechaza que falte una sola de las cinco etiquetas, y dice cuál", () => {
    expect(() =>
      parseCampusContent({
        ...content,
        tiposDeRecurso: { ...tiposDeRecurso, datos: undefined },
      }),
    ).toThrow(/tiposDeRecurso\.datos/);
  });

  it("rechaza una etiqueta que no es un texto, y dice cuál", () => {
    expect(() =>
      parseCampusContent({
        ...content,
        tiposDeRecurso: { ...tiposDeRecurso, curso: 7 },
      }),
    ).toThrow(/tiposDeRecurso\.curso/);
  });
});

describe("loadCampusContent", () => {
  it("lee content/campus.json sin lanzar", () => {
    expect(() => loadCampusContent()).not.toThrow();
  });
});
