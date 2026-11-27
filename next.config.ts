import type { NextConfig } from "next";

/*
 * Sin `cacheComponents` (y sin `partialPrefetching`, que vive de él): con esa
 * opción, cada lectura dinámica —los `searchParams` de /sesiones hoy, las
 * cookies de la sesión en el ciclo 3— exige su `<Suspense>`, y lo que hay
 * dentro del boundary se envía en un `<div hidden>` que sólo saca de ahí un
 * script. Sin JavaScript no se vería nada, y el campus tiene que funcionar sin
 * él. El prerenderizado parcial no compensa a cambio de eso.
 */
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
