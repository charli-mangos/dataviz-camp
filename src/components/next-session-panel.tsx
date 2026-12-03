import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import { Panel } from "@/components/panel";
import { SessionMarks } from "@/components/session-marks";
import { sessionCode } from "@/lib/session-code";
import type { Session, Subject } from "@/lib/campus";

/**
 * La sesión que toca ahora, en el bloque enfatizado de la pantalla.
 *
 * El botón dice «Ir a la sesión» y no «Abrir sesión»: en español eso último
 * significa también entrar en la cuenta, y este panel sale precisamente cuando
 * ya has entrado.
 *
 * Y lleva a la pantalla de la sesión, no al ancla del listado: ahora que cada
 * sesión tiene la suya, mandar a la lista era dejar el trabajo a medias.
 */
export type NextSessionPanelProps = {
  session: Session | null;
  subject: Subject | null;
};

const HEADING_ID = "siguiente-sesion";

export function NextSessionPanel({ session, subject }: NextSessionPanelProps) {
  if (session === null) {
    return (
      <Panel labelledBy={HEADING_ID} emphasis>
        <InstrumentLabel as="h2" id={HEADING_ID}>
          Tu siguiente sesión
        </InstrumentLabel>

        <p className="font-serif text-xl font-semibold tracking-tight">
          Has terminado todas las sesiones.
        </p>
      </Panel>
    );
  }

  const firstStep = session.steps[0];

  return (
    <Panel labelledBy={HEADING_ID} emphasis>
      <InstrumentLabel as="h2" id={HEADING_ID}>
        Tu siguiente sesión
      </InstrumentLabel>

      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-sm font-medium tracking-label tabular-nums">
          {sessionCode(session)}
        </span>

        <SessionMarks type={session.type} flag={session.flag} />
      </div>

      <h3 className="font-serif text-xl font-semibold tracking-tight">{session.title}</h3>

      {subject !== null ? (
        <p className="text-ink-soft">{subject.name}</p>
      ) : null}

      {firstStep !== undefined ? <p>{firstStep}</p> : null}

      <Link
        href={`/sesiones/${session.id}`}
        className="inline-flex min-h-11 items-center justify-center self-start rounded-block bg-accent px-4 text-sm font-medium text-on-accent active:bg-ink active:text-paper"
      >
        Ir a la sesión
      </Link>
    </Panel>
  );
}
