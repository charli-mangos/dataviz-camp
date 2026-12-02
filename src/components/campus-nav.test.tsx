import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CAMPUS_VIEWS, CampusNav } from "@/components/campus-nav";

/**
 * La navegación es de enlaces y se resuelve en el servidor: la pantalla actual
 * se marca con `aria-current="page"` y no depende de ningún script ni del
 * `hover` (directriz 3.3). Se busca por rol accesible (directriz 6.3).
 */
const GUIDE = "https://ejemplo.es/guia";

describe("CampusNav", () => {
  it("se presenta como la navegación de secciones", () => {
    render(<CampusNav current="/" guideUrl={GUIDE} />);

    expect(screen.getByRole("navigation", { name: "Secciones" })).toBeInTheDocument();
  });

  it("ofrece las cuatro vistas del campus con su ruta", () => {
    render(<CampusNav current="/" guideUrl={GUIDE} />);

    for (const view of CAMPUS_VIEWS) {
      expect(screen.getByRole("link", { name: view.label })).toHaveAttribute(
        "href",
        view.href,
      );
    }
  });

  it("marca la pantalla actual y sólo ésa", () => {
    render(<CampusNav current="/recursos" guideUrl={GUIDE} />);

    const current = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("aria-current") === "page");

    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent("Recursos");
  });

  it("no marca como actual la vista en la que no estamos", () => {
    render(<CampusNav current="/recursos" guideUrl={GUIDE} />);

    expect(screen.getByRole("link", { name: "Sesiones" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("enlaza la guía del máster en otra pestaña, con rel noopener", () => {
    render(<CampusNav current="/" guideUrl={GUIDE} />);

    const guide = screen.getByRole("link", { name: /Guía del máster/ });

    expect(guide).toHaveAttribute("href", GUIDE);
    expect(guide).toHaveAttribute("target", "_blank");
    expect(guide.getAttribute("rel")).toContain("noopener");
  });

  it("no lleva más enlaces que las cuatro vistas y la guía", () => {
    render(<CampusNav current="/" guideUrl={GUIDE} />);

    expect(screen.getAllByRole("link")).toHaveLength(CAMPUS_VIEWS.length + 1);
  });
});
