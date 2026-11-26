import { CampusHeader } from "@/components/campus-header";
import { NextSessionPanel } from "@/components/next-session-panel";
import { RecordPanel } from "@/components/record-panel";
import { SubjectList } from "@/components/subject-list";
import { campusProgress, getSessions, getSubject, nextSession } from "@/lib/campus";

/**
 * Inicio: el expediente del alumno, la sesión que toca y las ocho asignaturas.
 *
 * Las sesiones hechas de cada persona viven en Supabase y se cablean en el
 * ciclo 3: hasta entonces el progreso se calcula con la lista vacía.
 */
const completedIds: readonly string[] = [];

export default function HomePage() {
  const progress = campusProgress(completedIds);
  const next = nextSession(completedIds);

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <CampusHeader />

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
