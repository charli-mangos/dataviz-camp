import type { Metadata } from "next";

import { CampusBar } from "@/components/campus-bar";
import { CampusMain } from "@/components/campus-main";
import { MethodGuide } from "@/components/method-guide";
import { ScreenTitle } from "@/components/screen-title";
import { getAuthState } from "@/lib/auth";
import { getGuideUrl } from "@/lib/campus";

/**
 * Cómo trabajar: el método del campus — el cuaderno, el repo, el diario visual,
 * cómo publicar las entregas, cómo es una sesión y qué hacer si te atascas.
 *
 * Es contenido estático: no lee progreso ni filtros, sólo quién ha entrado para
 * la cabecera. Los textos son los del artifact original, literales.
 */
export const metadata: Metadata = {
  title: "Cómo trabajar — dataViz",
  description:
    "El método del campus: el cuaderno, el repo, el diario visual y cómo publicar las entregas.",
};

export default async function ComoTrabajarPage() {
  const auth = await getAuthState();

  return (
    <>
      <CampusBar user={auth.user} current="/como-trabajar" />

      <CampusMain>
        <ScreenTitle
          eyebrow="Antes de empezar"
          title="Cómo trabajar en el campus"
          intro="Cuatro herramientas que aparecen en muchas sesiones. Prepáralas una vez, en tu primera sesión o antes, y el resto irá solo."
        />

        <MethodGuide guideUrl={getGuideUrl()} />
      </CampusMain>
    </>
  );
}
