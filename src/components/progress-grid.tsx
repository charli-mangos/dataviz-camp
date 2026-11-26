import type { Session } from "@/lib/campus";
import { completedSet } from "@/lib/progress";

/**
 * Rejilla de progreso (Diseño 3.5): una celda por sesión, 12 × 12 px con 3 px
 * de separación. Hecha = `--done`, pendiente = `--surface-sunk` con borde
 * interior, la siguiente = `--accent`.
 */
export type ProgressGridProps = {
  sessions: readonly Session[];
  completedIds: readonly string[];
  /** La sesión que toca ahora: la única celda con el acento. */
  nextSessionId: string | null;
};

function cellStyle(state: "done" | "next" | "pending"): string {
  if (state === "done") return "bg-done";
  if (state === "next") return "bg-accent";
  return "bg-surface-sunk border border-line";
}

export function ProgressGrid({
  sessions,
  completedIds,
  nextSessionId,
}: ProgressGridProps) {
  const completed = completedSet(completedIds);
  const done = sessions.filter((session) => completed.has(session.id)).length;

  return (
    <div
      role="img"
      aria-label={`Progreso por sesión: ${done} de ${sessions.length} sesiones hechas`}
      className="flex flex-wrap gap-cell-gap"
    >
      {sessions.map((session) => {
        const state = completed.has(session.id)
          ? "done"
          : session.id === nextSessionId
            ? "next"
            : "pending";

        return (
          <span
            key={session.id}
            title={`${session.subjectId} · ${session.title}`}
            className={`size-cell shrink-0 rounded-cell ${cellStyle(state)}`}
          />
        );
      })}
    </div>
  );
}
