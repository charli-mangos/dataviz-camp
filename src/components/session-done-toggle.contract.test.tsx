// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SessionDoneToggle } from "@/components/session-done-toggle";

/**
 * El contrato de la casilla, que es criterio de aceptación del ciclo 3:
 *
 * - **Nunca una casilla que no guarde nada.** Sin cuenta no hay dónde escribir,
 *   así que en el hueco va un enlace a `/entrar`, no un `checkbox` muerto.
 * - Con cuenta, lo que guarda es un `<form>` que se envía por `POST`: funciona
 *   sin JavaScript, igual que el resto del campus.
 */
vi.mock("@/lib/progress-actions", () => ({
  setSessionDone: vi.fn(),
}));

const session = { id: "A4-07", title: "Interacción y beeswarm" };

function renderToggle(overrides: { done?: boolean; signedIn?: boolean } = {}) {
  return render(
    <SessionDoneToggle
      session={session}
      done={overrides.done ?? false}
      signedIn={overrides.signedIn ?? true}
      returnPath="/sesiones?tipo=do"
    />,
  );
}

describe("la casilla nunca finge que guarda", () => {
  it("sin cuenta no hay ningún checkbox en el hueco", () => {
    const { container } = renderToggle({ signedIn: false });

    expect(container.querySelector('input[type="checkbox"]')).toBeNull();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("sin cuenta el hueco es un enlace a entrar, y lo dice en su nombre", () => {
    renderToggle({ signedIn: false });

    const link = screen.getByRole("link", {
      name: `Entra para guardar el progreso de: ${session.title}`,
    });

    expect(link).toHaveAttribute("href", "/entrar");
  });

  it("sin cuenta no hay formulario que enviar", () => {
    const { container } = renderToggle({ signedIn: false });

    expect(container.querySelector("form")).toBeNull();
  });

  it("con cuenta tampoco se usa un checkbox: es un botón de envío", () => {
    const { container } = renderToggle({ signedIn: true });

    expect(container.querySelector('input[type="checkbox"]')).toBeNull();
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("con cuenta el botón vive dentro de un formulario, para funcionar sin JavaScript", () => {
    const { container } = renderToggle({ signedIn: true });

    const form = container.querySelector("form");

    expect(form).not.toBeNull();
    expect(form?.contains(screen.getByRole("button"))).toBe(true);
  });

  it("lo que viaja en el formulario es la sesión, la intención y la vuelta", () => {
    const { container } = renderToggle({ signedIn: true, done: false });

    const fields = Object.fromEntries(
      [...container.querySelectorAll('input[type="hidden"]')].map((input) => [
        input.getAttribute("name"),
        input.getAttribute("value"),
      ]),
    );

    expect(fields).toEqual({
      sesion: "A4-07",
      hecha: "1",
      volver: "/sesiones?tipo=do",
    });
  });

  it("si ya está hecha, la intención que viaja es desmarcarla", () => {
    const { container } = renderToggle({ signedIn: true, done: true });

    expect(
      container.querySelector('input[name="hecha"]')?.getAttribute("value"),
    ).toBe("0");
  });

  it("el nombre del botón distingue marcar de desmarcar", () => {
    const { unmount } = renderToggle({ signedIn: true, done: false });

    expect(
      screen.getByRole("button", { name: `Marcar como hecha: ${session.title}` }),
    ).toBeInTheDocument();

    unmount();
    renderToggle({ signedIn: true, done: true });

    expect(
      screen.getByRole("button", { name: `Desmarcar como hecha: ${session.title}` }),
    ).toBeInTheDocument();
  });
});
