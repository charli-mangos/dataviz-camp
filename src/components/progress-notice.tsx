import { Notice } from "@/components/notice";

/**
 * El aviso de que el progreso no va: ni se ha podido leer, ni se ha podido
 * guardar el último cambio.
 *
 * Lo comparten el listado y la pantalla de una sesión, que son las dos
 * pantallas con casilla. Un fallo de la base de datos se cuenta, no se traga
 * (directriz 5.2); sin él, la casilla se quedaría sin marcar y parecería que
 * la persona no ha hecho nada.
 */
export type ProgressNoticeProps = {
  /** No se ha podido leer el progreso. */
  unavailable: boolean;
  /** El último cambio no se ha guardado: llega por la URL (`?aviso=progreso`). */
  saveFailed: boolean;
};

export function ProgressNotice({ unavailable, saveFailed }: ProgressNoticeProps) {
  if (!unavailable && !saveFailed) return null;

  return (
    <Notice label="Aviso" role="status">
      <p>
        {saveFailed && !unavailable
          ? "No se ha podido guardar ese cambio. El temario se ve entero; vuelve a probar en un momento."
          : "No se ha podido cargar tu progreso ahora mismo. El temario se ve entero; vuelve a probar en un momento."}
      </p>
    </Notice>
  );
}
