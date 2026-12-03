import type { ReactNode } from "react";

/**
 * El contenedor de una pantalla del campus: márgenes y ritmo vertical
 * (Diseño 1.6, 1.6.1 y 1.6.2).
 *
 * Está en un solo sitio a propósito. Las cinco pantallas repetían las mismas
 * clases a mano y se habían ido separando entre ellas: 16 px de margen en
 * móvil, 24 en tablet, 40 en escritorio y un ancho máximo distinto del de la
 * guía. Desde aquí el contrato es uno:
 *
 * - **24 px de margen lateral** en todos los anchos (Diseño 1.6.1): el aire va
 *   dentro, entre los bloques, no alrededor de todo.
 * - **1280 px de ancho máximo** (Diseño 1.6), que es el token
 *   `--container-campus`.
 * - **48 px entre secciones** (`gap-12`, Diseño 1.6.2). Los 24 px de dentro de
 *   cada sección los pone la propia sección, que es quien sabe qué bloques
 *   suyos se leen seguidos.
 *
 * Quien se cuelgue de este margen para sangrar a los lados —la navegación y
 * las barras de filtro, que se desplazan a sangre hasta el borde (Diseño 4.5)—
 * usa `-mx-6 px-6`, los mismos 24 px.
 */
export type CampusMainProps = {
  children: ReactNode;
};

export function CampusMain({ children }: CampusMainProps) {
  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-12 px-6 py-12">
      {children}
    </main>
  );
}
