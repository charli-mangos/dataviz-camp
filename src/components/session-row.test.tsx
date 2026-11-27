import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SessionRow } from "@/components/session-row";
import type { Session } from "@/lib/campus";

function makeSession(overrides: Partial<Session> = {}): Session {
  return {
    id: "A1-07",
    subjectId: "A1",
    number: 7,
    type: "do",
    title: "Primeros gráficos en Datawrapper",
    steps: ["Crea una cuenta gratuita.", "Sigue los tutoriales."],
    // `wilke` y `cairo` son recursos reales del campus: el componente los
    // resuelve contra `content/campus.json`.
    resourceIds: ["wilke", "cairo"],
    activityCode: "A1.3",
    flag: null,
    outcome: "3 gráficos de práctica en tu cuenta.",
    ...overrides,
  };
}

function renderRow(overrides: Partial<Session> = {}): void {
  render(
    <ul>
      <SessionRow session={makeSession(overrides)} />
    </ul>,
  );
}

describe("SessionRow", () => {
  it("muestra el número de sesión con cero delante y el título", () => {
    renderRow();

    expect(screen.getByText("07")).toBeInTheDocument();
    expect(screen.getByText("Primeros gráficos en Datawrapper")).toBeInTheDocument();
  });

  it("muestra las marcas de tipo y el código de actividad", () => {
    renderRow({ flag: "ent" });

    expect(screen.getByText("Practicar")).toBeInTheDocument();
    expect(screen.getByText("Entrega")).toBeInTheDocument();
    expect(screen.getByText("A1.3")).toBeInTheDocument();
  });

  it("lleva el id de la sesión para que los enlaces de Inicio salten hasta ella", () => {
    renderRow();

    expect(document.getElementById("A1-07")).not.toBeNull();
  });

  it("empieza cerrada y se abre al tocar el resumen", async () => {
    const user = userEvent.setup();
    renderRow();

    const details = screen.getByRole("group");

    expect(details).not.toHaveAttribute("open");

    await user.click(screen.getByText("Primeros gráficos en Datawrapper"));

    expect(details).toHaveAttribute("open");
  });

  it("detalla qué hacer, el resultado y los recursos", () => {
    renderRow();

    expect(
      screen.getByRole("heading", { level: 4, name: "Qué hacer" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Crea una cuenta gratuita.")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 4, name: "Al terminar tendrás" }),
    ).toBeInTheDocument();
    expect(screen.getByText("3 gráficos de práctica en tu cuenta.")).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 4, name: "Recursos" }),
    ).toBeInTheDocument();
  });

  it("enlaza cada recurso en una pestaña nueva, con su coste", () => {
    renderRow();

    const resource = screen.getByRole("link", {
      name: /Fundamentals of Data Visualization/,
    });

    expect(resource).toHaveAttribute("href", "https://clauswilke.com/dataviz/");
    expect(resource).toHaveAttribute("target", "_blank");
    expect(resource).toHaveAttribute("rel", "noopener");

    expect(screen.getByText("gratis")).toBeInTheDocument();
    expect(screen.getByText("barato")).toBeInTheDocument();
  });

  it("dice qué hacer cuando la sesión no trae recursos", () => {
    renderRow({ resourceIds: [] });

    expect(
      screen.getByText(/Trabajo propio con lo que ya tienes/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /guía/ })).toBeInTheDocument();
  });

  it("no pinta el bloque de resultado cuando la sesión no lo tiene", () => {
    renderRow({ outcome: null });

    expect(
      screen.queryByRole("heading", { level: 4, name: "Al terminar tendrás" }),
    ).not.toBeInTheDocument();
  });
});
