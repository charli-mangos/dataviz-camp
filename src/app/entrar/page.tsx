import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth-form";
import { InstrumentLabel } from "@/components/instrument-label";
import { getAuthState } from "@/lib/auth";
import { signIn, signUp } from "@/lib/auth-actions";

/**
 * Cuenta: entrar o registrarse.
 *
 * El registro está abierto y la confirmación por email desactivada
 * (`docs/DATOS.md` 3.2 y 3.3): quien se registra entra en el momento. Quien ya
 * ha entrado no tiene nada que hacer aquí, así que se le manda a Inicio.
 */
export const metadata: Metadata = {
  title: "Tu cuenta — Data Viz Camp",
  description:
    "Entra o crea tu cuenta para guardar qué sesiones del campus llevas hechas.",
};

export default async function EntrarPage() {
  const { user } = await getAuthState();

  if (user !== null) redirect("/");

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <header className="flex flex-col items-start gap-2 border-b border-line pb-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper"
        >
          <span aria-hidden="true">←</span>
          Inicio
        </Link>

        <InstrumentLabel>Campus virtual</InstrumentLabel>

        <h1 className="font-serif text-4xl font-semibold tracking-tight">
          Tu cuenta
        </h1>

        <p className="max-w-[68ch] text-lg text-ink-soft">
          El temario se puede mirar sin cuenta. La cuenta es para guardar qué
          sesiones llevas hechas.
        </p>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <AuthForm
          action={signIn}
          title="Entrar"
          submitLabel="Entrar"
          passwordAutoComplete="current-password"
          idPrefix="entrar"
          primary
        />

        <AuthForm
          action={signUp}
          title="Crear cuenta"
          submitLabel="Crear cuenta"
          passwordAutoComplete="new-password"
          idPrefix="crear"
          hint="Con el correo y una contraseña de 6 caracteres o más ya entras: no hay que confirmar nada."
        />
      </div>
    </main>
  );
}
