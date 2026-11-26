import { describe, expect, it } from "vitest";

import {
  completionRate,
  isModuleComplete,
  nextLesson,
  type LessonProgress,
} from "@/lib/progress";

const lessons = (...statuses: LessonProgress["status"][]): LessonProgress[] =>
  statuses.map((status, index) => ({ lessonId: `l${index + 1}`, status }));

describe("completionRate", () => {
  it("devuelve 0 cuando no hay lecciones", () => {
    expect(completionRate([])).toBe(0);
  });

  it("devuelve 100 cuando todas están completadas", () => {
    expect(completionRate(lessons("completed", "completed"))).toBe(100);
  });

  it("redondea al entero más cercano", () => {
    expect(completionRate(lessons("completed", "pending", "pending"))).toBe(33);
  });
});

describe("isModuleComplete", () => {
  it("un módulo sin lecciones no está completo", () => {
    expect(isModuleComplete([])).toBe(false);
  });

  it("detecta el módulo completo", () => {
    expect(isModuleComplete(lessons("completed"))).toBe(true);
    expect(isModuleComplete(lessons("completed", "pending"))).toBe(false);
  });
});

describe("nextLesson", () => {
  it("devuelve la primera lección pendiente", () => {
    expect(nextLesson(lessons("completed", "pending", "pending"))?.lessonId).toBe("l2");
  });

  it("devuelve null si no queda nada pendiente", () => {
    expect(nextLesson(lessons("completed"))).toBeNull();
  });
});
