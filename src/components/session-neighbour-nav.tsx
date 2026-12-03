import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import type { SessionNeighbours } from "@/lib/campus";
import { sessionCode } from "@/lib/session-code";

/**
 * La sesión anterior y la siguiente, al pie de la pantalla de una sesión.
 *
 * Cada una con su código y su título: desde dentro de una sesión se sigue el
 * temario sin volver al listado. En los extremos del campus falta una de las
 * dos y entonces no se pinta ese enlace (ni un hueco, ni un botón apagado).
 */
export type SessionNeighbourNavProps = {
  neighbours: SessionNeighbours;
};

const LINK =
  "flex min-h-11 flex-col justify-center gap-1 rounded-block border border-line bg-surface p-4 active:bg-ink active:text-paper";

export function SessionNeighbourNav({ neighbours }: SessionNeighbourNavProps) {
  const { previous, next } = neighbours;

  if (previous === null && next === null) return null;

  return (
    <nav
      aria-label="Sesiones contiguas"
      className="grid gap-6 border-t border-line pt-6 md:grid-cols-2"
    >
      {previous === null ? null : (
        <Link href={`/sesiones/${previous.id}`} className={LINK}>
          <InstrumentLabel>Sesión anterior</InstrumentLabel>

          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-sm font-medium tabular-nums">
              {sessionCode(previous)}
            </span>

            <span className="font-medium">{previous.title}</span>
          </span>
        </Link>
      )}

      {next === null ? null : (
        // Sin anterior, la siguiente se queda en su columna: así «siguiente»
        // está siempre a la derecha y no salta de sitio entre sesiones.
        <Link
          href={`/sesiones/${next.id}`}
          className={previous === null ? `${LINK} md:col-start-2` : LINK}
        >
          <InstrumentLabel>Sesión siguiente</InstrumentLabel>

          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-sm font-medium tabular-nums">
              {sessionCode(next)}
            </span>

            <span className="font-medium">{next.title}</span>
          </span>
        </Link>
      )}
    </nav>
  );
}
