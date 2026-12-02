import { AccountBar } from "@/components/account-bar";
import { CampusNav, type CampusViewHref } from "@/components/campus-nav";
import { InstrumentLabel } from "@/components/instrument-label";
import type { CampusUser } from "@/lib/auth";
import { getGuideUrl } from "@/lib/campus";

/**
 * Cabecera de las cuatro vistas del campus: rótulo de instrumento, quién ha
 * entrado, la navegación y el título de la pantalla.
 *
 * El rótulo y la zona de cuenta comparten la primera fila y se reparten en dos
 * líneas cuando no caben, así que a 390 px no se amontonan; la navegación va
 * debajo, en su propia fila desplazable.
 */
export type CampusHeaderProps = {
  /** La persona que ha entrado, o `null`: el campus se mira sin cuenta. */
  user: CampusUser | null;
  /** La pantalla en la que estamos, para marcarla en la navegación. */
  current: CampusViewHref;
  /** Título de la pantalla: el único `h1` que lleva (directriz 3.6). */
  title: string;
  /** La bajada que va debajo del título. */
  intro: string;
  /** Rótulo sobre el título. Por defecto, el nombre del sitio. */
  eyebrow?: string;
};

export function CampusHeader({
  user,
  current,
  title,
  intro,
  eyebrow = "Campus virtual",
}: CampusHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-line pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <InstrumentLabel>{eyebrow}</InstrumentLabel>

        <AccountBar user={user} />
      </div>

      <CampusNav current={current} guideUrl={getGuideUrl()} />

      {/*
       * Jerarquía de periódico (Diseño 1.5): antetítulo en mono arriba,
       * titular en serif y en caja normal (Diseño 2.6.1) y entradilla de
       * 18 px, cortada a 68 caracteres de ancho (Diseño 1.6).
       */}
      <div className="flex flex-col gap-2">
        <h1 className="font-serif text-4xl font-semibold tracking-tight">{title}</h1>

        <p className="max-w-[68ch] text-lg text-ink-soft">{intro}</p>
      </div>
    </header>
  );
}
