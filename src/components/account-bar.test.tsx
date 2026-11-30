import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AccountBar } from "@/components/account-bar";

describe("AccountBar", () => {
  it("sin sesión ofrece entrar", () => {
    render(<AccountBar user={null} />);

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
      "href",
      "/entrar",
    );
    expect(screen.queryByRole("button", { name: "Salir" })).toBeNull();
  });

  it("con sesión enseña el correo y el botón de salir", () => {
    render(
      <AccountBar
        user={{ id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" }}
      />,
    );

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Entrar" })).toBeNull();
  });

  it("salir es un botón de un formulario, no un enlace", () => {
    render(
      <AccountBar
        user={{ id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" }}
      />,
    );

    const salir = screen.getByRole("button", { name: "Salir" });

    expect(salir).toHaveAttribute("type", "submit");
    expect(salir.closest("form")).not.toBeNull();
  });

  it("dice algo cuando la cuenta no trae correo", () => {
    render(
      <AccountBar user={{ id: "11111111-1111-4111-8111-111111111111", email: null }} />,
    );

    expect(screen.getByText("Cuenta sin correo")).toBeInTheDocument();
  });
});
