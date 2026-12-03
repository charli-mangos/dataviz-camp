import { ResourceCostMark } from "@/components/resource-cost-mark";
import { getGuideUrl, getResourcesByIds } from "@/lib/campus";

/**
 * Los recursos de una sesión, dentro de su desplegable. Cada uno enlazado,
 * con su marca de coste y abriendo en una pestaña nueva.
 *
 * La URL de la guía sale de `getGuideUrl()`, es decir de la clave `guia` del
 * contenido, como en el resto del campus: aquí había una constante escrita a
 * mano que era justo lo que `campus-metadata.test.ts` pide que no haya.
 */
export type SessionResourcesProps = {
  resourceIds: readonly string[];
};

const LINK =
  "inline-flex min-h-11 items-center gap-1 text-link underline underline-offset-4 active:bg-ink active:text-paper";

export function SessionResources({ resourceIds }: SessionResourcesProps) {
  const resources = getResourcesByIds(resourceIds);

  if (resources.length === 0) {
    return (
      <p className="text-ink-soft">
        Trabajo propio con lo que ya tienes. La rúbrica está en la{" "}
        <a
          href={getGuideUrl()}
          target="_blank"
          rel="noopener"
          className={LINK}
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

          <ResourceCostMark cost={resource.cost} />
        </li>
      ))}
    </ul>
  );
}
