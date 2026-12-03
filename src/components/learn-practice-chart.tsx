import { ChartBlock } from "@/components/chart-block";
import { ChartLegendEntry } from "@/components/chart-legend-entry";
import { splitTotals, type SubjectSplitDatum } from "@/lib/chart-data";
import { barLength, maxValue, stackSegments } from "@/lib/chart-scale";
import { dataFill } from "@/lib/chart-series";

/**
 * Aprender y practicar por asignatura (Diseño 5.3.3): barras apiladas de dos
 * series, los slots 1 y 3 de la paleta de datos (Diseño 5.1), con leyenda
 * (Diseño 5.2.7) y las dos cifras escritas en cada fila (Diseño 5.2.1).
 *
 * La leyenda va justo encima de su columna de cifras: así el nombre de la serie
 * y el número que le corresponde se leen juntos, sin tener que casar colores.
 */
export type LearnPracticeChartProps = {
  data: readonly SubjectSplitDatum[];
};

/* Geometría, en unidades del viewBox. */
const WIDTH = 400;
const HEADER = 22;
const ROW = 26;
const BAR = 12;
const TRACK_X = 38;
const TRACK_WIDTH = 176;

/** Fin de cada columna de cifras, donde acaba también su leyenda. */
const LEARN_X = 300;
const PRACTICE_X = WIDTH;

/** Ancho aproximado de un nombre de serie en mono de 14 px (Diseño 5.2.9). */
const LEGEND_TEXT = { learn: 68, practice: 76 } as const;

const TITLE_ID = "grafico-aprender-practicar";

export function LearnPracticeChart({ data }: LearnPracticeChartProps) {
  const totals = splitTotals(data);
  const scale = maxValue(data.map((item) => item.total));
  const height = HEADER + Math.max(data.length * ROW, ROW);

  const label = `Aprender y practicar por asignatura: ${totals.learn} sesiones de aprender y ${totals.practice} de practicar, sobre ${totals.total} en total`;

  return (
    <ChartBlock
      eyebrow="Reparto"
      title="Aprender y practicar"
      id={TITLE_ID}
      intro={`El campus alterna las dos: ${totals.learn} sesiones de aprender y ${totals.practice} de practicar.`}
      table={{
        caption: label,
        columns: ["Asignatura", "Aprender", "Practicar", "Total"],
        rows: data.map((item) => ({
          header: `${item.subjectId} · ${item.name}`,
          cells: [String(item.learn), String(item.practice), String(item.total)],
        })),
      }}
    >
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="h-auto w-full"
      >
        <ChartLegendEntry
          endX={LEARN_X}
          centerY={HEADER / 2}
          textWidth={LEGEND_TEXT.learn}
          fill={dataFill(0)}
        >
          Aprender
        </ChartLegendEntry>

        <ChartLegendEntry
          endX={PRACTICE_X}
          centerY={HEADER / 2}
          textWidth={LEGEND_TEXT.practice}
          fill={dataFill(2)}
        >
          Practicar
        </ChartLegendEntry>

        {data.map((item, index) => {
          const y = HEADER + index * ROW;
          const span = barLength(item.total, scale, TRACK_WIDTH);
          const [learn, practice] = stackSegments([item.learn, item.practice], span);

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

              {learn === undefined ? null : (
                <rect
                  x={TRACK_X + learn.offset}
                  y={y + (ROW - BAR) / 2}
                  width={learn.length}
                  height={BAR}
                  className={dataFill(0)}
                />
              )}

              {practice === undefined ? null : (
                <rect
                  x={TRACK_X + practice.offset}
                  y={y + (ROW - BAR) / 2}
                  width={practice.length}
                  height={BAR}
                  className={dataFill(2)}
                />
              )}

              <text
                x={LEARN_X}
                y={y + ROW / 2}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-ink font-mono text-sm font-medium tabular-nums"
              >
                {item.learn}
              </text>

              <text
                x={PRACTICE_X}
                y={y + ROW / 2}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-ink font-mono text-sm font-medium tabular-nums"
              >
                {item.practice}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartBlock>
  );
}
