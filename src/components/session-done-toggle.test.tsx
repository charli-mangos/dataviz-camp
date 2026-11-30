import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionDoneToggle } from "@/components/session-done-toggle";
import { MARK, PROGRESS_FIELD, UNMARK } from "@/lib/session-done";

const SESSION = { id: "A1-07", title: "Codificación, ejes y color" };

/** Lo que se enviaría al tocar la casilla, leído del propio formulario. */
function submitted(control: HTMLElement): FormData {
  const form = control.closest("form");

  expect(form).not.toBeNull();

  return new FormData(form as HTMLFormElement);
}

describe("SessionDoneToggle", () => {
  it("su nombre dice de qué sesión es", () => {
    render(
      <SessionDoneToggle
        session={SESSION}
        done={false}
        signedIn
        returnPath="/sesiones"
      />,
    );

    expect(
      screen.getByRole("button", {
        name: "Marcar como hecha: Codificación, ejes y color",
      }),
    ).toBeInTheDocument();
  });

  it("cuando está hecha, ofrece desmarcarla", () => {
    render(
      <SessionDoneToggle session={SESSION} done signedIn returnPath="/sesiones" />,
    );

    expect(
      screen.getByRole("button", {
        name: "Desmarcar como hecha: Codificación, ejes y color",
      }),
    ).toBeInTheDocument();
  });

  it("envía la sesión, qué hacer con ella y a dónde volver", () => {
    render(
      <SessionDoneToggle
        session={SESSION}
        done={false}
        signedIn
        returnPath="/sesiones?asignatura=A1&tipo=do"
      />,
    );

    const data = submitted(screen.getByRole("button"));

    expect(data.get(PROGRESS_FIELD.session)).toBe("A1-07");
    expect(data.get(PROGRESS_FIELD.done)).toBe(MARK);
    expect(data.get(PROGRESS_FIELD.returnTo)).toBe("/sesiones?asignatura=A1&tipo=do");
  });

  it("si ya está hecha, lo que envía es desmarcarla", () => {
    render(
      <SessionDoneToggle session={SESSION} done signedIn returnPath="/sesiones" />,
    );

    expect(submitted(screen.getByRole("button")).get(PROGRESS_FIELD.done)).toBe(UNMARK);
  });

  it("sin cuenta no hay casilla: hay un enlace que explica que hace falta entrar", () => {
    render(
      <SessionDoneToggle
        session={SESSION}
        done={false}
        signedIn={false}
        returnPath="/sesiones"
      />,
    );

    expect(screen.queryByRole("button")).toBeNull();

    expect(
      screen.getByRole("link", {
        name: "Entra para guardar el progreso de: Codificación, ejes y color",
      }),
    ).toHaveAttribute("href", "/entrar");
  });
});
