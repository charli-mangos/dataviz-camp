// Agente Testing · no modificar sin autorización del Orquestador.
import { describe, expect, it } from "vitest";

import {
  getCampusContent,
  getGuideUrl,
  getResourceKindLabel,
  getResourceKindLabels,
} from "@/lib/campus";
import { RESOURCE_KINDS } from "@/lib/campus-content";

/**
 * Los dos metadatos que el ciclo 4 saca de `content/campus.json`: la URL de la
 * guía (`guia`) y las etiquetas de tipo de recurso (`tiposDeRecurso`).
 *
 * El cargador los admite ausentes y entonces se degrada en silencio: sin guía
 * desaparece el enlace de la navegación, y sin etiquetas la interfaz enseña el
 * valor crudo del dato (`lectura` en vez de `Lectura`). Como el fichero real
 * **sí los trae**, ese respaldo no se ejecuta nunca en producción y nadie se
 * enteraría de que una clave se ha perdido en una edición del contenido.
 *
 * Estos tests cierran ese hueco por el otro lado: fijan que el contenido de
 * verdad trae las dos claves y que la interfaz usa lo que trae el dato. Si
 * alguien las quita o las renombra, salta aquí en vez de salir mal en pantalla.
 */
describe("la guía del máster sale del contenido", () => {
  it("el contenido real trae la clave `guia`", () => {
    expect(getCampusContent().guideUrl).not.toBeNull();
  });

  it("es la URL del artifact de la guía, no una constante escrita a mano", () => {
    expect(getGuideUrl()).toBe("https://claude.ai/artifact/VXEuWowefJXB9ZacBtfkuB");
  });

  it("es una URL absoluta y no del propio campus", () => {
    const url = getGuideUrl() ?? "";

    expect(url.startsWith("https://")).toBe(true);
    expect(url.startsWith("/")).toBe(false);
  });
});

describe("las etiquetas de tipo de recurso salen del contenido", () => {
  it("el contenido real trae la clave `tiposDeRecurso`", () => {
    expect(getCampusContent().resourceKindLabels).not.toBeNull();
  });

  it("trae las cinco etiquetas del modelo de datos", () => {
    expect(Object.keys(getResourceKindLabels()).sort()).toEqual([...RESOURCE_KINDS].sort());
  });

  it("son las del material, con su mayúscula inicial", () => {
    expect(getResourceKindLabels()).toEqual({
      lectura: "Lectura",
      curso: "Curso",
      herramienta: "Herramienta",
      datos: "Datos",
      comunidad: "Comunidad",
    });
  });

  it("ninguna etiqueta es el propio valor crudo: el respaldo no está actuando", () => {
    for (const kind of RESOURCE_KINDS) {
      expect(getResourceKindLabel(kind)).not.toBe(kind);
    }
  });

  it("ninguna etiqueta llega vacía", () => {
    for (const kind of RESOURCE_KINDS) {
      expect(getResourceKindLabel(kind).trim()).not.toBe("");
    }
  });
});
