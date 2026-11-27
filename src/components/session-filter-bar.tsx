import type { ReactNode } from "react";

import { InstrumentLabel } from "@/components/instrument-label";
import { SessionFilterLink } from "@/components/session-filter-link";
import { SessionSearchForm } from "@/components/session-search-form";
import type { Subject } from "@/lib/campus";
import { sessionsHref, type SessionFilters } from "@/lib/session-filters";

/**
 * Barra de filtros del listado (Diseño 4.2): arriba, sobre la lista, nunca en
 * una barra lateral pegajosa. Por debajo de 1024 px es una fila que se desplaza
 * en horizontal, a sangre hasta el borde de la pantalla para que se note que
 * continúa (Diseño 4.5); a partir de ahí los grupos se reparten en varias
 * líneas.
 *
 * Todos los controles son enlaces menos la búsqueda, que es un formulario
 * `GET`: así la vista sigue siendo de servidor y funciona sin JavaScript.
 *
 * El recuento de resultados no va aquí, sino junto al rótulo del listado: en
 * esta fila habría que desplazarse hasta el final para verlo.
 */
export type SessionFilterBarProps = {
  subjects: readonly Subject[];
  filters: SessionFilters;
};

type FilterGroupProps = {
  label: string;
  children: ReactNode;
};

/** Un grupo de la barra: su rótulo de instrumento (Diseño 1.5) y sus controles. */
function FilterGroup({ label, children }: FilterGroupProps) {
  return (
    <div className="flex shrink-0 flex-col gap-2 border-l border-line pl-4 first:border-l-0 first:pl-0">
      <InstrumentLabel>{label}</InstrumentLabel>

      {/* 8 px de separación entre controles contiguos (Diseño 4.3). */}
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}

export function SessionFilterBar({ subjects, filters }: SessionFilterBarProps) {
  return (
    <section aria-label="Filtros" className="flex flex-col border-y border-line py-4">
      <div className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:mx-0 lg:overflow-x-visible lg:px-0">
        <div className="flex w-max min-w-full items-end gap-4 lg:w-auto lg:flex-wrap">
          <SessionSearchForm filters={filters} />

          <FilterGroup label="Asignatura">
            <SessionFilterLink
              href={sessionsHref({ ...filters, subjectId: null })}
              active={filters.subjectId === null}
              label="Todas las asignaturas"
            >
              Todas
            </SessionFilterLink>

            {subjects.map((subject) => (
              <SessionFilterLink
                key={subject.id}
                href={sessionsHref({ ...filters, subjectId: subject.id })}
                active={filters.subjectId === subject.id}
                label={`Asignatura ${subject.id}: ${subject.name}`}
              >
                <span className="font-mono">{subject.id}</span>
              </SessionFilterLink>
            ))}
          </FilterGroup>

          <FilterGroup label="Tipo">
            <SessionFilterLink
              href={sessionsHref({ ...filters, type: null })}
              active={filters.type === null}
              label="Todos los tipos de sesión"
            >
              Todas
            </SessionFilterLink>

            <SessionFilterLink
              href={sessionsHref({ ...filters, type: "learn" })}
              active={filters.type === "learn"}
            >
              Aprender
            </SessionFilterLink>

            <SessionFilterLink
              href={sessionsHref({ ...filters, type: "do" })}
              active={filters.type === "do"}
            >
              Practicar
            </SessionFilterLink>
          </FilterGroup>

          <FilterGroup label="Estado">
            <SessionFilterLink
              href={sessionsHref({ ...filters, status: null })}
              active={filters.status === null}
              label="Todos los estados"
            >
              Todas
            </SessionFilterLink>

            <SessionFilterLink
              href={sessionsHref({ ...filters, status: "pendientes" })}
              active={filters.status === "pendientes"}
            >
              Pendientes
            </SessionFilterLink>

            <SessionFilterLink
              href={sessionsHref({ ...filters, status: "hechas" })}
              active={filters.status === "hechas"}
            >
              Hechas
            </SessionFilterLink>
          </FilterGroup>

          {/* Conmutador: el mismo enlace lo pone y lo quita. */}
          <div className="flex shrink-0 items-center border-l border-line pl-4">
            <SessionFilterLink
              href={sessionsHref({
                ...filters,
                deliverablesOnly: !filters.deliverablesOnly,
              })}
              active={filters.deliverablesOnly}
            >
              Sólo entregas
            </SessionFilterLink>
          </div>
        </div>
      </div>
    </section>
  );
}
