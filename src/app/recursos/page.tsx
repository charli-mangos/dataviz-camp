import type { Metadata } from "next";

import { CampusHeader } from "@/components/campus-header";
import { ResourceCharts } from "@/components/resource-charts";
import { ResourcesLibrary } from "@/components/resources-library";
import { getAuthState } from "@/lib/auth";
import { getResources } from "@/lib/campus";
import type { RawSearchParams } from "@/lib/search-params";

/**
 * Recursos: la biblioteca del máster, con sus filtros por asignatura, tipo y
 * coste.
 *
 * Es un Server Component y el estado de los filtros vive en la URL
 * (`?asignatura=A4&tipo=lectura&coste=gratis`), igual que en `/sesiones`: los
 * filtros se pueden compartir y todo funciona sin JavaScript.
 *
 * La pantalla se renderiza entera en el servidor y llega completa en el HTML,
 * sin `<Suspense>` por medio: el contenido del campus está en memoria y lo que
 * va detrás de un boundary sólo lo saca de ahí un script.
 */
export const metadata: Metadata = {
  title: "Recursos — Data Viz Camp",
  description:
    "La biblioteca del máster: lecturas, cursos, herramientas, datos y comunidad.",
};

type RecursosPageProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function RecursosPage({ searchParams }: RecursosPageProps) {
  const auth = await getAuthState();

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <CampusHeader
        user={auth.user}
        current="/recursos"
        title="Biblioteca de recursos"
        intro={`${getResources().length} recursos del máster, casi todos gratuitos, con cuántas sesiones usan cada uno.`}
      />

      <ResourceCharts />

      <ResourcesLibrary searchParams={await searchParams} />
    </main>
  );
}
