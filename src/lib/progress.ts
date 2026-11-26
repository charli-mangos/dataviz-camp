/**
 * Cálculo de progreso del campus.
 *
 * Módulo puro (sin React, sin acceso a red ni a base de datos) para que el
 * agente Testing pueda cubrirlo con tests unitarios rápidos.
 */

export type LessonStatus = "pending" | "completed";

export type LessonProgress = {
  lessonId: string;
  status: LessonStatus;
};

/**
 * Porcentaje de lecciones completadas (0-100, entero).
 * Una lista vacía devuelve 0: un módulo sin lecciones no está "completo".
 */
export function completionRate(lessons: readonly LessonProgress[]): number {
  if (lessons.length === 0) return 0;

  const completed = lessons.filter((lesson) => lesson.status === "completed").length;

  return Math.round((completed / lessons.length) * 100);
}

/** Un módulo está completo cuando tiene lecciones y todas están completadas. */
export function isModuleComplete(lessons: readonly LessonProgress[]): boolean {
  return lessons.length > 0 && lessons.every((lesson) => lesson.status === "completed");
}

/** Primera lección pendiente: el "continuar donde lo dejaste". */
export function nextLesson(
  lessons: readonly LessonProgress[],
): LessonProgress | null {
  return lessons.find((lesson) => lesson.status === "pending") ?? null;
}
