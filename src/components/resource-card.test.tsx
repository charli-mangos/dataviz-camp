import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResourceCard } from "@/components/resource-card";
import type { Resource } from "@/lib/campus";

function makeResource(overrides: Partial<Resource> = {}): Resource {
  return {
    id: "wilke",
    subjectId: "A1",
    name: "Fundamentals of Data Visualization, Claus Wilke",
    url: "https://clauswilke.com/dataviz/",
    cost: "gratis",
    kind: "lectura",
    ...overrides,
  };
}

function renderCard(usedBy: number, overrides: Partial<Resource> = {}): void {
  render(
    <ul>
      <ResourceCard
        resource={makeResource(overrides)}
        usedBy={usedBy}
        kindLabel="Lectura"
      />
    </ul>,
  );
}

describe("ResourceCard", () => {
  it("enlaza el nombre del recurso en otra pestaña, con rel noopener", () => {
    renderCard(3);

    const link = screen.getByRole("link", {
      name: /Fundamentals of Data Visualization/,
    });

    expect(link).toHaveAttribute("href", "https://clauswilke.com/dataviz/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("muestra el código de asignatura y el tipo arriba", () => {
    renderCard(3);

    expect(screen.getByText("A1 · Lectura")).toBeInTheDocument();
  });

  it("muestra la marca de coste", () => {
    renderCard(3, { cost: "pago" });

    expect(screen.getByText("de pago")).toBeInTheDocument();
  });

  it("dice cuántas sesiones lo usan y de dónde es el enlace", () => {
    renderCard(3);

    expect(screen.getByText("3 sesiones lo usan · clauswilke.com")).toBeInTheDocument();
  });

  it("lo dice en singular cuando sólo lo usa una sesión", () => {
    renderCard(1);

    expect(screen.getByText(/1 sesión lo usa/)).toBeInTheDocument();
  });

  it("lo dice también cuando no lo usa ninguna", () => {
    renderCard(0);

    expect(screen.getByText(/0 sesiones lo usan/)).toBeInTheDocument();
  });
});
