import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import { SessionDoneToggle } from "@/components/session-done-toggle";
import { SessionMarks } from "@/components/session-marks";
import { SessionResources } from "@/components/session-resources";
import type { Session } from "@/lib/campus";
import { sessionNumber } from "@/lib/session-code";
import { WITHOUT_ACCOUNT, type SessionDoneContext } from "@/lib/session-done";

/**
 * Una sesión del listado: número, título, marcas y el desplegable con los
 * pasos, el resultado y los recursos.
 *
 * El `<summary>` entero es el objetivo táctil (44 px de alto) y el desplegable
 * sólo se abre al tocarlo: nada de JavaScript abriendo cosas por su cuenta
 * (Diseño 4.4). La fila lleva el `id` de la sesión para que los enlaces de
 * Inicio (`/sesiones#A1-01`) salten hasta aquí, y `:target` la señala.
 */
export type SessionRowProps = {
  session: Session;
  /**
   * Qué está hecho, si hay cuenta y a dónde volver al marcar. Sin él, la fila
   * se pinta como se ve sin cuenta.
   */
  doneContext?: SessionDoneContext;
};

export function SessionRow({
  session,
  doneContext = WITHOUT_ACCOUNT,
}: SessionRowProps) {
  return (
    <li
      id={session.id}
      className="scroll-mt-20 border-t border-line target:border-l-2 target:border-l-accent target:pl-2"
    >
      <div className="flex items-start">
        {/* La casilla de «hecha» (Diseño 3.4), en el hueco de 44 px. */}
        <SessionDoneToggle
          session={session}
          done={doneContext.completed.has(session.id)}
          signedIn={doneContext.signedIn}
          returnPath={doneContext.returnPath}
        />

        <details className="group min-w-0 flex-1">
          {/*
           * Rejilla de tres columnas: el número, lo que puede partirse en
           * varias líneas y el signo, que se queda pegado a la derecha sin
           * caerse a un renglón suyo cuando el título es largo.
           */}
          <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-3 py-2 pr-2 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-sm font-medium tabular-nums text-ink-soft">
              {sessionNumber(session)}
            </span>

            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-medium">{session.title}</span>

              <SessionMarks type={session.type} flag={session.flag} />

              {session.activityCode !== null ? (
                <span className="font-mono text-label font-medium tracking-label text-ink-soft">
                  {session.activityCode}
                </span>
              ) : null}
            </span>

            <span aria-hidden="true" className="font-mono text-base text-ink-soft">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>

          <div className="grid gap-4 pr-2 pb-4 lg:grid-cols-2">
            <div className="flex flex-col gap-2">
              <InstrumentLabel as="h4">Qué hacer</InstrumentLabel>

              <ol className="flex list-decimal flex-col gap-1 pl-5">
                {/* La clave es la posición: los pasos van en orden y no tienen
                    id propio, y dos sesiones podrían repetir un texto. */}
                {session.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              {session.outcome !== null ? (
                <div className="mt-2 flex flex-col gap-1 rounded-block border border-line bg-surface-sunk p-3">
                  <InstrumentLabel as="h4">Al terminar tendrás</InstrumentLabel>
                  <p>{session.outcome}</p>
                </div>
              ) : null}

              {/* La línea de ayuda del artifact original, que allí apuntaba a
                  `#metodo` y aquí a la vista de «Cómo trabajar». */}
              <p className="text-ink-soft">
                ¿Dudas sobre el cuaderno, el repo o cómo publicar?{" "}
                <Link
                  href="/como-trabajar"
                  className="inline-flex min-h-11 items-center text-link underline underline-offset-4 active:bg-ink active:text-paper"
                >
                  Cómo trabajar
                </Link>
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <InstrumentLabel as="h4">Recursos</InstrumentLabel>
              <SessionResources resourceIds={session.resourceIds} />
            </div>
          </div>
        </details>
      </div>
    </li>
  );
}
