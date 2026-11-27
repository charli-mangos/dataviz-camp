import { InstrumentLabel } from "@/components/instrument-label";
import { Panel } from "@/components/panel";
import { ProgressGrid } from "@/components/progress-grid";
import type { CampusProgress, Session } from "@/lib/campus";

/**
 * Expediente: las tres cifras grandes del campus (Diseño 2.6) y la rejilla de
 * progreso (Diseño 3.5).
 */
export type RecordPanelProps = {
  progress: CampusProgress;
  sessions: readonly Session[];
  completedIds: readonly string[];
  nextSessionId: string | null;
};

const HEADING_ID = "expediente";

type FigureProps = {
  label: string;
  value: string;
  /** Unidad de la cifra, p. ej. `h`: se pinta aparte, no dentro del número. */
  unit?: string;
};

function Figure({ label, value, unit }: FigureProps) {
  return (
    // Subrejilla: así las cifras comparten línea de base aunque la etiqueta de
    // al lado ocupe dos renglones.
    <div className="grid gap-1 sm:row-span-2 sm:grid-rows-subgrid">
      <InstrumentLabel as="dt">{label}</InstrumentLabel>
      <dd className="font-mono text-figure font-semibold whitespace-nowrap">
        {/* La unidad sale de la cifra: dentro de la monoespaciada tabular el
            espacio mide lo que un dígito y «220 h» se separaba de más. Aquí va
            aparte, más pequeña y de peso normal, como lo que es. */}
        <span className="tabular-nums">{value}</span>
        {unit === undefined ? null : (
          <span className="text-2xl font-normal"> {unit}</span>
        )}
      </dd>
    </div>
  );
}

export function RecordPanel({
  progress,
  sessions,
  completedIds,
  nextSessionId,
}: RecordPanelProps) {
  return (
    <Panel labelledBy={HEADING_ID}>
      <InstrumentLabel as="h2" id={HEADING_ID}>
        Expediente
      </InstrumentLabel>

      {/* En móvil las tres cifras se apilan: a 390 px no caben en una fila. */}
      <dl className="grid gap-4 sm:grid-cols-3 sm:grid-rows-[auto_auto] sm:items-end">
        <Figure
          label="Sesiones hechas"
          value={`${progress.done}/${progress.total}`}
        />
        <Figure
          label="Horas pendientes aprox."
          value={String(progress.hoursLeft)}
          unit="h"
        />
        <Figure
          label="Entregas conseguidas"
          value={`${progress.deliverablesDone}/${progress.deliverablesTotal}`}
        />
      </dl>

      <div className="flex flex-col gap-2 border-t border-line pt-4">
        <InstrumentLabel>Progreso por sesión</InstrumentLabel>

        <ProgressGrid
          sessions={sessions}
          completedIds={completedIds}
          nextSessionId={nextSessionId}
        />
      </div>
    </Panel>
  );
}
