import { ResourceCostMark } from "@/components/resource-cost-mark";
import type { Resource } from "@/lib/campus";
import { resourceDomain } from "@/lib/resource-usage";

/**
 * Una tarjeta de la biblioteca, como en el artifact original: arriba el código
 * de asignatura y el tipo en etiqueta mono con la marca de coste, en medio el
 * nombre enlazado y abajo cuántas sesiones lo usan y de qué sitio es el enlace.
 *
 * Enlaza sólo el nombre, no la tarjeta entera: así el objetivo táctil es el
 * texto que se lee y la cuenta de abajo no se anuncia como parte del enlace.
 * La asignatura se distingue por su código, no por un color (Diseño 2.4).
 */
export type ResourceCardProps = {
  resource: Resource;
  /** Cuántas sesiones del temario usan este recurso. */
  usedBy: number;
  /** Nombre visible del tipo (`Lectura`, `Curso`…), que trae el contenido. */
  kindLabel: string;
};

/** «3 sesiones lo usan», en singular cuando sólo es una. */
function usageLabel(usedBy: number): string {
  return usedBy === 1 ? "1 sesión lo usa" : `${usedBy} sesiones lo usan`;
}

export function ResourceCard({ resource, usedBy, kindLabel }: ResourceCardProps) {
  return (
    <li className="flex min-w-0 flex-col gap-2 rounded-block border border-line bg-surface p-4">
      <p className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-label font-medium tracking-label text-ink-soft uppercase">
          {resource.subjectId} · {kindLabel}
        </span>

        <ResourceCostMark cost={resource.cost} />
      </p>

      <h3 className="font-semibold">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center text-link underline underline-offset-4 active:bg-ink active:text-paper"
        >
          {/* La flecha va dentro del mismo texto: si el nombre ocupa dos
              líneas, no se queda suelta en una columna aparte. */}
          <span className="[overflow-wrap:anywhere]">
            {resource.name} <span aria-hidden="true">↗</span>
          </span>
        </a>
      </h3>

      <p className="font-mono text-label font-medium tracking-label text-ink-soft tabular-nums uppercase [overflow-wrap:anywhere]">
        {usageLabel(usedBy)} · {resourceDomain(resource.url)}
      </p>
    </li>
  );
}
