import { MASTER_GUIDE_URL } from "@/lib/campus-links";
import { getResourcesByIds, type ResourceCost } from "@/lib/campus";

/**
 * Los recursos de una sesión, dentro de su desplegable. Cada uno enlazado,
 * con su marca de coste y abriendo en una pestaña nueva.
 */
export type SessionResourcesProps = {
  resourceIds: readonly string[];
};

/** Etiqueta visible del coste, como en el artifact original. */
const COST_LABELS: Record<ResourceCost, string> = {
  gratis: "gratis",
  barato: "barato",
  pago: "de pago",
};

const LINK =
  "inline-flex min-h-11 items-center gap-1 underline underline-offset-4 active:bg-ink active:text-paper";

export function SessionResources({ resourceIds }: SessionResourcesProps) {
  const resources = getResourcesByIds(resourceIds);

  if (resources.length === 0) {
    return (
      <p className="text-ink-soft">
        Trabajo propio con lo que ya tienes. La rúbrica está en la{" "}
        <a
          href={MASTER_GUIDE_URL}
          target="_blank"
          rel="noopener"
          className={`${LINK} text-ink`}
        >
          guía
          <span aria-hidden="true">↗</span>
        </a>
        .
      </p>
    );
  }

  return (
    <ul className="flex flex-col">
      {resources.map((resource) => (
        <li
          key={resource.id}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line py-1 first:border-t-0"
        >
          <a href={resource.url} target="_blank" rel="noopener" className={LINK}>
            {resource.name}
            <span aria-hidden="true">↗</span>
          </a>

          <span className="inline-flex items-center rounded-block border border-line px-2 py-1 font-mono text-label font-medium tracking-label text-ink-soft uppercase">
            {COST_LABELS[resource.cost]}
          </span>
        </li>
      ))}
    </ul>
  );
}
