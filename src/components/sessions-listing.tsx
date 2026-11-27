import { InstrumentLabel } from "@/components/instrument-label";
import { SessionFilterBar } from "@/components/session-filter-bar";
import { SessionGroup } from "@/components/session-group";
import { SessionsEmpty } from "@/components/sessions-empty";
import {
  getResourceNames,
  getSessions,
  getSubjects,
  subjectProgress,
} from "@/lib/campus";
import { getCompletedSessionIds } from "@/lib/completed-sessions";
import { completedSet } from "@/lib/progress";
import {
  filterSessions,
  parseSessionFilters,
  type RawSearchParams,
} from "@/lib/session-filters";
import { groupSessionsBySubject } from "@/lib/session-groups";

/**
 * El listado de sesiones con su barra de filtros.
 *
 * Recibe los `searchParams` ya leídos; la cabecera de la pantalla se queda
 * fuera, en `src/app/sesiones/page.tsx`. Toda la lógica está en `src/lib`
 * (directriz 5.5): aquí sólo se compone.
 */
export type SessionsListingProps = {
  searchParams: RawSearchParams;
};

const LISTING_ID = "listado";

/** Recuento de resultados, en singular cuando sólo hay uno. */
function countLabel(count: number): string {
  return count === 1 ? "1 sesión" : `${count} sesiones`;
}

export function SessionsListing({ searchParams }: SessionsListingProps) {
  const subjects = getSubjects();
  const completedIds = getCompletedSessionIds();

  const filters = parseSessionFilters(
    searchParams,
    subjects.map((subject) => subject.id),
  );

  const visible = filterSessions(getSessions(), filters, {
    completed: completedSet(completedIds),
    resourceNames: getResourceNames(),
  });

  const groups = groupSessionsBySubject(subjects, visible);

  return (
    <div className="flex flex-col gap-6">
      <SessionFilterBar subjects={subjects} filters={filters} />

      <section aria-labelledby={LISTING_ID} className="flex flex-col gap-8">
        {/*
         * El recuento va aquí y no en la barra: la barra se desplaza en
         * horizontal en anchos estrechos y el dato que dice si el filtro ha
         * hecho algo quedaba al final del desplazamiento.
         */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <InstrumentLabel as="h2" id={LISTING_ID}>
            Listado
          </InstrumentLabel>

          <p className="font-mono text-label font-medium tracking-label text-ink-soft tabular-nums uppercase">
            {countLabel(visible.length)}
          </p>
        </div>

        {groups.length === 0 ? (
          <SessionsEmpty />
        ) : (
          groups.map((group) => (
            <SessionGroup
              key={group.subject.id}
              subject={group.subject}
              sessions={group.sessions}
              progress={subjectProgress(group.subject.id, completedIds)}
            />
          ))
        )}
      </section>
    </div>
  );
}
