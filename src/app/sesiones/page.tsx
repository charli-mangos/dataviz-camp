import type { Metadata } from "next";

import { CampusBar } from "@/components/campus-bar";
import { CampusMain } from "@/components/campus-main";
import { ScreenTitle } from "@/components/screen-title";
import { SessionsListing } from "@/components/sessions-listing";
import { getAuthState } from "@/lib/auth";
import { getCompletedSessions } from "@/lib/completed-sessions";
import type { RawSearchParams } from "@/lib/session-filters";

/**
 * Sesiones: el listado completo, agrupado por asignatura.
 *
 * Es un Server Component y el estado de los filtros vive en la URL
 * (`?asignatura=A4&tipo=do&q=mapa`), no en estado de React: así los enlaces de
 * Inicio funcionan, un filtro se puede compartir y todo sigue siendo servidor
 * (directriz 2.4).
 *
 * La pantalla entera se renderiza en el servidor y llega completa en el HTML,
 * sin `<Suspense>` por medio: el contenido del campus está en memoria y no hay
 * nada que esperar, y lo que va detrás de un boundary se envía oculto y sólo lo
 * saca un script, así que sin JavaScript no se vería.
 */
export const metadata: Metadata = {
  title: "Sesiones — dataViz",
  description:
    "Las sesiones del campus agrupadas por asignatura, con sus pasos y sus recursos.",
};

type SesionesPageProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function SesionesPage({ searchParams }: SesionesPageProps) {
  const auth = await getAuthState();
  const completed = await getCompletedSessions(auth);

  return (
    <>
      <CampusBar user={auth.user} current="/sesiones" />

      <CampusMain>
        <ScreenTitle
          title="Sesiones"
          intro="Las sesiones del campus, agrupadas por asignatura y en orden."
        />

        <SessionsListing
          searchParams={await searchParams}
          signedIn={auth.user !== null}
          completed={completed}
        />
      </CampusMain>
    </>
  );
}
