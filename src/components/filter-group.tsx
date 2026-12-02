import type { ReactNode } from "react";

import { InstrumentLabel } from "@/components/instrument-label";

/**
 * Un grupo de una barra de filtros: su rótulo de instrumento (Diseño 1.5) y
 * sus controles, separados por la línea de 1 px del grupo anterior.
 *
 * Lo comparten las dos vistas con filtros, `/sesiones` y `/recursos`.
 */
export type FilterGroupProps = {
  label: string;
  children: ReactNode;
};

export function FilterGroup({ label, children }: FilterGroupProps) {
  return (
    <div className="flex shrink-0 flex-col gap-2 border-l border-line pl-4 first:border-l-0 first:pl-0">
      <InstrumentLabel>{label}</InstrumentLabel>

      {/* 8 px de separación entre controles contiguos (Diseño 4.3). */}
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}
