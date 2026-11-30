import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Notice } from "@/components/notice";

describe("Notice", () => {
  it("rotula el aviso y cuenta lo que pasa", () => {
    render(
      <Notice label="Aviso">
        <p>No se ha podido cargar tu progreso.</p>
      </Notice>,
    );

    expect(screen.getByText("Aviso")).toBeInTheDocument();
    expect(
      screen.getByText("No se ha podido cargar tu progreso."),
    ).toBeInTheDocument();
  });

  it("se puede anunciar como alerta cuando responde a algo que acabas de hacer", () => {
    render(
      <Notice label="Aviso" role="alert">
        <p>Ese correo o esa contraseña no son correctos.</p>
      </Notice>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Ese correo o esa contraseña no son correctos.",
    );
  });

  it("sin rol no anuncia nada: es un aviso que está ahí desde el principio", () => {
    render(
      <Notice label="Sin cuenta">
        <p>Entra para guardar tu progreso.</p>
      </Notice>,
    );

    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByRole("status")).toBeNull();
  });
});
