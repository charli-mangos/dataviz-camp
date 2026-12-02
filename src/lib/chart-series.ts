/**
 * Los cinco slots de la paleta de datos como clases de relleno (Diseño 5.1).
 *
 * Se asignan en este orden y no se rotan: el orden es el mecanismo de seguridad
 * para daltonismo, no una preferencia estética (Diseño 5.1.1). A partir de cinco
 * series se agrupa o se parte el gráfico, nunca se genera un color nuevo.
 *
 * Son clases de Tailwind sobre los tokens `--data-1`…`--data-5`: ningún color
 * suelto en los componentes (directriz 3.9).
 */
export const DATA_FILL = [
  "fill-data-1",
  "fill-data-2",
  "fill-data-3",
  "fill-data-4",
  "fill-data-5",
] as const;

/** El relleno del slot `index`, contando desde 0. Fuera de rango, el primero. */
export function dataFill(index: number): string {
  return DATA_FILL[index] ?? DATA_FILL[0];
}
