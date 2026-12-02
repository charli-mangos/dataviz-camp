/**
 * Una entrada de leyenda dentro de un SVG (Diseño 5.2.7): el cuadrado de la
 * serie y su nombre, alineados por la derecha.
 *
 * Se coloca justo encima de la columna de cifras de esa serie, así que el
 * nombre y el número que le corresponde se leen juntos y no hay que casar
 * colores de memoria (Diseño 5.2.1). El texto va con tokens de texto, nunca
 * con el color de la serie (Diseño 5.2.6).
 *
 * Va al mismo tamaño que las cifras, porque ningún texto del gráfico baja de
 * 11 px renderizados (Diseño 5.2.9): se distingue por color, no por tamaño.
 */
export type ChartLegendEntryProps = {
  /** Donde acaba la entrada: la misma x que su columna de cifras. */
  endX: number;
  /** Centro vertical de la entrada, en unidades del viewBox. */
  centerY: number;
  /** Ancho aproximado del nombre, para colocar el cuadrado a su izquierda. */
  textWidth: number;
  /** Clase de relleno del slot de la paleta (Diseño 5.1). */
  fill: string;
  children: string;
};

/** Lado del cuadrado de la serie, en unidades del viewBox. */
export const LEGEND_SWATCH = 8;

export function ChartLegendEntry({
  endX,
  centerY,
  textWidth,
  fill,
  children,
}: ChartLegendEntryProps) {
  return (
    <g>
      <rect
        x={endX - textWidth - LEGEND_SWATCH - 4}
        y={centerY - LEGEND_SWATCH / 2 - 2}
        width={LEGEND_SWATCH}
        height={LEGEND_SWATCH}
        className={fill}
      />

      <text
        x={endX}
        y={centerY}
        textAnchor="end"
        dominantBaseline="middle"
        className="fill-ink-soft font-mono text-sm"
      >
        {children}
      </text>
    </g>
  );
}
