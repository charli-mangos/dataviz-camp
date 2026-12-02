import Link from "next/link";

/**
 * Navegación del campus: las cuatro vistas más la guía del máster, como la
 * barra superior del artifact original.
 *
 * Son enlaces de verdad, sin JavaScript por medio: la pantalla actual se marca
 * desde el servidor con `aria-current="page"` y se destaca con fondo de tinta
 * (Diseño 3.3), no con `hover` (directriz 3.3). Cada uno mide 44 px de alto y
 * van separados 8 px (Diseño 4.3).
 *
 * En anchos estrechos es una fila que se desplaza en horizontal, a sangre hasta
 * el borde para que se note que continúa (Diseño 4.5): la misma solución que la
 * barra de filtros, y nunca un menú desplegable que necesite un script.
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
  /** URL de la guía del máster, que trae el contenido (clave `guia`). */
  guideUrl: string;
};

const ITEM =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-block border px-4 text-center text-sm font-medium active:bg-ink active:text-paper";

const QUIET = `${ITEM} border-line bg-surface text-ink`;

export function CampusNav({ current, guideUrl }: CampusNavProps) {
  return (
    <nav
      aria-label="Secciones"
      className="-mx-4 overflow-x-auto px-4 md:-mx-6 md:px-6 lg:mx-0 lg:overflow-x-visible lg:px-0"
    >
      <ul className="flex w-max min-w-full items-center gap-2 lg:w-auto lg:flex-wrap">
        {CAMPUS_VIEWS.map((view) => {
          const active = view.href === current;

          return (
            <li key={view.href} className="shrink-0">
              <Link
                href={view.href}
                aria-current={active ? "page" : undefined}
                className={active ? `${ITEM} border-line-strong bg-ink text-paper` : QUIET}
              >
                {view.label}
              </Link>
            </li>
          );
        })}

        <li className="shrink-0">
          <a href={guideUrl} target="_blank" rel="noopener" className={QUIET}>
            Guía del máster
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
