import Link from "next/link";

import type { Session } from "@/lib/campus";
import { setSessionDone } from "@/lib/progress-actions";
import { MARK, PROGRESS_FIELD, UNMARK } from "@/lib/session-done";

/**
 * Casilla de sesión hecha (Diseño 3.4): cuadrado de 28 px dentro de un área
 * tocable de 44 × 44, borde de 1 px, radio 2 px. Marcada = relleno `--done`
 * con la marca encima.
 *
 * Es un `<form>` con su Server Action por sesión: sin JavaScript se envía, se
 * guarda y se vuelve a la misma URL con sus filtros y a esta misma sesión, por
 * su ancla. La usan el listado y la pantalla de una sesión.
 *
 * Sin cuenta no hay casilla, porque no habría dónde guardar la marca: va un
 * enlace a `/entrar` que lo dice en su nombre accesible.
 */
export type SessionDoneToggleProps = {
  session: Pick<Session, "id" | "title">;
  done: boolean;
  /** Hay cuenta dentro. */
  signedIn: boolean;
  /** La URL a la que volver después de marcar, con los filtros puestos. */
  returnPath: string;
};

/** El área tocable: 44 × 44 px (directriz 3.2), con el cuadrado centrado. */
const TOUCH_AREA = "flex size-11 shrink-0 items-center justify-center";

const BOX = "flex size-7 items-center justify-center rounded-block border border-line";

/**
 * La marca de hecho, en el color del papel: sobre `--done` (que es la tinta en
 * claro y el papel invertido en oscuro) es lo que mantiene el contraste en los
 * dos modos, igual que los botones al pulsarse (Diseño 3.2).
 */
function DoneMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="square"
      className="size-4 text-paper"
    >
      <polyline points="5 13 10 18 19 7" />
    </svg>
  );
}

export function SessionDoneToggle({
  session,
  done,
  signedIn,
  returnPath,
}: SessionDoneToggleProps) {
  if (!signedIn) {
    return (
      <Link
        href="/entrar"
        aria-label={`Entra para guardar el progreso de: ${session.title}`}
        className={TOUCH_AREA}
      >
        <span aria-hidden="true" className={`${BOX} bg-surface-sunk`} />
      </Link>
    );
  }

  return (
    <form action={setSessionDone} className="shrink-0">
      <input type="hidden" name={PROGRESS_FIELD.session} value={session.id} />
      <input
        type="hidden"
        name={PROGRESS_FIELD.done}
        value={done ? UNMARK : MARK}
      />
      <input type="hidden" name={PROGRESS_FIELD.returnTo} value={returnPath} />

      <button
        type="submit"
        aria-label={`${done ? "Desmarcar" : "Marcar"} como hecha: ${session.title}`}
        className={TOUCH_AREA}
      >
        <span aria-hidden="true" className={`${BOX} ${done ? "bg-done" : "bg-surface"}`}>
          {done ? <DoneMark /> : null}
        </span>
      </button>
    </form>
  );
}
