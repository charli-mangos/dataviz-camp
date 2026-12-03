import Link from "next/link";

import { AccountBar } from "@/components/account-bar";
import { CampusNav, type CampusViewHref } from "@/components/campus-nav";
import type { CampusUser } from "@/lib/auth";

/**
 * La cabecera fija del campus (Diseño 3.9): la marca, las secciones y la
 * cuenta, siempre arriba.
 *
 * Se queda pegada al desplazar para poder cambiar de sección desde cualquier
 * punto de una lista de 88 sesiones. Fondo `--surface`, filete de 1 px abajo y
 * **sin sombra** (Diseño 1.2): lo que la separa de la página es la línea y que
 * el papel se ve más apagado debajo.
 *
 * Va **fuera** de `CampusMain`, pegada al `body`, para que el fondo llegue a
 * los dos bordes de la pantalla; lo de dentro sí se alinea con el contenido,
 * con el mismo ancho máximo y los mismos 24 px de margen.
 *
 * Compacta a propósito: en una tablet apaisada hay 768 px de alto y no puede
 * comerse más de ~72. Por eso la marca va en tamaño de bloque y **la bajada no
 * viaja con ella** (Diseño 2.5.1): la bajada vive en la pantalla, debajo del
 * titular. Desde 768 px las tres piezas caben en una fila —si las secciones no
 * caben, se desplazan dentro de su hueco—; por debajo, la fila de secciones
 * baja a su propio renglón y se desplaza en horizontal (Diseño 4.2).
 */
export type CampusBarProps = {
  /** La persona que ha entrado, o `null`: el campus se mira sin cuenta. */
  user: CampusUser | null;
  /** La vista actual, si estamos en una de las cuatro: pinta las secciones. */
  current?: CampusViewHref;
  /**
   * La salida de una pantalla que no es del campus (la de una sesión, la de la
   * cuenta). Ocupa el sitio de las secciones.
   */
  back?: { href: string; label: string };
  /** La zona de cuenta. Se quita en `/entrar`, que es ella misma. */
  account?: boolean;
};

/**
 * La marca (Diseño 2.5.1): `dataViz`, una palabra, en serif y en tamaño de
 * bloque. Nunca en mayúsculas, nunca partida y sin antetítulo que la explique.
 */
export const BRAND = "dataViz";

export function CampusBar({
  user,
  current,
  back,
  account = true,
}: CampusBarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface">
      <div className="mx-auto flex w-full max-w-campus flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center font-serif text-xl font-semibold tracking-tight whitespace-nowrap active:bg-ink active:text-paper"
        >
          {BRAND}
        </Link>

        {/*
         * El hueco del medio: las secciones en las cuatro vistas, la salida
         * en las otras. Por debajo de 768 px baja a su propio renglón
         * (`order-last`) y ocupa el ancho entero, que es donde se desplaza en
         * horizontal; por encima comparte fila y se encoge si hace falta.
         */}
        {current === undefined && back === undefined ? null : (
          <div className="order-last w-full min-w-0 md:order-none md:w-auto md:flex-1">
            {current === undefined ? null : <CampusNav current={current} />}

            {back === undefined ? null : (
              <Link
                href={back.href}
                className="inline-flex min-h-11 items-center gap-2 rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
              >
                <span aria-hidden="true">←</span>
                {back.label}
              </Link>
            )}
          </div>
        )}

        {account ? (
          <div className="ml-auto">
            <AccountBar user={user} />
          </div>
        ) : null}
      </div>
    </header>
  );
}
