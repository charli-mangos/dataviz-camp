/**
 * La tabla equivalente de un gráfico (Diseño 5.2.2).
 *
 * El campus funciona sin JavaScript, así que no hay tooltips: lo que en otro
 * sitio estaría escondido detrás del ratón va escrito aquí. Va dentro de un
 * `<details>`, que se abre con un toque o con el teclado y no necesita ningún
 * script.
 */
export type ChartTableRow = {
  /** Primera celda: encabezado de la fila (la categoría). */
  header: string;
  /** Las celdas de cifras, en el orden de las columnas. */
  cells: readonly string[];
};

export type ChartDataTableProps = {
  /** Resumen de la tabla para quien no ve el gráfico. */
  caption: string;
  /** Encabezados, empezando por el de la columna de categorías. */
  columns: readonly string[];
  rows: readonly ChartTableRow[];
};

const CELL = "border-t border-line px-2 py-2 text-left align-top";

export function ChartDataTable({ caption, columns, rows }: ChartDataTableProps) {
  const [first, ...figures] = columns;

  return (
    <details className="border-t border-line">
      <summary className="flex min-h-11 cursor-pointer list-none items-center font-mono text-label font-medium tracking-label text-ink-soft uppercase [&::-webkit-details-marker]:hidden">
        Ver los datos
      </summary>

      {/* A 390 px la tabla se desplaza dentro de su bloque, no la página
          entera (Diseño 4.5). */}
      <div className="overflow-x-auto pb-2">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">{caption}</caption>

          <thead>
            <tr>
              <th scope="col" className={`${CELL} font-mono text-label tracking-label text-ink-soft uppercase`}>
                {first}
              </th>

              {figures.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className={`${CELL} font-mono text-label tracking-label text-ink-soft uppercase`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.header}>
                <th scope="row" className={`${CELL} font-normal`}>
                  {row.header}
                </th>

                {row.cells.map((cell, index) => (
                  <td
                    // La clave es la posición: dos columnas pueden repetir cifra.
                    key={index}
                    className={`${CELL} font-mono tabular-nums whitespace-nowrap`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
