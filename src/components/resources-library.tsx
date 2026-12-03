import { InstrumentLabel } from "@/components/instrument-label";
import { ResourceCard } from "@/components/resource-card";
import { ResourceFilterBar } from "@/components/resource-filter-bar";
import { ResourcesEmpty } from "@/components/resources-empty";
import {
  getResourceKindLabels,
  getResources,
  getSessions,
  getSubjects,
} from "@/lib/campus";
import { filterResources, parseResourceFilters } from "@/lib/resource-filters";
import { resourceUsageCounts } from "@/lib/resource-usage";
import type { RawSearchParams } from "@/lib/search-params";

/**
 * La biblioteca de recursos con su barra de filtros.
 *
 * Recibe los `searchParams` ya leídos; la cabecera de la pantalla se queda
 * fuera, en `src/app/recursos/page.tsx`. La lógica está en `src/lib`
 * (directriz 5.5): aquí sólo se compone.
 */
export type ResourcesLibraryProps = {
  searchParams: RawSearchParams;
};

const LIBRARY_ID = "biblioteca";

/** Recuento de resultados, en singular cuando sólo hay uno. */
function countLabel(count: number): string {
  return count === 1 ? "1 recurso" : `${count} recursos`;
}

export function ResourcesLibrary({ searchParams }: ResourcesLibraryProps) {
  const subjects = getSubjects();

  const filters = parseResourceFilters(
    searchParams,
    subjects.map((subject) => subject.id),
  );

  const visible = filterResources(getResources(), filters);

  // Un solo recorrido de las sesiones para las 62 tarjetas.
  const usage = resourceUsageCounts(getSessions());
  const labels = getResourceKindLabels();

  return (
    <div className="flex flex-col gap-6">
      <ResourceFilterBar subjects={subjects} filters={filters} kindLabels={labels} />

      <section aria-labelledby={LIBRARY_ID} className="flex flex-col gap-6">
        {/*
         * El recuento va aquí y no en la barra: la barra se desplaza en
         * horizontal en anchos estrechos y el dato que dice si el filtro ha
         * hecho algo quedaba al final del desplazamiento.
         */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <InstrumentLabel as="h2" id={LIBRARY_ID}>
            Biblioteca
          </InstrumentLabel>

          <p className="font-mono text-label font-medium tracking-label text-ink-soft tabular-nums uppercase">
            {countLabel(visible.length)}
          </p>
        </div>

        {visible.length === 0 ? (
          <ResourcesEmpty />
        ) : (
          <ul className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                usedBy={usage.get(resource.id) ?? 0}
                kindLabel={labels[resource.kind]}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
