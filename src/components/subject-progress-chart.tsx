import { ChartBlock } from "@/components/chart-block";
import { barLength, maxValue } from "@/lib/chart-scale";
import { progressTotals, type SubjectProgressDatum } from "@/lib/chart-data";

/**
 * Progreso por asignatura (Diseño 5.3.1): barras horizontales, una por
 * asignatura, en un solo tono (`--done`) porque es magnitud y no identidad
 * (Diseño 5.1.3).
 *
 * El hueco de cada barra mide lo que mide la asignatura, así que se comparan
 * sesiones y no porcentajes: A4 (14 sesiones) tiene un hueco más largo que A7
 * (4). La cifra `7/14 · 50%` va escrita a la derecha de cada barra
 * (Diseño 5.2.1), que es la única vía de leer el dato: el color no lo es.
 */
export type SubjectProgressChartProps = {
  data: readonly SubjectProgressDatum[];
};

/* Geometría, en unidades del viewBox (Diseño 5.2.4 y 5.2.5). */
const WIDTH = 400;
const ROW = 26;
const BAR = 10;
const TRACK_X = 38;
const TRACK_WIDTH = 232;

const TITLE_ID = "grafico-progreso-asignatura";

export function SubjectProgressChart({ data }: SubjectProgressChartProps) {
  const totals = progressTotals(data);
  const scale = maxValue(data.map((item) => item.total));
  const height = Math.max(data.length * ROW, ROW);

  // En singular cuando sólo hay una: el nombre accesible también se lee.
  const where =
    data.length === 1 ? "1 asignatura" : `${data.length} asignaturas`;
  const label = `Progreso por asignatura: ${totals.done} de ${totals.total} sesiones hechas (${totals.percent}%), repartidas en ${where}`;

  return (
    <ChartBlock
      eyebrow="Expediente"
      title="Progreso por asignatura"
      id={TITLE_ID}
      intro={`Llevas ${totals.done} de ${totals.total} sesiones. Cada hueco mide lo que mide la asignatura.`}
      table={{
        caption: label,
        columns: ["Asignatura", "Hechas", "Total", "%"],
        rows: data.map((item) => ({
          header: `${item.subjectId} · ${item.name}`,
          cells: [String(item.done), String(item.total), `${item.percent}%`],
        })),
      }}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="h-auto w-full"
      >
        {data.map((item, index) => {
          const y = index * ROW;
          const track = barLength(item.total, scale, TRACK_WIDTH);
          const done = barLength(item.done, scale, TRACK_WIDTH);

          return (
            <g key={item.subjectId}>
              <text
                x={0}
                y={y + ROW / 2}
                dominantBaseline="middle"
                className="fill-ink-soft font-mono text-sm"
              >
                {item.subjectId}
              </text>

              {/* Hueco de la asignatura: lo que le queda por hacer. */}
              <rect
                x={TRACK_X}
                y={y + (ROW - BAR) / 2}
                width={track}
                height={BAR}
                className="fill-surface-sunk"
              />

              <rect
                x={TRACK_X}
                y={y + (ROW - BAR) / 2}
                width={done}
                height={BAR}
                className="fill-done"
              />

              <text
                x={WIDTH}
                y={y + ROW / 2}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-ink font-mono text-sm font-medium tabular-nums"
              >
                {item.done}/{item.total} · {item.percent}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartBlock>
  );
}
