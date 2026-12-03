import { InstrumentLabel } from "@/components/instrument-label";
import { Panel } from "@/components/panel";
import { ProgressNotice } from "@/components/progress-notice";
import { ResourceCard } from "@/components/resource-card";
import { SessionDoneToggle } from "@/components/session-done-toggle";
import { SessionMarks } from "@/components/session-marks";
import { SessionNeighbourNav } from "@/components/session-neighbour-nav";
import { SessionResources } from "@/components/session-resources";
import {
  getResourceKindLabels,
  getResourcesByIds,
  getSessions,
  type Session,
  type SessionNeighbours,
  type Subject,
} from "@/lib/campus";
import { resourceUsageCounts } from "@/lib/resource-usage";
import { sessionCode } from "@/lib/session-code";
import type { SessionDoneContext } from "@/lib/session-done";

/**
 * Una sesión del campus, a pantalla completa: aquí se trabaja.
 *
 * El campus se aparta —la cabecera fija deja la marca, la vuelta al listado y
 * la cuenta, y se queda sin secciones ni filtros—, y lo que en la lista era un
 * desplegable apretado se abre con aire: los pasos numerados para seguirlos
 * mientras trabajas, el resultado en un bloque enfatizado y los recursos en
 * tarjetas como las de la biblioteca.
 *
 * Es presentación: recibe la sesión, su asignatura, sus vecinas y el estado de
 * la casilla. Quién lee el contenido y el progreso es la pantalla
 * (`src/app/sesiones/[id]/page.tsx`); los recursos se resuelven contra el
 * temario igual que en el desplegable del listado.
 */
export type SessionDetailProps = {
  session: Session;
  /** La asignatura de la sesión, o `null` si el código no cuadra con ninguna. */
  subject: Subject | null;
  neighbours: SessionNeighbours;
  /** Qué está hecho, si hay cuenta y a dónde volver al marcar. */
  doneContext: SessionDoneContext;
  /** No se ha podido leer el progreso: la casilla no es de fiar y se dice. */
  progressUnavailable?: boolean;
  /** El último cambio no se ha guardado, según la URL. */
  saveFailed?: boolean;
};

const STEPS_ID = "que-hacer";
const OUTCOME_ID = "al-terminar";
const RESOURCES_ID = "recursos";
const PROGRESS_ID = "tu-progreso";

/** Lo que dice la casilla al lado, según haya cuenta y esté marcada o no. */
function progressText(done: boolean, signedIn: boolean): string {
  if (!signedIn) return "Entra con tu cuenta para guardar que la has hecho.";

  return done
    ? "La tienes marcada como hecha. Toca la casilla para desmarcarla."
    : "Márcala cuando tengas lo de «Al terminar tendrás».";
}

export function SessionDetail({
  session,
  subject,
  neighbours,
  doneContext,
  progressUnavailable = false,
  saveFailed = false,
}: SessionDetailProps) {
  const resources = getResourcesByIds(session.resourceIds);
  const usage = resourceUsageCounts(getSessions());
  const kindLabels = getResourceKindLabels();
  const done = doneContext.completed.has(session.id);

  return (
    <>
      {/*
       * El `id` de la sesión está aquí porque es a donde vuelve la casilla
       * después de guardar (`/sesiones/A1-03#A1-03`): el ancla existe y el
       * navegador se queda donde estaba, por debajo de la cabecera fija
       * (Diseño 3.9), que es lo que mide el `scroll-mt`.
       */}
      <header
        id={session.id}
        className="flex scroll-mt-36 flex-col gap-2 border-b border-line pb-6 md:scroll-mt-24"
      >
        {/* Antetítulo de periódico (Diseño 1.5): asignatura, código y marcas. */}
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {subject === null ? null : (
            <InstrumentLabel>{subject.name}</InstrumentLabel>
          )}

          <span className="font-mono text-sm font-medium tracking-label tabular-nums">
            {sessionCode(session)}
          </span>

          <SessionMarks type={session.type} flag={session.flag} />

          {session.activityCode === null ? null : (
            <span className="font-mono text-label font-medium tracking-label text-ink-soft">
              {session.activityCode}
            </span>
          )}
        </p>

        <h1 className="font-serif text-4xl font-semibold tracking-tight">
          {session.title}
        </h1>
      </header>

      <section aria-labelledby={STEPS_ID} className="flex flex-col gap-6">
        <InstrumentLabel as="h2" id={STEPS_ID}>
          Qué hacer
        </InstrumentLabel>

        {session.steps.length === 0 ? (
          <p className="text-ink-soft">Esta sesión no trae pasos escritos.</p>
        ) : (
          /*
           * Los pasos con aire: 24 px entre uno y otro (Diseño 1.6.2) y la
           * línea cortada a 68 caracteres, para seguirlos mientras trabajas en
           * vez de leerlos de un vistazo como en el listado.
           */
          <ol
            aria-labelledby={STEPS_ID}
            className="flex max-w-[68ch] list-decimal flex-col gap-6 pl-6 marker:font-mono marker:font-medium marker:text-ink-soft"
          >
            {/* La clave es la posición: los pasos van en orden, no tienen id
                propio y dos sesiones podrían repetir un texto. */}
            {session.steps.map((step, index) => (
              <li key={index} className="pl-2">
                {step}
              </li>
            ))}
          </ol>
        )}
      </section>

      {session.outcome === null ? null : (
        <Panel labelledBy={OUTCOME_ID} emphasis>
          <InstrumentLabel as="h2" id={OUTCOME_ID}>
            Al terminar tendrás
          </InstrumentLabel>

          <p className="max-w-[68ch] text-lg">{session.outcome}</p>
        </Panel>
      )}

      <section aria-labelledby={RESOURCES_ID} className="flex flex-col gap-6">
        <InstrumentLabel as="h2" id={RESOURCES_ID}>
          Recursos
        </InstrumentLabel>

        {resources.length === 0 ? (
          /* Sin recursos, lo que ya dice el listado: trabajo propio. */
          <SessionResources resourceIds={session.resourceIds} />
        ) : (
          <ul
            aria-labelledby={RESOURCES_ID}
            className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                usedBy={usage.get(resource.id) ?? 0}
                kindLabel={kindLabels[resource.kind]}
              />
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby={PROGRESS_ID} className="flex flex-col gap-6">
        <InstrumentLabel as="h2" id={PROGRESS_ID}>
          Tu progreso
        </InstrumentLabel>

        <ProgressNotice
          unavailable={progressUnavailable}
          saveFailed={saveFailed}
        />

        {/* La misma casilla y la misma Server Action que en el listado. */}
        <div className="flex flex-wrap items-center gap-3">
          <SessionDoneToggle
            session={session}
            done={done}
            signedIn={doneContext.signedIn}
            returnPath={doneContext.returnPath}
          />

          <p>{progressText(done, doneContext.signedIn)}</p>
        </div>
      </section>

      <SessionNeighbourNav neighbours={neighbours} />
    </>
  );
}
