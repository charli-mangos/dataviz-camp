import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import { Notice } from "@/components/notice";
import { SessionFilterBar } from "@/components/session-filter-bar";
import { SessionGroup } from "@/components/session-group";
import { SessionsEmpty } from "@/components/sessions-empty";
import {
  getResourceNames,
  getSessions,
  getSubjects,
  subjectProgress,
} from "@/lib/campus";
import type { CompletedSessions } from "@/lib/completed-sessions";
import { completedSet } from "@/lib/progress";
import {
  PROGRESS_WARNING,
  WARNING_PARAM,
  type SessionDoneContext,
} from "@/lib/session-done";
import {
  filterSessions,
  parseSessionFilters,
  sessionsHref,
  type RawSearchParams,
} from "@/lib/session-filters";
import { groupSessionsBySubject } from "@/lib/session-groups";

/**
 * El listado de sesiones con su barra de filtros.
 *
 * Recibe los `searchParams` ya leídos y el progreso ya cargado; la cabecera de
 * la pantalla y la consulta se quedan fuera, en `src/app/sesiones/page.tsx`.
 * Toda la lógica está en `src/lib` (directriz 5.5): aquí sólo se compone.
 */
export type SessionsListingProps = {
  searchParams: RawSearchParams;
  /** Hay sesión iniciada: sólo entonces las casillas guardan algo. */
  signedIn: boolean;
  /** El progreso de la persona, o la lista vacía con su aviso. */
  completed: CompletedSessions;
};

const LISTING_ID = "listado";

/** Recuento de resultados, en singular cuando sólo hay uno. */
function countLabel(count: number): string {
  return count === 1 ? "1 sesión" : `${count} sesiones`;
}

export function SessionsListing({
  searchParams,
  signedIn,
  completed,
}: SessionsListingProps) {
  const subjects = getSubjects();
  const completedIds = completed.ids;

  const filters = parseSessionFilters(
    searchParams,
    subjects.map((subject) => subject.id),
  );

  const visible = filterSessions(getSessions(), filters, {
    completed: completedSet(completedIds),
    resourceNames: getResourceNames(),
  });

  const groups = groupSessionsBySubject(subjects, visible);

  /*
   * Al marcar se vuelve a esta misma URL: la que reconstruyen los filtros, que
   * es la que ya usan los enlaces de la barra.
   */
  const doneContext: SessionDoneContext = {
    completed: completedSet(completedIds),
    signedIn,
    returnPath: sessionsHref(filters),
  };

  // El aviso llega por la URL cuando el último guardado ha fallado, y por el
  // progreso cuando no se ha podido ni leer.
  const saveFailed = searchParams[WARNING_PARAM] === PROGRESS_WARNING;

  return (
    <div className="flex flex-col gap-6">
      <SessionFilterBar subjects={subjects} filters={filters} />

      {completed.unavailable || saveFailed ? (
        <Notice label="Aviso" role="status">
          <p>
            {saveFailed && !completed.unavailable
              ? "No se ha podido guardar ese cambio. El temario se ve entero; vuelve a probar en un momento."
              : "No se ha podido cargar tu progreso ahora mismo. El temario se ve entero; vuelve a probar en un momento."}
          </p>
        </Notice>
      ) : null}

      {!signedIn && !completed.unavailable ? (
        <Notice label="Sin cuenta">
          <p>
            Puedes ver todas las sesiones sin cuenta, pero para marcarlas como
            hechas hace falta entrar: el progreso se guarda en tu cuenta.
          </p>

          <Link
            href="/entrar"
            className="inline-flex min-h-11 items-center justify-center self-start rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
          >
            Entrar o crear cuenta
          </Link>
        </Notice>
      ) : null}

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
              doneContext={doneContext}
            />
          ))
        )}
      </section>
    </div>
  );
}
