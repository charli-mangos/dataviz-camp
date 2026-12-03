import Link from "next/link";

/**
 * Navegación del campus: las cuatro vistas, como la barra superior del artifact
 * original.
 *
 * Son enlaces de verdad, sin JavaScript por medio: la pantalla actual se marca
 * desde el servidor con `aria-current="page"` y se destaca con fondo de tinta
 * (Diseño 3.3), no con `hover` (directriz 3.3). Cada uno mide 44 px de alto y
 * van separados 8 px (Diseño 4.3).
 *
 * La guía del campus **no** está aquí: es otro artifact y se enlaza desde el
 * contenido que la necesita («Cómo trabajar» y las sesiones sin recursos). En
 * la barra competía con las cuatro vistas del campus siendo lo único que te
 * sacaba de la app.
 *
 * En anchos estrechos es una fila que se desplaza en horizontal, a sangre hasta
 * el borde para que se note que continúa (Diseño 4.5): la misma solución que la
 * barra de filtros, y nunca un menú desplegable que necesite un script. El
 * `-mx-6 px-6` se come los 24 px de margen de `CampusMain` y se los devuelve al
 * contenido.
 */

/** Las cuatro vistas del campus, en el orden del artifact. */
export const CAMPUS_VIEWS = [
  { href: "/", label: "Inicio" },
  { href: "/sesiones", label: "Sesiones" },
  { href: "/recursos", label: "Recursos" },
  { href: "/como-trabajar", label: "Cómo trabajar" },
] as const;

/** La ruta de una de las cuatro vistas. */
export type CampusViewHref = (typeof CAMPUS_VIEWS)[number]["href"];

export type CampusNavProps = {
  /** La pantalla en la que estamos: se marca como actual. */
  current: CampusViewHref;
};

const ITEM =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-block border px-4 text-center text-sm font-medium active:bg-ink active:text-paper";

export function CampusNav({ current }: CampusNavProps) {
  return (
    <nav
      aria-label="Secciones"
      className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-6 lg:px-0 lg:overflow-x-visible"
    >
      <ul className="flex w-max min-w-full items-center gap-2 lg:w-auto lg:flex-wrap">
        {CAMPUS_VIEWS.map((view) => {
          const active = view.href === current;

          return (
            <li key={view.href} className="shrink-0">
              <Link
                href={view.href}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? `${ITEM} border-line-strong bg-ink text-paper`
                    : `${ITEM} border-line bg-surface text-ink`
                }
              >
                {view.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
