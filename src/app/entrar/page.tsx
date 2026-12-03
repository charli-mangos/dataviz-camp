import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthForm } from "@/components/auth-form";
import { CampusBar } from "@/components/campus-bar";
import { CampusMain } from "@/components/campus-main";
import { ScreenTitle } from "@/components/screen-title";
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
  title: "Tu cuenta — dataViz",
  description:
    "Entra o crea tu cuenta para guardar qué sesiones del campus llevas hechas.",
};

export default async function EntrarPage() {
  const { user } = await getAuthState();

  if (user !== null) redirect("/");

  return (
    <>
      {/*
       * Sin zona de cuenta en la cabecera: esta pantalla **es** la cuenta, y
       * un botón «Entrar» que lleva aquí mismo no dice nada.
       */}
      <CampusBar
        user={null}
        account={false}
        back={{ href: "/", label: "Inicio" }}
      />

      <CampusMain>
        <ScreenTitle
          title="Tu cuenta"
          intro="El temario se puede mirar sin cuenta. La cuenta es para guardar qué sesiones del campus llevas hechas."
        />

        <div className="grid items-start gap-6 lg:grid-cols-2">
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
      </CampusMain>
    </>
  );
}
