import Link from "next/link";

import { CampusHeader } from "@/components/campus-header";
import { LearnPracticeChart } from "@/components/learn-practice-chart";
import { NextSessionPanel } from "@/components/next-session-panel";
import { Notice } from "@/components/notice";
import { RecordPanel } from "@/components/record-panel";
import { SubjectList } from "@/components/subject-list";
import { SubjectProgressChart } from "@/components/subject-progress-chart";
import { getAuthState } from "@/lib/auth";
import {
  campusProgress,
  getSessions,
  getSubject,
  getSubjects,
  nextSession,
} from "@/lib/campus";
import { subjectProgressData, subjectSplitData } from "@/lib/chart-data";
import { getCompletedSessions } from "@/lib/completed-sessions";

/**
 * Inicio: el expediente del alumno, la sesión que toca y las ocho asignaturas.
 *
 * Es pública (`docs/DATOS.md` 4.2): sin cuenta se ve el temario entero, sólo
 * que sin progreso. Las sesiones hechas salen de Supabase, y si no responde la
 * pantalla se enseña igual con un aviso en vez de caerse.
 */
export default async function HomePage() {
  const auth = await getAuthState();
  const completed = await getCompletedSessions(auth);

  const completedIds = completed.ids;
  const progress = campusProgress(completedIds);
  const next = nextSession(completedIds);

  const subjects = getSubjects();
  const sessions = getSessions();

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <CampusHeader
        user={auth.user}
        current="/"
        title="Data Viz Camp"
        intro="Máster en visualización y análisis de datos"
      />

      {/* La frase de arranque del artifact original, literal. */}
      <p className="max-w-[68ch] text-ink-soft">
        Cada sesión dura unas 2,5 h. Alterna aprender y practicar, sin fechas: haz
        las que puedas y márcalas.
      </p>

      {completed.unavailable ? (
        <Notice label="Aviso">
          <p>
            No se ha podido cargar tu progreso ahora mismo. El temario se ve
            entero; vuelve a probar en un momento.
          </p>
        </Notice>
      ) : null}

      {auth.user === null && !completed.unavailable ? (
        <Notice label="Sin cuenta">
          <p>
            Estás mirando el campus sin cuenta, así que no hay progreso que
            enseñar. Entra para marcar las sesiones que vayas haciendo.
          </p>

          <Link
            href="/entrar"
            className="inline-flex min-h-11 items-center justify-center self-start rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
          >
            Entrar o crear cuenta
          </Link>
        </Notice>
      ) : null}

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <RecordPanel
          progress={progress}
          sessions={sessions}
          completedIds={completedIds}
          nextSessionId={next?.id ?? null}
        />

        <NextSessionPanel
          session={next}
          subject={next === null ? null : getSubject(next.subjectId)}
        />
      </div>

      {/*
       * Los gráficos de Inicio (Diseño 5.3.1 y 5.3.3). Una columna hasta
       * 1024 px y dos a partir de ahí: el SVG se queda entre 318 y 480 px de
       * ancho en los tres tamaños de Diseño 4.1.
       */}
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <SubjectProgressChart
          data={subjectProgressData(subjects, sessions, completedIds)}
        />

        <LearnPracticeChart data={subjectSplitData(subjects, sessions)} />
      </div>

      <SubjectList completedIds={completedIds} />
    </main>
  );
}
