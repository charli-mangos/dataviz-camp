import type { ResourceCost } from "@/lib/campus";

/**
 * Marca de coste de un recurso: rectángulo con borde de 1 px y texto mono en
 * mayúsculas, como las marcas de tipo de sesión (Diseño 3.7). Sin color de
 * relleno: el coste se lee, no se semaforiza (Diseño 2.3).
 *
 * La usan los recursos de una sesión y las tarjetas de la biblioteca.
 */
export type ResourceCostMarkProps = {
  cost: ResourceCost;
};

/** Etiqueta visible del coste, como en el artifact original. */
const COST_LABELS: Record<ResourceCost, string> = {
  gratis: "gratis",
  barato: "barato",
  pago: "de pago",
};

export function ResourceCostMark({ cost }: ResourceCostMarkProps) {
  return (
    <span className="inline-flex items-center rounded-block border border-line px-2 py-1 font-mono text-label font-medium tracking-label text-ink-soft uppercase">
      {COST_LABELS[cost]}
    </span>
  );
}
