/**
 * Contrato del formulario de cuenta: nombres de los campos, lo que devuelve la
 * acción y los textos de error.
 *
 * Está separado de `auth-actions.ts` porque un fichero `"use server"` sólo
 * puede exportar funciones asíncronas, y de aquí se importan constantes y
 * tipos desde el formulario.
 *
 * Los errores se cuentan **en español y en cristiano**: nunca se enseña el
 * mensaje crudo de Supabase, que llega en inglés y a veces con detalles de la
 * petición. Lo que se mira es su código.
 */

/** Nombres de los campos del formulario. En español, como la interfaz. */
export const AUTH_FIELD = {
  email: "correo",
  password: "contrasena",
} as const;

/** Lo que devuelve la acción a la pantalla: un error que contar, o ninguno. */
export type AuthFormState = {
  error: string | null;
};

/** Estado de partida: el formulario recién pintado, sin errores. */
export const NO_AUTH_ERROR: AuthFormState = { error: null };

/** Falta algo que escribir: se comprueba antes de molestar a Supabase. */
export const EMPTY_CREDENTIALS = "Escribe tu correo y tu contraseña.";

const TOO_MANY = "Demasiados intentos seguidos. Espera un momento y vuelve a probar.";
const BAD_EMAIL = "Ese correo no tiene una forma válida.";

/** Por qué no se ha podido entrar. */
export function signInErrorMessage(code: string | undefined): string {
  switch (code) {
    case "invalid_credentials":
      return "Ese correo o esa contraseña no son correctos.";
    case "email_not_confirmed":
      return "Esa cuenta está sin confirmar todavía.";
    case "user_banned":
      return "Esa cuenta está bloqueada.";
    case "validation_failed":
    case "email_address_invalid":
      return BAD_EMAIL;
    case "over_request_rate_limit":
      return TOO_MANY;
    default:
      return "No se ha podido entrar. Vuelve a probar en un momento.";
  }
}

/** Por qué no se ha podido crear la cuenta. */
export function signUpErrorMessage(code: string | undefined): string {
  switch (code) {
    case "user_already_exists":
    case "email_exists":
      return "Ya hay una cuenta con ese correo: entra con ella.";
    case "weak_password":
      return "La contraseña es demasiado corta: pon al menos 6 caracteres.";
    case "validation_failed":
    case "email_address_invalid":
      return BAD_EMAIL;
    case "signup_disabled":
      return "El registro está cerrado ahora mismo.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return TOO_MANY;
    default:
      return "No se ha podido crear la cuenta. Vuelve a probar en un momento.";
  }
}
