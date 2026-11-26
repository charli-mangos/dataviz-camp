import type { ProgressCount } from "@/lib/progress";

/**
 * Barra de progreso (Diseño 3.6): 4 px de alto, hueco `--surface-sunk`, relleno
 * `--done`, sin radio. Al lado, siempre, la cifra en mono (`7/14 · 50%`).
 */
export type ProgressBarProps = {
  progress: ProgressCount;
  /** Nombre accesible, p. ej. «Progreso de A1». */
  label: string;
};

export function ProgressBar({ progress, label }: ProgressBarProps) {
  const { done, total, percent } = progress;

  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${done} de ${total} sesiones, ${percent}%`}
        className="h-bar flex-1 bg-surface-sunk"
      >
        <div className="h-full bg-done" style={{ width: `${percent}%` }} />
      </div>

      <span className="font-mono text-label tracking-label text-ink-soft tabular-nums">
        {done}/{total} · {percent}%
      </span>
    </div>
  );
}
