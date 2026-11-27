import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Un control de la barra de filtros (Diseño 3.3): rectángulo de 44 px de alto
 * con borde de 1 px, radio 2 px y nada de píldoras. Activo = fondo `--ink` y
 * texto `--paper`.
 *
 * Es un enlace, no un botón: el estado de los filtros vive en la URL, así que
 * funciona sin JavaScript y se puede abrir en otra pestaña.
 */
export type SessionFilterLinkProps = {
  href: string;
  active: boolean;
  children: ReactNode;
  /** Nombre accesible cuando el texto visible no basta («Todas»). */
  label?: string;
};

const BASE =
  "inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-block border px-3 text-center text-sm font-medium active:bg-ink active:text-paper";

export function SessionFilterLink({
  href,
  active,
  children,
  label,
}: SessionFilterLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      className={`${BASE} ${
        active
          ? "border-line-strong bg-ink text-paper"
          : "border-line bg-surface text-ink"
      }`}
    >
      {children}
    </Link>
  );
}
