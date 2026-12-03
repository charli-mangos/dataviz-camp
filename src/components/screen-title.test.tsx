import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ScreenTitle } from "@/components/screen-title";

/**
 * El titular de la pantalla: un solo `h1` (directriz 3.6), su entradilla
 * pegada y, sólo cuando aporta algo, un antetítulo (Diseño 1.5 y 2.5.1).
 */
describe("ScreenTitle", () => {
  it("pinta el título como único encabezado de nivel 1", () => {
    render(<ScreenTitle title="Sesiones" intro="Las sesiones del campus." />);

    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Sesiones");
  });

  it("pinta la entradilla debajo", () => {
    render(<ScreenTitle title="Sesiones" intro="Las sesiones del campus." />);

    expect(screen.getByText("Las sesiones del campus.")).toBeInTheDocument();
  });

  it("no pone antetítulo si no se lo dan (Diseño 2.5.1)", () => {
    render(<ScreenTitle title="dataViz" intro="Campus de visualización." />);

    expect(screen.queryByText(/Campus virtual/i)).not.toBeInTheDocument();
  });

  it("pinta el antetítulo cuando lo hay", () => {
    render(
      <ScreenTitle
        eyebrow="Antes de empezar"
        title="Cómo trabajar en el campus"
        intro="Cuatro herramientas."
      />,
    );

    expect(screen.getByText("Antes de empezar")).toBeInTheDocument();
  });

  it("admite un segundo párrafo de entradilla", () => {
    render(
      <ScreenTitle
        title="dataViz"
        intro="Campus de visualización y análisis de datos"
        note="Cada sesión dura unas 2,5 h."
      />,
    );

    expect(screen.getByText("Cada sesión dura unas 2,5 h.")).toBeInTheDocument();
  });

  it("sin ese segundo párrafo no deja un hueco", () => {
    render(<ScreenTitle title="dataViz" intro="Campus de visualización." />);

    expect(screen.getAllByRole("paragraph")).toHaveLength(1);
  });
});
