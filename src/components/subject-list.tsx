import { InstrumentLabel } from "@/components/instrument-label";
import { SubjectCard } from "@/components/subject-card";
import { getSubjects, subjectProgress } from "@/lib/campus";

/** Las ocho asignaturas del campus, con su progreso. */
export type SubjectListProps = {
  completedIds: readonly string[];
};

const HEADING_ID = "asignaturas";

export function SubjectList({ completedIds }: SubjectListProps) {
  const subjects = getSubjects();

  return (
    <section aria-labelledby={HEADING_ID} className="flex flex-col gap-6">
      <InstrumentLabel as="h2" id={HEADING_ID}>
        Asignaturas
      </InstrumentLabel>

      {subjects.length === 0 ? (
        <p className="text-ink-soft">Todavía no hay asignaturas cargadas.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              progress={subjectProgress(subject.id, completedIds)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
