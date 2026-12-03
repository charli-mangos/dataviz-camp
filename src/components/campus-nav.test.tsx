import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CAMPUS_VIEWS, CampusNav } from "@/components/campus-nav";

/**
 * La navegación es de enlaces y se resuelve en el servidor: la pantalla actual
 * se marca con `aria-current="page"` y no depende de ningún script ni del
 * `hover` (directriz 3.3). Se busca por rol accesible (directriz 6.3).
 */
describe("CampusNav", () => {
  it("se presenta como la navegación de secciones", () => {
    render(<CampusNav current="/" />);

    expect(screen.getByRole("navigation", { name: "Secciones" })).toBeInTheDocument();
  });

  it("ofrece las cuatro vistas del campus con su ruta", () => {
    render(<CampusNav current="/" />);

    for (const view of CAMPUS_VIEWS) {
      expect(screen.getByRole("link", { name: view.label })).toHaveAttribute(
        "href",
        view.href,
      );
    }
  });

  it("marca la pantalla actual y sólo ésa", () => {
    render(<CampusNav current="/recursos" />);

    const current = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("aria-current") === "page");

    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent("Recursos");
  });

  it("no marca como actual la vista en la que no estamos", () => {
    render(<CampusNav current="/recursos" />);

    expect(screen.getByRole("link", { name: "Sesiones" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("no lleva más enlaces que las cuatro vistas del campus", () => {
    render(<CampusNav current="/" />);

    expect(screen.getAllByRole("link")).toHaveLength(CAMPUS_VIEWS.length);
  });

  it("ya no enlaza la guía del máster: ésa vive en el contenido", () => {
    render(<CampusNav current="/" />);

    expect(screen.queryByRole("link", { name: /guía/i })).not.toBeInTheDocument();

    // Ninguna de las cuatro se va fuera de la app.
    for (const link of screen.getAllByRole("link")) {
      expect(link).not.toHaveAttribute("target");
    }
  });
});
