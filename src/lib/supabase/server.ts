/**
 * Cliente de Supabase para el servidor: Server Components, Server Actions y
 * `proxy.ts`.
 *
 * Usa `@supabase/ssr` con las cookies de Next, que es lo que funciona con el
 * App Router (`docs/DATOS.md` 3.4). Se crea **uno por petición**: compartirlo
 * entre peticiones mezclaría sesiones de distintas personas.
 */

import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

import type { Database } from "@/lib/supabase/database";
import { supabaseEnv } from "@/lib/supabase/env";

/** El cliente con el esquema del campus ya puesto. */
export type CampusSupabaseClient = SupabaseClient<Database>;

export async function createSupabaseServerClient(): Promise<CampusSupabaseClient> {
  const store = await cookies();
  const { url, publishableKey } = supabaseEnv();

  return createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (cookiesToSet) => {
        try {
          for (const { name, value, options } of cookiesToSet) {
            store.set(name, value, options);
          }
        } catch {
          // Un Server Component no puede escribir cookies: ahí sólo se lee. El
          // refresco de la sesión lo hace `proxy.ts`, que sí puede escribirlas.
          return;
        }
      },
    },
  });
}
