import type { ReactNode } from "react";

/**
 * Bloque (Diseño 3.1): fondo `--surface`, borde de 1 px, radio 2 px y relleno
 * de 20 px. Sin sombra: la separación es la línea (Diseño 1.2).
 */
export type PanelProps = {
  children: ReactNode;
  /** `article` cuando el bloque es una pieza independiente, como una asignatura. */
  as?: "section" | "article";
  /** Id del encabezado que da nombre al bloque, para `aria-labelledby`. */
  labelledBy?: string;
  /** Bloque enfatizado: borde de tinta (`--line-strong`, Diseño 2.1). */
  emphasis?: boolean;
};

export function Panel({
  children,
  as: Tag = "section",
  labelledBy,
  emphasis = false,
}: PanelProps) {
  return (
    <Tag
      aria-labelledby={labelledBy}
      className={`flex flex-col gap-4 rounded-block border bg-surface p-5 ${
        emphasis ? "border-line-strong" : "border-line"
      }`}
    >
      {children}
    </Tag>
  );
}
