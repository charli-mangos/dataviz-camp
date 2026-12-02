import type { Metadata } from "next";

import { CampusHeader } from "@/components/campus-header";
import { MethodGuide } from "@/components/method-guide";
import { getAuthState } from "@/lib/auth";
import { getGuideUrl } from "@/lib/campus";

/**
 * Cómo trabajar: el método del máster — el cuaderno, el repo, el diario visual,
 * cómo publicar las entregas, cómo es una sesión y qué hacer si te atascas.
 *
 * Es contenido estático: no lee progreso ni filtros, sólo quién ha entrado para
 * la cabecera. Los textos son los del artifact original, literales.
 */
export const metadata: Metadata = {
  title: "Cómo trabajar — Data Viz Camp",
  description:
    "El método del máster: el cuaderno, el repo, el diario visual y cómo publicar las entregas.",
};

export default async function ComoTrabajarPage() {
  const auth = await getAuthState();

  return (
    <main className="mx-auto flex w-full max-w-campus flex-1 flex-col gap-6 px-4 py-8 md:px-6 lg:px-10">
      <CampusHeader
        user={auth.user}
        current="/como-trabajar"
        eyebrow="Antes de empezar"
        title="CÓMO TRABAJAR EN EL MÁSTER"
        intro="Cuatro herramientas que aparecen en muchas sesiones. Prepáralas una vez, en tu primera sesión o antes, y el resto irá solo."
      />

      <MethodGuide guideUrl={getGuideUrl()} />
    </main>
  );
}
