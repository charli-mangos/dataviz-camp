import type { Metadata } from "next";
import Link from "next/link";

import { AccountBar } from "@/components/account-bar";
import { InstrumentLabel } from "@/components/instrument-label";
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
  title: "Sesiones — Data Viz Camp",
  description:
    "Las sesiones del máster agrupadas por asignatura, con sus pasos y sus recursos.",
};

type SesionesPageProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function SesionesPage({ searchParams }: SesionesPageProps) {
  const auth = await getAuthState();
  const completed = await getCompletedSessions(auth);

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <header className="flex flex-col items-start gap-2 border-b border-line pb-6">
        <div className="flex w-full flex-wrap items-start justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
          >
            <span aria-hidden="true">←</span>
            Inicio
          </Link>

          <AccountBar user={auth.user} />
        </div>

        <InstrumentLabel>Campus virtual</InstrumentLabel>

        <h1 className="text-3xl font-semibold tracking-tight">SESIONES</h1>

        <p className="text-ink-soft">
          Las sesiones del máster, agrupadas por asignatura y en orden.
        </p>
      </header>

      <SessionsListing
        searchParams={await searchParams}
        signedIn={auth.user !== null}
        completed={completed}
      />
    </main>
  );
}
