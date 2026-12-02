import { ChartBlock } from "@/components/chart-block";
import type { CategoryDatum } from "@/lib/chart-data";
import type { ResourceCost } from "@/lib/campus";
import { stackSegments } from "@/lib/chart-scale";
import { dataFill } from "@/lib/chart-series";

/**
 * Coste de los recursos (Diseño 5.3.5): una sola barra apilada con los tres
 * tramos en orden, con 2 px de hueco entre ellos (Diseño 5.2.4).
 *
 * Los dos tramos pequeños (2 baratos y 1 de pago) no tienen sitio para una
 * cifra dentro, así que las tres van escritas debajo, con su nombre y su
 * cuadrado de color (Diseño 5.2.1). Sobre el tramo no se escribe: el texto de
 * un gráfico va con tokens de texto (Diseño 5.2.6) y encima del relleno no
 * llegaría al contraste de la directriz 3.5.
 */
export type ResourceCostChartProps = {
  data: readonly CategoryDatum<ResourceCost>[];
  /** Cuántos recursos tiene la biblioteca entera. */
  total: number;
};

/** Etiqueta visible de cada tramo, como en el resto de la interfaz. */
const COST_LABELS: Record<ResourceCost, string> = {
  gratis: "Gratis",
  barato: "Barato",
  pago: "De pago",
};

/* Geometría, en unidades del viewBox. */
const WIDTH = 400;
const BAR = 28;
const LEGEND_TOP = 48;
const LEGEND_ROW = 20;
const SWATCH = 8;

const TITLE_ID = "grafico-recursos-coste";

export function ResourceCostChart({ data, total }: ResourceCostChartProps) {
  const segments = stackSegments(
    data.map((item) => item.value),
    WIDTH,
  );

  const height = LEGEND_TOP + Math.max(data.length, 1) * LEGEND_ROW;

  const parts = data
    .map((item) => `${COST_LABELS[item.id].toLowerCase()} ${item.value} (${item.percent}%)`)
    .join(", ");
  const label = `Coste de los recursos: de ${total} recursos del máster, ${parts}`;

  const free = data.find((item) => item.id === "gratis");

  return (
    <ChartBlock
      eyebrow="Biblioteca"
      title="Coste de los recursos"
      id={TITLE_ID}
      intro={
        free === undefined
          ? `Los ${total} recursos del máster, por coste.`
          : `${free.value} de los ${total} recursos son gratis: el ${free.percent}% del máster.`
      }
      table={{
        caption: label,
        columns: ["Coste", "Recursos", "%"],
        rows: data.map((item) => ({
          header: COST_LABELS[item.id],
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
          const segment = segments[index];
          const y = LEGEND_TOP + index * LEGEND_ROW;

          return (
            <g key={item.id}>
              {segment === undefined ? null : (
                <rect
                  x={segment.offset}
                  y={0}
                  width={segment.length}
                  height={BAR}
                  className={dataFill(index)}
                />
              )}

              <rect
                x={0}
                y={y - SWATCH}
                width={SWATCH}
                height={SWATCH}
                className={dataFill(index)}
              />

              <text
                x={SWATCH + 6}
                y={y}
                dominantBaseline="alphabetic"
                className="fill-ink-soft font-mono text-sm"
              >
                {COST_LABELS[item.id]}
              </text>

              <text
                x={WIDTH}
                y={y}
                textAnchor="end"
                dominantBaseline="alphabetic"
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
