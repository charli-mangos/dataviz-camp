import type { ReactNode } from "react";

import { InstrumentLabel } from "@/components/instrument-label";

/**
 * Aviso discreto: rectángulo hundido con borde de 1 px, su etiqueta de
 * instrumento y el texto que lo explica.
 *
 * No lleva el acento de color: sobre papel, `--accent` se queda en 3:1 y no
 * llega al 4,5:1 de la directriz 3.5 (lo mismo que ya se decidió en Diseño
 * 2.2). Lo que cuenta el error es el texto, no un semáforo (Diseño 2.3).
 */
export type NoticeProps = {
  /** Rótulo del aviso: `AVISO`, `SIN CUENTA`… */
  label: string;
  children: ReactNode;
  /** `alert` cuando el aviso responde a algo que acaba de hacer la persona. */
  role?: "alert" | "status";
};

export function Notice({ label, children, role }: NoticeProps) {
  return (
    <div
      role={role}
      className="flex flex-col gap-1 rounded-block border border-line bg-surface-sunk p-3"
    >
      <InstrumentLabel>{label}</InstrumentLabel>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}
