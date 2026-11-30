import { AccountBar } from "@/components/account-bar";
import { InstrumentLabel } from "@/components/instrument-label";
import type { CampusUser } from "@/lib/auth";

/**
 * Cabecera del campus: etiqueta de instrumento, nombre, bajada y quién ha
 * entrado.
 */
export type CampusHeaderProps = {
  /** La persona que ha entrado, o `null`: el campus se mira sin cuenta. */
  user: CampusUser | null;
};

export function CampusHeader({ user }: CampusHeaderProps) {
  return (
    <header className="flex flex-col gap-2 border-b border-line pb-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <InstrumentLabel>Campus virtual</InstrumentLabel>

        <AccountBar user={user} />
      </div>

      <h1 className="text-3xl font-semibold tracking-tight">DATA VIZ CAMP</h1>

      <p className="text-ink-soft">
        Máster en visualización y análisis de datos
      </p>
    </header>
  );
}
