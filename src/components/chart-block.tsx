import type { ReactNode } from "react";

import {
  ChartDataTable,
  type ChartDataTableProps,
} from "@/components/chart-data-table";
import { InstrumentLabel } from "@/components/instrument-label";

/**
 * El bloque de un gráfico (Diseño 3.1 y 5.2): antetítulo en mono, titular en
 * serif, entradilla, el SVG y su tabla equivalente.
 *
 * Es un `<figure>` con su `<figcaption>`: el gráfico y lo que lo explica son
 * la misma pieza. Sin sombra y con borde de 1 px, como el resto de bloques.
 */
export type ChartBlockProps = {
  /** Antetítulo en monoespaciada (Diseño 1.5). */
  eyebrow: string;
  /** Titular del bloque, en serif (Diseño 2.6). */
  title: string;
  /** Id del titular, para enlazarlo desde el gráfico. */
  id: string;
  /** La entradilla: qué cuenta el gráfico, con su cifra. */
  intro: string;
  /** El SVG, escrito a mano y generado en servidor (Diseño 5.2.8). */
  children: ReactNode;
  table: ChartDataTableProps;
};

export function ChartBlock({
  eyebrow,
  title,
  id,
  intro,
  children,
  table,
}: ChartBlockProps) {
  return (
    <figure className="flex min-w-0 flex-col gap-4 rounded-block border border-line bg-surface p-5">
      <figcaption className="flex flex-col gap-2">
        <InstrumentLabel>{eyebrow}</InstrumentLabel>

        <h2 id={id} className="font-serif text-xl font-semibold tracking-tight">
          {title}
        </h2>

        <p className="text-ink-soft">{intro}</p>
      </figcaption>

      {/*
       * El SVG escala con su ancho, así que se le pone tope: por encima de
       * 480 px el texto de dentro empezaría a inflarse (Diseño 5.2.6). Por
       * abajo manda el suelo de 11 px renderizados (Diseño 5.2.9): a 390 px el
       * SVG mide 316 y la escala es 0,79, así que el texto más pequeño del
       * gráfico va a 14 unidades del viewBox, nunca a 12.
       */}
      <div className="w-full max-w-[480px]">{children}</div>

      <ChartDataTable {...table} />
    </figure>
  );
}
