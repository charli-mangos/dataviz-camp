import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import { SessionDoneToggle } from "@/components/session-done-toggle";
import { SessionMarks } from "@/components/session-marks";
import { SessionResources } from "@/components/session-resources";
import type { Session } from "@/lib/campus";
import { sessionNumber } from "@/lib/session-code";
import { WITHOUT_ACCOUNT, type SessionDoneContext } from "@/lib/session-done";

/**
 * Una sesión del listado: número, título enlazado, marcas y el desplegable con
 * los pasos, el resultado y los recursos.
 *
 * El título lleva a su pantalla (`/sesiones/A1-03`), que es donde se trabaja la
 * sesión; el desplegable se queda para echar un vistazo sin salir de la lista.
 * En un `<summary>` cabe un enlace y el navegador distingue los dos gestos: al
 * tocar el título se navega, al tocar el resto se abre o se cierra.
 *
 * El `<summary>` entero mide 44 px de alto y el enlace del título otros 44
 * dentro de él (directriz 3.2). Nada de JavaScript abriendo cosas por su cuenta
 * (Diseño 4.4). La fila lleva el `id` de la sesión para que los enlaces de
 * Inicio (`/sesiones#A1-01`) salten hasta aquí, y `:target` la señala.
 *
 * El `scroll-mt` es lo que mide la cabecera fija (Diseño 3.9), que si no taparía
 * la fila a la que se acaba de saltar: 96 px desde 768, donde la barra va en
 * una fila y ocupa 69, y 144 px por debajo, donde se parte en dos y ocupa 121.
 * El punto de ruptura es el de la barra, no otro. Van holgados a propósito,
 * para que un redondeo del navegador no deje la fila a medio tapar.
 */

/**
 * El acordeón, sin una línea de JavaScript: todos los desplegables de sesión
 * comparten `name`, así que el navegador cierra el que estuviera abierto al
 * abrir otro. Es un grupo único para todo el listado y no uno por asignatura:
 * lo que se quería evitar es perderse en una lista de 88, y un desplegable que
 * se queda abierto tres asignaturas más arriba es justo eso.
 *
 * Donde `name` no esté soportado se ignora y pueden quedarse varios abiertos,
 * que es exactamente lo que pasaba antes: degrada a lo de ahora.
 *
 * Las tablas de los gráficos («Ver los datos») **no** entran en este grupo: son
 * otra cosa y no se estorban entre ellas.
 */
export const SESSION_DETAILS_GROUP = "sesion-del-listado";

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
      className="scroll-mt-36 border-t border-line target:border-l-2 target:border-l-accent target:pl-2 md:scroll-mt-24"
    >
      <div className="flex items-start">
        {/* La casilla de «hecha» (Diseño 3.4), en el hueco de 44 px. */}
        <SessionDoneToggle
          session={session}
          done={doneContext.completed.has(session.id)}
          signedIn={doneContext.signedIn}
          returnPath={doneContext.returnPath}
        />

        <details name={SESSION_DETAILS_GROUP} className="group min-w-0 flex-1">
          {/*
           * Rejilla de tres columnas: el número, lo que puede partirse en
           * varias líneas y el signo, que se queda pegado a la derecha sin
           * caerse a un renglón suyo cuando el título es largo.
           */}
          {/*
           * `py-1` por arriba y por abajo: con el enlace del título a 44 px,
           * deja los 8 px de separación que pide Diseño 4.3 entre el título de
           * una fila y el de la siguiente.
           */}
          <summary className="grid min-h-11 cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-3 py-1 pr-2 [&::-webkit-details-marker]:hidden">
            <span className="font-mono text-sm font-medium tabular-nums text-ink-soft">
              {sessionNumber(session)}
            </span>

            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link
                href={`/sesiones/${session.id}`}
                className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 active:bg-ink active:text-paper"
              >
                {session.title}
              </Link>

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
