// Agente Testing · no modificar sin autorización del Orquestador.
// Adaptado por Develop en el ciclo 6, con autorización del Orquestador: el
// encargo era justamente ese copy. «Abrir sesión» pasa a «Ir a la sesión»
// (en español «abrir sesión» es también entrar en la cuenta, y el botón sale
// cuando ya has entrado) y el botón lleva ya a la pantalla de la sesión,
// `/sesiones/A4-07`, en vez del ancla del listado. No se ha quitado ninguna
// comprobación: siguen siendo las mismas, con el texto y la ruta nuevos.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NextSessionPanel } from "@/components/next-session-panel";
import type { Session, Subject } from "@/lib/campus";

const subject: Subject = {
  id: "A4",
  name: "Visualización web",
  description: "Del dato al SVG.",
  deliverable: "P3 · Mercado de la piedra natural",
};

const session: Session = {
  id: "A4-07",
  subjectId: "A4",
  number: 7,
  type: "do",
  title: "Escalas y ejes a mano",
  steps: ["Monta un eje con d3-scale."],
  resourceIds: [],
  activityCode: "A4.3",
  flag: "ent",
  outcome: "Un eje tuyo, sin librería de gráficos.",
};

describe("NextSessionPanel", () => {
  it("enseña el código de la sesión con cero delante (Diseño 1.4)", () => {
    render(<NextSessionPanel session={session} subject={subject} />);

    expect(
      screen.getByRole("region", { name: "Tu siguiente sesión" }),
    ).toHaveTextContent("A4 · 07");
  });

  it("enseña el título, la asignatura y el primer paso", () => {
    render(<NextSessionPanel session={session} subject={subject} />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Escalas y ejes a mano" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Visualización web")).toBeInTheDocument();
    expect(screen.getByText("Monta un eje con d3-scale.")).toBeInTheDocument();
  });

  it("enlaza a la pantalla de la sesión", () => {
    render(<NextSessionPanel session={session} subject={subject} />);

    expect(screen.getByRole("link", { name: "Ir a la sesión" })).toHaveAttribute(
      "href",
      "/sesiones/A4-07",
    );
  });

  it("avisa cuando ya no queda ninguna sesión pendiente", () => {
    render(<NextSessionPanel session={null} subject={null} />);

    expect(screen.getByText("Has terminado todas las sesiones.")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Ir a la sesión" })).not.toBeInTheDocument();
  });

  it("aguanta una sesión sin pasos", () => {
    render(
      <NextSessionPanel session={{ ...session, steps: [] }} subject={subject} />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: "Escalas y ejes a mano" }),
    ).toBeInTheDocument();
  });

  it("aguanta una sesión cuya asignatura no se encuentra", () => {
    render(<NextSessionPanel session={session} subject={null} />);

    expect(screen.queryByText("Visualización web")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ir a la sesión" })).toBeInTheDocument();
  });
});
