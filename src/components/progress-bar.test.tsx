// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProgressBar } from "@/components/progress-bar";

describe("ProgressBar", () => {
  it("expone el recuento como barra de progreso accesible", () => {
    render(
      <ProgressBar progress={{ done: 7, total: 14, percent: 50 }} label="Progreso de A4" />,
    );

    const bar = screen.getByRole("progressbar", { name: "Progreso de A4" });

    expect(bar).toHaveAttribute("aria-valuenow", "7");
    expect(bar).toHaveAttribute("aria-valuemax", "14");
    expect(bar).toHaveAttribute("aria-valuetext", "7 de 14 sesiones, 50%");
  });

  it("enseña la cifra al lado de la barra (Diseño 3.6)", () => {
    render(
      <ProgressBar progress={{ done: 7, total: 14, percent: 50 }} label="Progreso de A4" />,
    );

    expect(screen.getByText("7/14 · 50%")).toBeInTheDocument();
  });

  it("aguanta una asignatura sin nada hecho", () => {
    render(
      <ProgressBar progress={{ done: 0, total: 8, percent: 0 }} label="Progreso de A1" />,
    );

    expect(
      screen.getByRole("progressbar", { name: "Progreso de A1" }),
    ).toHaveAttribute("aria-valuenow", "0");
  });

  it("aguanta una asignatura completada", () => {
    render(
      <ProgressBar progress={{ done: 8, total: 8, percent: 100 }} label="Progreso de A1" />,
    );

    expect(screen.getByText("8/8 · 100%")).toBeInTheDocument();
  });

  it("aguanta una lista vacía sin romper la barra", () => {
    render(
      <ProgressBar progress={{ done: 0, total: 0, percent: 0 }} label="Progreso de A9" />,
    );

    expect(
      screen.getByRole("progressbar", { name: "Progreso de A9" }),
    ).toBeInTheDocument();
  });
});
