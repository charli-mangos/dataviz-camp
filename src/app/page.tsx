import { CampusHeader } from "@/components/campus-header";
import { NextSessionPanel } from "@/components/next-session-panel";
import { RecordPanel } from "@/components/record-panel";
import { SubjectList } from "@/components/subject-list";
import { campusProgress, getSessions, getSubject, nextSession } from "@/lib/campus";
import { getCompletedSessionIds } from "@/lib/completed-sessions";

/**
 * Inicio: el expediente del alumno, la sesión que toca y las ocho asignaturas.
 *
 * Las sesiones hechas de cada persona las da `getCompletedSessionIds()`, que
 * hoy devuelve la lista vacía y en el ciclo 3 las leerá de Supabase.
 */
export default function HomePage() {
  const completedIds = getCompletedSessionIds();
  const progress = campusProgress(completedIds);
  const next = nextSession(completedIds);

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <CampusHeader />

      {/* La frase de arranque del artifact original, literal. */}
      <p className="text-ink-soft">
        Cada sesión dura unas 2,5 h. Alterna aprender y practicar, sin fechas: haz
        las que puedas y márcalas.
      </p>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <RecordPanel
          progress={progress}
          sessions={getSessions()}
          completedIds={completedIds}
          nextSessionId={next?.id ?? null}
        />

        <NextSessionPanel
          session={next}
          subject={next === null ? null : getSubject(next.subjectId)}
        />
      </div>

      <SubjectList completedIds={completedIds} />
    </main>
  );
}
