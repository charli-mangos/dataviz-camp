import type { SessionFlag, SessionType } from "@/lib/campus";

/**
 * Marca de tipo de sesión (Diseño 3.7): rectángulo con borde de 1 px y texto
 * mono en mayúsculas. `ENTREGA` e `HITO` van en negativo, con fondo de tinta.
 */
export type SessionMarksProps = {
  type: SessionType;
  flag: SessionFlag | null;
};

const TYPE_LABELS: Record<SessionType, string> = {
  learn: "Aprender",
  do: "Practicar",
};

const FLAG_LABELS: Record<SessionFlag, string> = {
  ent: "Entrega",
  hito: "Hito",
};

const MARK = "inline-flex items-center rounded-block border px-2 py-1 font-mono text-label font-medium tracking-label uppercase";

export function SessionMarks({ type, flag }: SessionMarksProps) {
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className={`${MARK} border-line text-ink-soft`}>{TYPE_LABELS[type]}</span>

      {flag !== null ? (
        <span className={`${MARK} border-line-strong bg-ink text-paper`}>
          {FLAG_LABELS[flag]}
        </span>
      ) : null}
    </span>
  );
}
