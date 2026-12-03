import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CampusMain } from "@/components/campus-main";

/**
 * El contenedor de las pantallas.
 *
 * Se busca por rol, como manda la directriz 6.3, pero lo que se comprueba son
 * las clases: esta pieza **es** el contrato de márgenes y ritmo de Diseño 1.6,
 * 1.6.1 y 1.6.2 y no hace nada más. Mirar otra cosa sería no comprobar nada, y
 * es el mismo criterio con el que `globals.test.ts` fija los tokens.
 */
describe("CampusMain", () => {
  it("es el `main` de la pantalla y enseña lo que lleva dentro", () => {
    render(
      <CampusMain>
        <h1>Sesiones</h1>
      </CampusMain>,
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "Sesiones" }),
    ).toBeInTheDocument();
  });

  it("deja 24 px de margen lateral y crece hasta 1280 px (Diseño 1.6 y 1.6.1)", () => {
    render(<CampusMain>contenido</CampusMain>);

    expect(screen.getByRole("main")).toHaveClass(
      "px-6",
      "max-w-campus",
      "w-full",
      "mx-auto",
    );
  });

  it("separa las secciones 48 px (Diseño 1.6.2)", () => {
    render(<CampusMain>contenido</CampusMain>);

    expect(screen.getByRole("main")).toHaveClass("flex", "flex-col", "gap-12");
  });
});
