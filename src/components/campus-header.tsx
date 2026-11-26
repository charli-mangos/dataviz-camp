import { InstrumentLabel } from "@/components/instrument-label";

/** Cabecera del campus: etiqueta de instrumento, nombre y bajada. */
export function CampusHeader() {
  return (
    <header className="flex flex-col gap-2 border-b border-line pb-6">
      <InstrumentLabel>Campus virtual</InstrumentLabel>

      <h1 className="text-3xl font-semibold tracking-tight">DATA VIZ CAMP</h1>

      <p className="text-ink-soft">
        Máster en visualización y análisis de datos
      </p>
    </header>
  );
}
