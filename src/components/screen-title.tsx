import { InstrumentLabel } from "@/components/instrument-label";

/**
 * El titular de una pantalla: antetítulo opcional, `h1` en serif y entradilla.
 *
 * Antes esto era `CampusHeader` y cargaba también con la navegación y la
 * cuenta; ahora eso vive en la cabecera fija (`CampusBar`, Diseño 3.9) y aquí
 * se queda lo que es de la pantalla y se desplaza con ella.
 *
 * Jerarquía de periódico (Diseño 1.5): el titular y su entradilla se leen como
 * una pieza, a 8 px, y 24 px hasta el filete que cierra el bloque; los 48 px
 * que lo separan de la primera sección los pone `CampusMain` (Diseño 1.6.2).
 *
 * El antetítulo ya no es «CAMPUS VIRTUAL» por defecto: la marca no necesita
 * que le expliquen lo que es (Diseño 2.5.1). Sólo lo lleva quien tiene algo
 * que decir ahí, como «Antes de empezar».
 */
export type ScreenTitleProps = {
  /** El único `h1` de la pantalla (directriz 3.6). */
  title: string;
  /** La bajada que va debajo del titular. */
  intro: string;
  /** Segundo párrafo de la entradilla, pegado al primero. */
  note?: string;
  /** Antetítulo en monoespaciada, cuando aporta algo. */
  eyebrow?: string;
};

export function ScreenTitle({ title, intro, note, eyebrow }: ScreenTitleProps) {
  return (
    <header className="flex flex-col gap-2 border-b border-line pb-6">
      {eyebrow === undefined ? null : <InstrumentLabel as="p">{eyebrow}</InstrumentLabel>}

      <h1 className="font-serif text-4xl font-semibold tracking-tight">{title}</h1>

      <p className="max-w-[68ch] text-lg text-ink-soft">{intro}</p>

      {note === undefined ? null : (
        <p className="max-w-[68ch] text-ink-soft">{note}</p>
      )}
    </header>
  );
}
