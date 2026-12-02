import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import { Panel } from "@/components/panel";
import { ProgressBar } from "@/components/progress-bar";
import type { Subject } from "@/lib/campus";
import type { ProgressCount } from "@/lib/progress";

/**
 * Asignatura: código, nombre, descripción, barra de progreso (Diseño 3.6), la
 * entrega y el acceso a sus sesiones. Las asignaturas se distinguen por su
 * código en monoespaciada, no por un color (Diseño 2.4).
 */
export type SubjectCardProps = {
  subject: Subject;
  progress: ProgressCount;
};

export function SubjectCard({ subject, progress }: SubjectCardProps) {
  const headingId = `asignatura-${subject.id}`;

  return (
    <Panel as="article" labelledBy={headingId}>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-sm font-medium tracking-label">
          {subject.id}
        </span>

        <h3 id={headingId} className="font-serif text-xl font-semibold tracking-tight">
          {subject.name}
        </h3>
      </div>

      <p className="text-ink-soft">{subject.description}</p>

      <ProgressBar progress={progress} label={`Progreso de ${subject.name}`} />

      <div className="flex flex-col gap-1 border-t border-line pt-4">
        <InstrumentLabel>Entrega</InstrumentLabel>
        <p>{subject.deliverable}</p>
      </div>

      <Link
        href={`/sesiones?asignatura=${subject.id}`}
        aria-label={`Ver sesiones de ${subject.name}`}
        className="inline-flex min-h-11 items-center justify-center self-start rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
      >
        Ver sesiones
      </Link>
    </Panel>
  );
}
