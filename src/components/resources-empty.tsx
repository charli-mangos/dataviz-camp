import Link from "next/link";

import { Panel } from "@/components/panel";

/**
 * Biblioteca vacía (directriz 3.7): se dice que no hay nada y se ofrece la
 * salida, que es quitar los filtros. El texto es el del artifact original.
 */
export function ResourcesEmpty() {
  return (
    <Panel>
      <p>Ningún recurso coincide con estos filtros.</p>

      <Link
        href="/recursos"
        className="inline-flex min-h-11 items-center justify-center self-start rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
      >
        Quitar los filtros
      </Link>
    </Panel>
  );
}
