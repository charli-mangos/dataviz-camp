import { SessionRow } from "@/components/session-row";
import type { Session, Subject } from "@/lib/campus";
import type { ProgressCount } from "@/lib/progress";
import { WITHOUT_ACCOUNT, type SessionDoneContext } from "@/lib/session-done";

/**
 * Un grupo del listado: una asignatura y sus sesiones visibles.
 *
 * La cabecera lleva el código en monoespaciada (las asignaturas no tienen color
 * propio, Diseño 2.4), el nombre y el recuento de hechas sobre el total de la
 * asignatura, que no depende de los filtros.
 */
export type SessionGroupProps = {
  subject: Subject;
  /** Las sesiones que han pasado los filtros, en el orden del fichero. */
  sessions: readonly Session[];
  /** Progreso de la asignatura completa: `3/14 hechas`. */
  progress: ProgressCount;
  /**
   * Qué está hecho y a dónde volver al marcar. Sin él se pinta el grupo como
   * se ve sin cuenta: nada hecho y las casillas invitando a entrar.
   */
  doneContext?: SessionDoneContext;
};

export function SessionGroup({
  subject,
  sessions,
  progress,
  doneContext = WITHOUT_ACCOUNT,
}: SessionGroupProps) {
  const headingId = `grupo-${subject.id}`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line-strong pb-2">
        <span className="font-mono text-sm font-medium tracking-label">
          {subject.id}
        </span>

        <h3 id={headingId} className="font-serif text-xl font-semibold tracking-tight">
          {subject.name}
        </h3>

        <span className="ml-auto font-mono text-label font-medium tracking-label text-ink-soft tabular-nums uppercase">
          {progress.done}/{progress.total} hechas
        </span>
      </div>

      <ul className="flex flex-col">
        {sessions.map((session) => (
          <SessionRow key={session.id} session={session} doneContext={doneContext} />
        ))}
      </ul>
    </section>
  );
}
