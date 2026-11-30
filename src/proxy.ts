/**
 * Refresco de la sesión en cada petición (`docs/DATOS.md` 3.4).
 *
 * En Next.js 16 el fichero `middleware.ts` está **deprecado y renombrado a
 * `proxy.ts`** (`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/middleware.md`,
 * directriz 2.8). Es el mismo convenio con otro nombre: se ejecuta antes de
 * renderizar y aquí puede escribir cookies, que un Server Component no puede.
 *
 * Lo único que hace es pedir el usuario: esa llamada renueva el token cuando
 * toca y `setAll` devuelve las cookies nuevas en la respuesta. Si Supabase no
 * responde, la petición sigue y el campus se ve sin progreso.
 */

import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { supabaseEnv } from "@/lib/supabase/env";

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const response = NextResponse.next({ request });

  // Si falta configuración, el error sale aquí, en la primera petición, con el
  // nombre de la variable que falta (no se traga: ver `MissingSupabaseEnvError`).
  const { url, publishableKey } = supabaseEnv();

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet, headers) => {
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }

        // Una respuesta que trae cookies de sesión no la puede cachear un CDN.
        for (const [header, value] of Object.entries(headers)) {
          response.headers.set(header, value);
        }
      },
    },
  });

  try {
    await supabase.auth.getUser();
  } catch (error) {
    console.error("proxy: no se ha podido refrescar la sesión de Supabase", error);
  }

  return response;
}

export const config = {
  /*
   * Fuera lo que no necesita sesión: estáticos, imágenes optimizadas, el
   * favicon y los ficheros de `public/`. Sin este filtro el refresco se
   * ejecutaría también para cada CSS y cada imagen.
   */
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt)$).*)"],
};
