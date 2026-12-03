import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BRAND, CampusBar } from "@/components/campus-bar";

/**
 * La cabecera fija (Diseño 3.9) y la marca (Diseño 2.5.1). Se busca por rol
 * accesible (directriz 6.3): es una cabecera de verdad, con enlaces de verdad
 * y sin un script por medio.
 */
const USER = { id: "11111111-1111-4111-8111-111111111111", email: "alumna@ejemplo.es" };

describe("CampusBar", () => {
  it("es la cabecera de la página", () => {
    render(<CampusBar user={null} current="/" />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
  });

  it("lleva la marca, escrita `dataViz` y enlazada a Inicio", () => {
    render(<CampusBar user={null} current="/sesiones" />);

    const brand = screen.getByRole("link", { name: BRAND });

    expect(brand).toHaveAttribute("href", "/");
    expect(brand).toHaveTextContent("dataViz");
  });

  it("la marca no lleva «Camp» ni coletillas, ni se escribe en mayúsculas", () => {
    render(<CampusBar user={null} current="/" />);

    const bar = screen.getByRole("banner");

    expect(BRAND).toBe("dataViz");
    expect(bar).not.toHaveTextContent(/Data Viz Camp/);
    expect(bar).not.toHaveTextContent("DATAVIZ");
  });

  it("no lleva antetítulo que explique la marca (Diseño 2.5.1)", () => {
    render(<CampusBar user={null} current="/" />);

    expect(screen.queryByText(/Campus virtual/i)).not.toBeInTheDocument();
  });

  it("no trae la bajada: ésa se queda en la pantalla", () => {
    render(<CampusBar user={null} current="/" />);

    expect(
      screen.queryByText(/Campus de visualización y análisis de datos/),
    ).not.toBeInTheDocument();
  });

  it("en una vista del campus trae las secciones, con la actual marcada", () => {
    render(<CampusBar user={null} current="/recursos" />);

    const nav = screen.getByRole("navigation", { name: "Secciones" });

    expect(within(nav).getByRole("link", { name: "Recursos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("fuera de las cuatro vistas no trae secciones, sino la salida", () => {
    render(
      <CampusBar
        user={null}
        back={{ href: "/sesiones#A1-03", label: "Todas las sesiones" }}
      />,
    );

    expect(screen.queryByRole("navigation", { name: "Secciones" })).toBeNull();
    expect(
      screen.getByRole("link", { name: /Todas las sesiones/ }),
    ).toHaveAttribute("href", "/sesiones#A1-03");
  });

  it("sin cuenta ofrece entrar", () => {
    render(<CampusBar user={null} current="/" />);

    expect(screen.getByRole("link", { name: "Entrar" })).toHaveAttribute(
      "href",
      "/entrar",
    );
  });

  it("con cuenta enseña el correo y el botón de salir", () => {
    render(<CampusBar user={USER} current="/" />);

    expect(screen.getByText("alumna@ejemplo.es")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
  });

  it("puede ir sin zona de cuenta, para la pantalla que es la cuenta", () => {
    render(
      <CampusBar user={null} account={false} back={{ href: "/", label: "Inicio" }} />,
    );

    expect(screen.queryByRole("link", { name: "Entrar" })).toBeNull();
    expect(screen.getByRole("link", { name: /Inicio/ })).toHaveAttribute("href", "/");
  });

  it("se queda arriba al desplazar, con filete y sin sombra (Diseño 3.9 y 1.2)", () => {
    render(<CampusBar user={null} current="/" />);

    const bar = screen.getByRole("banner");

    expect(bar).toHaveClass("sticky", "top-0", "border-b", "border-line", "bg-surface");
    expect(bar.className).not.toContain("shadow");
  });
});
