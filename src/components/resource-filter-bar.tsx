import { FilterGroup } from "@/components/filter-group";
import { SessionFilterLink } from "@/components/session-filter-link";
import { RESOURCE_KINDS } from "@/lib/campus-content";
import type { ResourceKindLabels, Subject } from "@/lib/campus";
import { resourcesHref, type ResourceFilters } from "@/lib/resource-filters";

/**
 * Barra de filtros de la biblioteca (Diseño 4.2): arriba, sobre las tarjetas,
 * nunca en una barra lateral pegajosa. Por debajo de 1024 px es una fila que se
 * desplaza en horizontal (Diseño 4.5).
 *
 * Son los mismos controles que en `/sesiones` y los mismos enlaces: el estado
 * vive en la URL y funciona sin JavaScript.
 *
 * El recuento de resultados va junto al rótulo de la biblioteca, no aquí: en
 * esta fila habría que desplazarse hasta el final para verlo.
 */
export type ResourceFilterBarProps = {
  subjects: readonly Subject[];
  filters: ResourceFilters;
  /** Nombre visible de cada tipo, que trae el contenido del campus. */
  kindLabels: ResourceKindLabels;
};

export function ResourceFilterBar({
  subjects,
  filters,
  kindLabels,
}: ResourceFilterBarProps) {
  return (
    <section aria-label="Filtros" className="flex flex-col border-y border-line py-4">
      <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:mx-0 lg:overflow-x-visible lg:px-0">
        <div className="flex w-max min-w-full items-end gap-4 lg:w-auto lg:flex-wrap">
          <FilterGroup label="Asignatura">
            <SessionFilterLink
              href={resourcesHref({ ...filters, subjectId: null })}
              active={filters.subjectId === null}
              label="Todas las asignaturas"
            >
              Todas
            </SessionFilterLink>

            {subjects.map((subject) => (
              <SessionFilterLink
                key={subject.id}
                href={resourcesHref({ ...filters, subjectId: subject.id })}
                active={filters.subjectId === subject.id}
                label={`Asignatura ${subject.id}: ${subject.name}`}
              >
                <span className="font-mono">{subject.id}</span>
              </SessionFilterLink>
            ))}
          </FilterGroup>

          <FilterGroup label="Tipo">
            <SessionFilterLink
              href={resourcesHref({ ...filters, kind: null })}
              active={filters.kind === null}
              label="Todo tipo de recurso"
            >
              Todo tipo
            </SessionFilterLink>

            {RESOURCE_KINDS.map((kind) => (
              <SessionFilterLink
                key={kind}
                href={resourcesHref({ ...filters, kind })}
                active={filters.kind === kind}
              >
                {kindLabels[kind]}
              </SessionFilterLink>
            ))}
          </FilterGroup>

          <FilterGroup label="Coste">
            <SessionFilterLink
              href={resourcesHref({ ...filters, cost: null })}
              active={filters.cost === null}
            >
              Cualquier coste
            </SessionFilterLink>

            <SessionFilterLink
              href={resourcesHref({ ...filters, cost: "gratis" })}
              active={filters.cost === "gratis"}
            >
              Gratis
            </SessionFilterLink>

            <SessionFilterLink
              href={resourcesHref({ ...filters, cost: "barato" })}
              active={filters.cost === "barato"}
            >
              Barato
            </SessionFilterLink>

            <SessionFilterLink
              href={resourcesHref({ ...filters, cost: "pago" })}
              active={filters.cost === "pago"}
            >
              De pago
            </SessionFilterLink>
          </FilterGroup>
        </div>
      </div>
    </section>
  );
}
