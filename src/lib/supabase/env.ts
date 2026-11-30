/**
 * Variables de entorno de Supabase.
 *
 * Las dos son públicas por diseño (directriz 1.3): la URL del proyecto y la
 * clave publicable, que es la que viaja al navegador. Lo que protege los datos
 * son las políticas RLS, no la clave. La clave secreta no se usa en esta app
 * (`docs/DATOS.md` 3.5).
 *
 * Si falta alguna, se lanza un error que dice **cuál** falta y qué hacer, en
 * vez de pasar `undefined` a la librería y que reviente por dentro con un
 * mensaje que no explica nada.
 */

export const SUPABASE_URL_VAR = "NEXT_PUBLIC_SUPABASE_URL";
export const SUPABASE_KEY_VAR = "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";

export type SupabaseEnv = {
  url: string;
  publishableKey: string;
};

/**
 * Falta configuración, que no es lo mismo que un fallo de red: esto no se
 * degrada enseñando el campus sin progreso, se avisa y se arregla.
 */
export class MissingSupabaseEnvError extends Error {
  /** Nombres de las variables que faltan, para poder contarlo en un test. */
  readonly missing: readonly string[];

  constructor(missing: readonly string[]) {
    super(
      `Falta configuración de Supabase: ${missing.join(", ")}. ` +
        "Copia .env.example a .env.local y rellena los valores " +
        "(Panel de Supabase → Project Settings → API Keys; ver docs/DATOS.md).",
    );

    this.name = "MissingSupabaseEnvError";
    this.missing = missing;
  }
}

/** Una variable sin poner o puesta en blanco cuenta igual: falta. */
function value(env: Record<string, string | undefined>, name: string): string {
  return (env[name] ?? "").trim();
}

/**
 * Lee y comprueba las dos variables. Función pura para poder probarla sin
 * tocar el entorno del proceso.
 */
export function readSupabaseEnv(env: Record<string, string | undefined>): SupabaseEnv {
  const url = value(env, SUPABASE_URL_VAR);
  const publishableKey = value(env, SUPABASE_KEY_VAR);

  const missing = [
    ...(url === "" ? [SUPABASE_URL_VAR] : []),
    ...(publishableKey === "" ? [SUPABASE_KEY_VAR] : []),
  ];

  if (missing.length > 0) throw new MissingSupabaseEnvError(missing);

  return { url, publishableKey };
}

/**
 * Las variables del proceso. Se leen una a una y no con `process.env` entero
 * para que Next pueda sustituirlas en compilación.
 */
export function supabaseEnv(): SupabaseEnv {
  return readSupabaseEnv({
    [SUPABASE_URL_VAR]: process.env.NEXT_PUBLIC_SUPABASE_URL,
    [SUPABASE_KEY_VAR]: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
}
