import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";
import { campusProgress, getSessions, getSubjects } from "@/lib/campus";
import { sessionCode } from "@/lib/session-code";

// La vista arranca sin nada hecho: el progreso del alumno llega en el ciclo 3.
const progress = campusProgress([]);
const firstSession = getSessions()[0];
const firstSubject = getSubjects()[0];

if (firstSession === undefined || firstSubject === undefined) {
  throw new Error("el campus tiene que traer sesiones y asignaturas");
}

describe("Inicio", () => {
  it("muestra el nombre del campus como único encabezado de nivel 1", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "DATA VIZ CAMP",
    );
  });

  it("muestra la bajada del máster", () => {
    render(<HomePage />);

    expect(
      screen.getByText("Máster en visualización y análisis de datos"),
    ).toBeInTheDocument();
  });

  it("explica cómo funcionan las sesiones, con el texto del artifact", () => {
    render(<HomePage />);

    expect(
      screen.getByText(
        "Cada sesión dura unas 2,5 h. Alterna aprender y practicar, sin fechas: haz las que puedas y márcalas.",
      ),
    ).toBeInTheDocument();
  });

  it("muestra el expediente con las tres cifras del campus", () => {
    render(<HomePage />);

    const record = screen.getByRole("region", { name: "Expediente" });

    expect(record).toHaveTextContent(`${progress.done}/${progress.total}`);
    expect(record).toHaveTextContent(`${progress.hoursLeft} h`);
    expect(record).toHaveTextContent(
      `${progress.deliverablesDone}/${progress.deliverablesTotal}`,
    );
  });

  it("muestra la rejilla de progreso con una celda por sesión", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("img", {
        name: `Progreso por sesión: ${progress.done} de ${progress.total} sesiones hechas`,
      }),
    ).toBeInTheDocument();
  });

  it("propone la primera sesión pendiente con su código y su asignatura", () => {
    render(<HomePage />);

    const next = screen.getByRole("region", { name: "Tu siguiente sesión" });

    expect(next).toHaveTextContent(sessionCode(firstSession));
    expect(next).toHaveTextContent(firstSubject.name);
    expect(
      screen.getByRole("heading", { level: 3, name: firstSession.title }),
    ).toBeInTheDocument();
  });

  it("enlaza la siguiente sesión con su sitio en el listado de sesiones", () => {
    render(<HomePage />);

    expect(screen.getByRole("link", { name: "Abrir sesión" })).toHaveAttribute(
      "href",
      `/sesiones#${firstSession.id}`,
    );
  });

  it("muestra las ocho asignaturas con su enlace a las sesiones", () => {
    render(<HomePage />);

    const subjects = getSubjects();

    expect(screen.getAllByRole("article")).toHaveLength(subjects.length);

    for (const subject of subjects) {
      expect(
        screen.getByRole("heading", { level: 3, name: subject.name }),
      ).toBeInTheDocument();

      expect(
        screen.getByRole("link", { name: `Ver sesiones de ${subject.name}` }),
      ).toHaveAttribute("href", `/sesiones?asignatura=${subject.id}`);
    }
  });

  it("muestra la barra de progreso de cada asignatura", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("progressbar", { name: `Progreso de ${firstSubject.name}` }),
    ).toBeInTheDocument();
  });

  it("muestra la entrega de cada asignatura", () => {
    render(<HomePage />);

    expect(screen.getByText(firstSubject.deliverable)).toBeInTheDocument();
  });
});
