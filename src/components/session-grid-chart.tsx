import { ChartDataTable } from "@/components/chart-data-table";
import { InstrumentLabel } from "@/components/instrument-label";
import { ProgressGrid } from "@/components/progress-grid";
import { sessionStateCounts } from "@/lib/chart-data";
import type { Session } from "@/lib/campus";

/**
 * La rejilla de las 88 sesiones (Diseño 5.3.2), con lo que la v2 le añade: la
 * leyenda escrita de sus tres estados (Diseño 5.2.1) y su tabla equivalente
 * (Diseño 5.2.2). Los colores son los nuevos y salen de la propia rejilla:
 * hecha `--done`, la siguiente `--accent`.
 *
 * Va dentro del bloque del expediente, así que no lleva borde propio: el
 * bloque ya es el recuadro (Diseño 3.1).
 */
export type SessionGridChartProps = {
  sessions: readonly Session[];
  completedIds: readonly string[];
  /** La sesión que toca ahora: la única celda con el acento. */
  nextSessionId: string | null;
};

type KeyProps = {
  /** Clase de fondo de la muestra: siempre un token (directriz 3.9). */
  swatch: string;
  children: string;
};

function Key({ swatch, children }: KeyProps) {
  return (
    <li className="flex items-center gap-2">
      <span aria-hidden="true" className={`size-cell shrink-0 rounded-cell ${swatch}`} />

      <span className="font-mono text-label font-medium tracking-label text-ink-soft tabular-nums uppercase">
        {children}
      </span>
    </li>
  );
}

export function SessionGridChart({
  sessions,
  completedIds,
  nextSessionId,
}: SessionGridChartProps) {
  const counts = sessionStateCounts(sessions, completedIds);

  return (
    <div className="flex flex-col gap-3 border-t border-line pt-4">
      <InstrumentLabel>Progreso por sesión</InstrumentLabel>

      <ProgressGrid
        sessions={sessions}
        completedIds={completedIds}
        nextSessionId={nextSessionId}
      />

      {/* La leyenda escrita: el color nunca es la única vía (Diseño 5.2.1). */}
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Key swatch="bg-done">{`Hechas ${counts.done}`}</Key>
        <Key swatch="bg-surface-sunk border border-line">
          {`Pendientes ${counts.pending}`}
        </Key>
        {nextSessionId === null ? null : <Key swatch="bg-accent">La siguiente</Key>}
      </ul>

      <ChartDataTable
        caption={`Las ${counts.total} sesiones del campus por estado: ${counts.done} hechas y ${counts.pending} pendientes`}
        columns={["Estado", "Sesiones"]}
        rows={[
          { header: "Hechas", cells: [String(counts.done)] },
          { header: "Pendientes", cells: [String(counts.pending)] },
          { header: "Total", cells: [String(counts.total)] },
        ]}
      />
    </div>
  );
}
