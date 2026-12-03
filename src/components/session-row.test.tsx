import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SESSION_DETAILS_GROUP, SessionRow } from "@/components/session-row";
import type { Session } from "@/lib/campus";
import type { SessionDoneContext } from "@/lib/session-done";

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

function renderRow(
  overrides: Partial<Session> = {},
  doneContext?: SessionDoneContext,
): void {
  render(
    <ul>
      <SessionRow session={makeSession(overrides)} doneContext={doneContext} />
    </ul>,
  );
}

/** Lo que ve quien ha entrado, con lo que tenga marcado. */
function signedIn(completedIds: string[] = []): SessionDoneContext {
  return {
    completed: new Set(completedIds),
    signedIn: true,
    returnPath: "/sesiones?asignatura=A1",
  };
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

  it("el título lleva a la pantalla de la sesión", () => {
    renderRow();

    expect(
      screen.getByRole("link", { name: "Primeros gráficos en Datawrapper" }),
    ).toHaveAttribute("href", "/sesiones/A1-07");
  });

  it("empieza cerrada y se abre al tocar el resumen", async () => {
    const user = userEvent.setup();
    renderRow();

    const details = screen.getByRole("group");

    expect(details).not.toHaveAttribute("open");

    // Se toca el número, que es resumen pero no es el enlace del título: al
    // tocar el título se navega a la sesión y no se despliega nada.
    await user.click(screen.getByText("07"));

    expect(details).toHaveAttribute("open");
  });

  it("comparte el grupo del acordeón con las demás sesiones", () => {
    renderRow();

    // Mismo `name` en todas: el navegador cierra la que estuviera abierta al
    // abrir otra, sin una línea de JavaScript.
    expect(screen.getByRole("group")).toHaveAttribute("name", SESSION_DETAILS_GROUP);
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

  it("con cuenta trae su casilla, con el nombre de la sesión", () => {
    renderRow({}, signedIn());

    expect(
      screen.getByRole("button", {
        name: "Marcar como hecha: Primeros gráficos en Datawrapper",
      }),
    ).toBeInTheDocument();
  });

  it("una sesión ya hecha ofrece desmarcarla", () => {
    renderRow({}, signedIn(["A1-07"]));

    expect(
      screen.getByRole("button", {
        name: "Desmarcar como hecha: Primeros gráficos en Datawrapper",
      }),
    ).toBeInTheDocument();
  });

  it("sin cuenta no hay casilla: hay un enlace a entrar", () => {
    renderRow();

    expect(screen.queryByRole("button")).toBeNull();
    expect(
      screen.getByRole("link", {
        name: "Entra para guardar el progreso de: Primeros gráficos en Datawrapper",
      }),
    ).toHaveAttribute("href", "/entrar");
  });
});
