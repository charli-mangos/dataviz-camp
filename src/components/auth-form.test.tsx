import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { AuthForm } from "@/components/auth-form";
import { AUTH_FIELD, type AuthFormState } from "@/lib/auth-form";

function renderForm(
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>,
): void {
  render(
    <AuthForm
      action={action}
      title="Entrar"
      submitLabel="Entrar"
      passwordAutoComplete="current-password"
      idPrefix="entrar"
    />,
  );
}

const ok = async (): Promise<AuthFormState> => ({ error: null });

describe("AuthForm", () => {
  it("tiene los dos campos con su etiqueta asociada", () => {
    renderForm(ok);

    expect(screen.getByLabelText("Correo")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Contraseña")).toHaveAttribute("type", "password");
  });

  it("rellena el autocompletado que toca", () => {
    renderForm(ok);

    expect(screen.getByLabelText("Correo")).toHaveAttribute("autocomplete", "email");
    expect(screen.getByLabelText("Contraseña")).toHaveAttribute(
      "autocomplete",
      "current-password",
    );
  });

  it("pide una contraseña nueva cuando se está creando la cuenta", () => {
    render(
      <AuthForm
        action={ok}
        title="Crear cuenta"
        submitLabel="Crear cuenta"
        passwordAutoComplete="new-password"
        idPrefix="crear"
        hint="No hay que confirmar nada."
      />,
    );

    expect(screen.getByLabelText("Contraseña")).toHaveAttribute(
      "autocomplete",
      "new-password",
    );
    expect(screen.getByText("No hay que confirmar nada.")).toBeInTheDocument();
  });

  it("manda los campos con los nombres que espera la acción", () => {
    renderForm(ok);

    expect(screen.getByLabelText("Correo")).toHaveAttribute("name", AUTH_FIELD.email);
    expect(screen.getByLabelText("Contraseña")).toHaveAttribute(
      "name",
      AUTH_FIELD.password,
    );
  });

  it("empieza sin ningún aviso", () => {
    renderForm(ok);

    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("enseña en la página el error que devuelve la acción", async () => {
    const user = userEvent.setup();
    const action = vi.fn(
      async (): Promise<AuthFormState> => ({
        error: "Ese correo o esa contraseña no son correctos.",
      }),
    );

    renderForm(action);

    await user.type(screen.getByLabelText("Correo"), "alumna@ejemplo.es");
    await user.type(screen.getByLabelText("Contraseña"), "lo-que-sea");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(action).toHaveBeenCalled();
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Ese correo o esa contraseña no son correctos.",
    );
  });
});
