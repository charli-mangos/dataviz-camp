import { InstrumentLabel } from "@/components/instrument-label";
import { FILTER_PARAM, type SessionFilters } from "@/lib/session-filters";

/**
 * Campo de búsqueda de la barra de filtros. Va en un `<form method="get">` que
 * lleva los demás filtros en campos ocultos: así buscar no pierde el resto de
 * la selección y funciona sin JavaScript (no hay estado de React por medio).
 */
export type SessionSearchFormProps = {
  filters: SessionFilters;
};

export function SessionSearchForm({ filters }: SessionSearchFormProps) {
  return (
    <form
      method="get"
      action="/sesiones"
      role="search"
      aria-label="Buscar sesiones"
      className="flex shrink-0 items-end gap-2"
    >
      <label className="flex flex-col gap-2">
        <InstrumentLabel>Buscar</InstrumentLabel>

        <input
          type="search"
          name={FILTER_PARAM.query}
          defaultValue={filters.query}
          placeholder="Ej. DuckDB, mapa, Svelte"
          className="min-h-11 w-52 rounded-block border border-line bg-surface px-3 text-base text-ink sm:w-64"
        />
      </label>

      {/* Los demás filtros viajan ocultos para no perderlos al buscar. */}
      {filters.subjectId !== null ? (
        <input type="hidden" name={FILTER_PARAM.subject} value={filters.subjectId} />
      ) : null}

      {filters.type !== null ? (
        <input type="hidden" name={FILTER_PARAM.type} value={filters.type} />
      ) : null}

      {filters.status !== null ? (
        <input type="hidden" name={FILTER_PARAM.status} value={filters.status} />
      ) : null}

      {filters.deliverablesOnly ? (
        <input type="hidden" name={FILTER_PARAM.deliverables} value="1" />
      ) : null}

      <button
        type="submit"
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
      >
        Buscar
      </button>
    </form>
  );
}
