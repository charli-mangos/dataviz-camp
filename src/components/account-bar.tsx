import Link from "next/link";

import { InstrumentLabel } from "@/components/instrument-label";
import type { CampusUser } from "@/lib/auth";
import { signOut } from "@/lib/auth-actions";

/**
 * Quién ha entrado, en la cabecera: sin cuenta, un enlace a `/entrar`; con
 * cuenta, el correo y el botón de salir.
 *
 * Los textos hablan de la **cuenta**, nunca de «sesión»: en el campus una
 * sesión es una clase del campus y «iniciar sesión» significaría dos cosas a la
 * vez.
 *
 * Salir es un `<form>` con su Server Action, no un enlace: cambia el estado
 * del servidor. Y funciona sin JavaScript, como el resto.
 */
export type AccountBarProps = {
  user: CampusUser | null;
};

const BUTTON =
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-block border border-line bg-surface px-4 font-mono text-sm font-medium tracking-label text-ink uppercase active:bg-ink active:text-paper";

export function AccountBar({ user }: AccountBarProps) {
  if (user === null) {
    return (
      <Link href="/entrar" className={BUTTON}>
        Entrar
      </Link>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <div className="flex min-w-0 flex-col">
        <InstrumentLabel>Tu cuenta</InstrumentLabel>

        <span className="font-mono text-sm break-all">
          {user.email ?? "Cuenta sin correo"}
        </span>
      </div>

      <form action={signOut}>
        <button type="submit" className={BUTTON}>
          Salir
        </button>
      </form>
    </div>
  );
}
