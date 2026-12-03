import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CampusBar } from "@/components/campus-bar";
import { CampusMain } from "@/components/campus-main";
import { SessionDetail } from "@/components/session-detail";
import { getAuthState } from "@/lib/auth";
import { getSession, getSessionNeighbours, getSubject } from "@/lib/campus";
import { getCompletedSessions } from "@/lib/completed-sessions";
import { completedSet } from "@/lib/progress";
import { firstParam, type RawSearchParams } from "@/lib/search-params";
import {
  PROGRESS_WARNING,
  WARNING_PARAM,
  type SessionDoneContext,
} from "@/lib/session-done";

/**
 * La pantalla de una sesión: `/sesiones/A1-03`.
 *
 * En la lista, una sesión es una fila con un desplegable; aquí es la pantalla
 * entera y el campus se aparta. Un id que no está en el temario da 404 con
 * `notFound()`, no una pantalla vacía: las 88 sesiones existen y cualquier otra
 * cosa es un enlace mal escrito.
 *
 * Es pública, como el resto del campus (`docs/DATOS.md` 4.2): sin cuenta se lee
 * la sesión entera, sólo que la casilla invita a entrar. El progreso se lee de
 * Supabase y, si no responde, la pantalla se enseña igual.
 */
type SesionPageProps = {
  /** El id de la sesión tal cual viene en la URL. */
  params: Promise<{ id: string }>;
  /** Sólo se mira `?aviso=progreso`, que es como vuelve un guardado fallido. */
  searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({
  params,
}: SesionPageProps): Promise<Metadata> {
  const { id } = await params;
  const session = getSession(id);

  if (session === null) {
    return { title: "Esa sesión no existe — dataViz" };
  }

  const subject = getSubject(session.subjectId);

  return {
    title: `${session.title} — dataViz`,
    description:
      subject === null
        ? `Sesión ${session.id} del campus, con sus pasos y sus recursos.`
        : `${subject.name}: los pasos y los recursos de la sesión ${session.id}.`,
  };
}

export default async function SesionPage({
  params,
  searchParams,
}: SesionPageProps) {
  const { id } = await params;
  const session = getSession(id);

  if (session === null) notFound();

  const auth = await getAuthState();
  const completed = await getCompletedSessions(auth);
  const saveFailed =
    firstParam((await searchParams)[WARNING_PARAM]) === PROGRESS_WARNING;

  /*
   * Al marcar se vuelve aquí mismo, no al listado: la Server Action le añade
   * el ancla de la sesión, que es el `id` de la cabecera.
   */
  const doneContext: SessionDoneContext = {
    completed: completedSet(completed.ids),
    signedIn: auth.user !== null,
    returnPath: `/sesiones/${session.id}`,
  };

  return (
    <>
      {/*
       * La cabecera fija sin secciones: aquí se trabaja una sesión, así que el
       * campus se aparta y deja la marca, la salida al listado y la cuenta.
       */}
      <CampusBar
        user={auth.user}
        back={{ href: `/sesiones#${session.id}`, label: "Todas las sesiones" }}
      />

      <CampusMain>
        <SessionDetail
          session={session}
          subject={getSubject(session.subjectId)}
          neighbours={getSessionNeighbours(session.id)}
          doneContext={doneContext}
          progressUnavailable={completed.unavailable}
          saveFailed={saveFailed}
        />
      </CampusMain>
    </>
  );
}
