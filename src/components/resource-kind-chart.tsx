import { ChartBlock } from "@/components/chart-block";
import type { CategoryDatum } from "@/lib/chart-data";
import type { ResourceKind, ResourceKindLabels } from "@/lib/campus";
import { barLength, maxValue } from "@/lib/chart-scale";
import { dataFill } from "@/lib/chart-series";

/**
 * Recursos por tipo (Diseño 5.3.4): barras horizontales, las cinco categorías
 * del modelo de datos con sus cifras.
 *
 * Son identidad, no magnitud, así que llevan la paleta categórica en el orden
 * de los slots (Diseño 5.1.3 y 5.1.1). Van en el orden canónico del dato y no
 * por tamaño: el color sigue a la categoría, no a su posición (Diseño 5.1.2).
 * El nombre va a la izquierda y la cifra al final de su barra (Diseño 5.2.1).
 */
export type ResourceKindChartProps = {
  data: readonly CategoryDatum<ResourceKind>[];
  /** Nombre visible de cada tipo, que trae el contenido del campus. */
  labels: ResourceKindLabels;
  /** Cuántos recursos tiene la biblioteca entera. */
  total: number;
};

/* Geometría, en unidades del viewBox. */
const WIDTH = 400;
const ROW = 28;
const BAR = 12;
const TRACK_X = 102;
const TRACK_WIDTH = 190;
const FIGURE_GAP = 6;

const TITLE_ID = "grafico-recursos-tipo";

export function ResourceKindChart({ data, labels, total }: ResourceKindChartProps) {
  const scale = maxValue(data.map((item) => item.value));
  const height = Math.max(data.length * ROW, ROW);

  const parts = data.map((item) => `${labels[item.id]} ${item.value}`).join(", ");
  const label = `Recursos por tipo: ${total} recursos del campus; ${parts}`;

  return (
    <ChartBlock
      eyebrow="Biblioteca"
      title="Recursos por tipo"
      id={TITLE_ID}
      intro={`Los ${total} recursos del campus, por tipo. Los filtros no cambian este gráfico.`}
      table={{
        caption: label,
        columns: ["Tipo", "Recursos", "%"],
        rows: data.map((item) => ({
          header: labels[item.id],
          cells: [String(item.value), `${item.percent}%`],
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
          const length = barLength(item.value, scale, TRACK_WIDTH);

          return (
            <g key={item.id}>
              <text
                x={0}
                y={y + ROW / 2}
                dominantBaseline="middle"
                className="fill-ink-soft font-mono text-sm"
              >
                {labels[item.id]}
              </text>

              <rect
                x={TRACK_X}
                y={y + (ROW - BAR) / 2}
                width={length}
                height={BAR}
                className={dataFill(index)}
              />

              <text
                x={TRACK_X + length + FIGURE_GAP}
                y={y + ROW / 2}
                dominantBaseline="middle"
                className="fill-ink font-mono text-sm font-medium tabular-nums"
              >
                {item.value} · {item.percent}%
              </text>
            </g>
          );
        })}
      </svg>
    </ChartBlock>
  );
}
