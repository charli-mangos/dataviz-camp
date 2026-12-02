/**
 * Geometría de los gráficos: de la cifra a la longitud del SVG.
 *
 * Módulo puro (sin React, sin datos del campus): sólo aritmética de escalas,
 * para poder probar cada gráfico sin renderizarlo (directriz 5.5). Las
 * longitudes van en unidades del `viewBox`, que a escala 1 son píxeles.
 */

/**
 * Hueco de superficie entre tramos apilados y entre barras contiguas
 * (Diseño 5.2.4).
 */
export const SEGMENT_GAP = 2;

/** El valor más alto de la serie, o 0 si no hay ninguno. */
export function maxValue(values: readonly number[]): number {
  return values.reduce((top, value) => Math.max(top, value), 0);
}

/**
 * Longitud de una barra dentro de un hueco de `span` unidades.
 *
 * Un máximo de 0 (una asignatura sin sesiones, un filtro sin resultados)
 * devuelve 0: el gráfico se ve a cero en vez de romperse (Diseño 5.3.1).
 */
export function barLength(value: number, max: number, span: number): number {
  if (max <= 0 || span <= 0) return 0;
  return (Math.max(value, 0) / max) * span;
}

export type Segment = {
  /** Desplazamiento del tramo desde el origen de la barra. */
  offset: number;
  length: number;
};

/**
 * Tramos de una barra apilada que ocupa `span` unidades en total, con su hueco
 * de superficie entre tramos.
 *
 * El hueco se descuenta del espacio repartible, así que la barra mide `span`
 * exactamente. Un tramo que vale 0 no deja hueco: sería un agujero que no
 * representa nada.
 */
export function stackSegments(
  values: readonly number[],
  span: number,
  gap: number = SEGMENT_GAP,
): readonly Segment[] {
  const positive = values.map((value) => Math.max(value, 0));
  const total = positive.reduce((sum, value) => sum + value, 0);
  const gaps = Math.max(positive.filter((value) => value > 0).length - 1, 0);
  const usable = Math.max(span - gaps * gap, 0);

  let offset = 0;

  return positive.map((value) => {
    const length = total <= 0 ? 0 : (value / total) * usable;
    const segment: Segment = { offset, length };

    offset += length;
    if (length > 0) offset += gap;

    return segment;
  });
}
