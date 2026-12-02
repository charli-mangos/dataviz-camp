// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SubjectList } from "@/components/subject-list";
import type { Subject } from "@/lib/campus";

// La capa de datos se simula (directriz 6.4): así se puede comprobar el estado
// vacío, que con el campus real (8 asignaturas) nunca se da.
const { subjects } = vi.hoisted(() => ({ subjects: { value: [] as Subject[] } }));

vi.mock("@/lib/campus", () => ({
  getSubjects: () => subjects.value,
  subjectProgress: () => ({ done: 0, total: 0, percent: 0 }),
}));

describe("SubjectList", () => {
  it("avisa cuando no hay ninguna asignatura cargada (directriz 3.7)", () => {
    subjects.value = [];

    render(<SubjectList completedIds={[]} />);

    expect(
      screen.getByText("Todavía no hay asignaturas cargadas."),
    ).toBeInTheDocument();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });

  it("pinta una tarjeta por asignatura", () => {
    subjects.value = [
      {
        id: "A1",
        name: "Fundamentos de visualización",
        description: "Elegir el gráfico con intención.",
        deliverable: "5 gráficos rehechos",
      },
      {
        id: "TFM",
        name: "Trabajo Fin de Máster",
        description: "El proyecto final.",
        deliverable: "TFM entregado",
      },
    ];

    render(<SubjectList completedIds={[]} />);

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(
      screen.queryByText("Todavía no hay asignaturas cargadas."),
    ).not.toBeInTheDocument();
  });
});
