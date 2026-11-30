/**
 * Marcar una sesión como hecha: el contrato del formulario y sus comprobaciones.
 *
 * Todo lo de aquí es puro y testeable (directriz 5.5). Lo que escribe en la
 * base de datos es `progress-actions.ts`.
 */

/** La ruta del listado, que es donde está la casilla. */
export const SESSIONS_PATH = "/sesiones";

/** Nombres de los campos del formulario de la casilla. */
export const PROGRESS_FIELD = {
  session: "sesion",
  /** `1` marca, `0` desmarca. */
  done: "hecha",
  /** A dónde volver después, con los filtros puestos. */
  returnTo: "volver",
} as const;

/** Valor del campo `hecha` que significa «márcala». */
export const MARK = "1";

/** Valor del campo `hecha` que significa «desmárcala». */
export const UNMARK = "0";

/**
 * Estado de las casillas de una pantalla: qué está hecho, si hay con qué
 * guardarlo y a dónde volver después de marcar.
 */
export type SessionDoneContext = {
  completed: ReadonlySet<string>;
  /** Hay sesión iniciada: sólo entonces hay casilla, y no un enlace a `/entrar`. */
  signedIn: boolean;
  /** La URL actual con sus filtros, para volver a ella al marcar. */
  returnPath: string;
};

/** Sin cuenta: nada hecho y la casilla invita a entrar (`docs/DATOS.md` 4.1). */
export const WITHOUT_ACCOUNT: SessionDoneContext = {
  completed: new Set<string>(),
  signedIn: false,
  returnPath: SESSIONS_PATH,
};

/**
 * ¿Ese id existe en el temario? Se comprueba **antes** de escribir
 * (`docs/DATOS.md` 2.2 y directriz 5.2): `session_id` es `text` sin clave
 * ajena, así que quien valida es la app.
 */
export function isKnownSessionId(
  sessionId: unknown,
  sessions: readonly { id: string }[],
): sessionId is string {
  if (typeof sessionId !== "string" || sessionId === "") return false;

  return sessions.some((session) => session.id === sessionId);
}

/**
 * La ruta de vuelta que llega en el formulario, sólo si es una ruta de esta
 * app: tiene que empezar por una barra y no parecer otra cosa (`//otro.sitio`,
 * `/\otro.sitio`). Si no cuadra, se vuelve al listado sin filtros.
 */
export function safeReturnPath(raw: unknown): string {
  if (typeof raw !== "string") return SESSIONS_PATH;

  const path = raw.trim();

  if (!path.startsWith("/")) return SESSIONS_PATH;
  if (path.startsWith("//") || path.startsWith("/\\")) return SESSIONS_PATH;
  if (/[\s#]/.test(path)) return SESSIONS_PATH;

  return path;
}

/** La misma ruta con el ancla de la sesión, para volver a donde estabas. */
export function returnPathWithAnchor(path: string, sessionId: string): string {
  return `${path}#${sessionId}`;
}

/**
 * Parámetro con el que la vuelta avisa de que el cambio no se ha guardado.
 * Los filtros ignoran lo que no conocen, así que no estorba a la URL.
 */
export const WARNING_PARAM = "aviso";

/** Valor del aviso: el progreso no se ha podido guardar. */
export const PROGRESS_WARNING = "progreso";

/** La misma ruta, pidiendo que la pantalla avise del fallo al guardar. */
export function withProgressWarning(path: string): string {
  const separator = path.includes("?") ? "&" : "?";
  return `${path}${separator}${WARNING_PARAM}=${PROGRESS_WARNING}`;
}
