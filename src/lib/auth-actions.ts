"use server";

/**
 * Entrar, crear cuenta y salir.
 *
 * Son Server Actions de un `<form action={...}>`: el formulario se envía con
 * el `POST` nativo del navegador, así que funciona **sin JavaScript**, igual
 * que los filtros del ciclo 2. No hay `onSubmit` ni estado de cliente que
 * envíe nada.
 *
 * Los errores se **devuelven** (no se lanzan) para que la pantalla los pinte
 * en español. Lo que se registra en el servidor es el código del error, nunca
 * el correo ni la contraseña.
 */

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  AUTH_FIELD,
  EMPTY_CREDENTIALS,
  signInErrorMessage,
  signUpErrorMessage,
  type AuthFormState,
} from "@/lib/auth-form";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Credentials = {
  email: string;
  password: string;
};

/** Lo que llega del formulario, ya comprobado. `null` si falta algo. */
function readCredentials(formData: FormData): Credentials | null {
  const email = formData.get(AUTH_FIELD.email);
  const password = formData.get(AUTH_FIELD.password);

  if (typeof email !== "string" || typeof password !== "string") return null;

  const trimmed = email.trim();
  if (trimmed === "" || password === "") return null;

  return { email: trimmed, password };
}

/**
 * Tras cambiar de sesión hay que repintar: la cabecera y el progreso de todas
 * las pantallas dependen de quién ha entrado.
 */
function refreshCampus(): void {
  revalidatePath("/", "layout");
}

export async function signIn(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const credentials = readCredentials(formData);
  if (credentials === null) return { error: EMPTY_CREDENTIALS };

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(credentials);

  if (error !== null) {
    console.error(`entrar: Supabase ha rechazado el intento (código ${error.code ?? "sin código"})`);
    return { error: signInErrorMessage(error.code) };
  }

  refreshCampus();
  redirect("/");
}

export async function signUp(
  _previous: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const credentials = readCredentials(formData);
  if (credentials === null) return { error: EMPTY_CREDENTIALS };

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp(credentials);

  if (error !== null) {
    console.error(`crear cuenta: Supabase la ha rechazado (código ${error.code ?? "sin código"})`);
    return { error: signUpErrorMessage(error.code) };
  }

  // Con la confirmación por email desactivada (`docs/DATOS.md` 3.2) el registro
  // deja la sesión abierta. Si algún día se activara, no habría sesión y la
  // pantalla lo tiene que decir en vez de fingir que se ha entrado.
  if (data.session === null) {
    return {
      error: "Cuenta creada. Confirma el correo que te hemos enviado y entra con ella.",
    };
  }

  refreshCampus();
  redirect("/");
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error !== null) {
    console.error(`salir: Supabase ha devuelto un error (código ${error.code ?? "sin código"})`);
  }

  refreshCampus();
  redirect("/");
}
