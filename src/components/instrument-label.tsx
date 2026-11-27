import type { ReactNode } from "react";

/**
 * Etiqueta de instrumento (Diseño 1.5): mono, mayúsculas, 11 px y
 * `letter-spacing` de 0.08em. Rotula secciones, campos y cifras.
 */
export type InstrumentLabelProps = {
  children: ReactNode;
  /** Elemento HTML a usar: encabezado cuando rotula un bloque. */
  as?: "span" | "p" | "dt" | "h2" | "h3" | "h4";
  id?: string;
};

export function InstrumentLabel({
  children,
  as: Tag = "span",
  id,
}: InstrumentLabelProps) {
  return (
    <Tag
      id={id}
      className="font-mono text-label font-medium tracking-label text-ink-soft uppercase"
    >
      {children}
    </Tag>
  );
}
