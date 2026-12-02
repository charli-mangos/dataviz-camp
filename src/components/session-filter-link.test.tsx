// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionFilterLink } from "@/components/session-filter-link";

/**
 * El control de la barra de filtros es un enlace, no un botón: el estado vive
 * en la URL y así funciona sin JavaScript (Diseño 3.3, directriz 3.3).
 */
describe("SessionFilterLink", () => {
  it("es un enlace a la URL con el filtro puesto", () => {
    render(
      <SessionFilterLink href="/sesiones?tipo=do" active={false}>
        Practicar
      </SessionFilterLink>,
    );

    expect(screen.getByRole("link", { name: "Practicar" })).toHaveAttribute(
      "href",
      "/sesiones?tipo=do",
    );
  });

  it("no se anuncia como actual cuando el filtro está quitado", () => {
    render(
      <SessionFilterLink href="/sesiones?tipo=do" active={false}>
        Practicar
      </SessionFilterLink>,
    );

    expect(screen.getByRole("link", { name: "Practicar" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("se anuncia como actual cuando el filtro está puesto", () => {
    render(
      <SessionFilterLink href="/sesiones?tipo=do" active>
        Practicar
      </SessionFilterLink>,
    );

    expect(screen.getByRole("link", { name: "Practicar" })).toHaveAttribute(
      "aria-current",
      "true",
    );
  });

  it("toma el nombre accesible del rótulo cuando el texto visible no basta", () => {
    render(
      <SessionFilterLink
        href="/sesiones"
        active={false}
        label="Todas las asignaturas"
      >
        Todas
      </SessionFilterLink>,
    );

    expect(
      screen.getByRole("link", { name: "Todas las asignaturas" }),
    ).toBeInTheDocument();
  });

  it("el rótulo accesible empieza por el texto que se ve, para poder dictarlo", () => {
    render(
      <SessionFilterLink
        href="/sesiones"
        active={false}
        label="Todas las asignaturas"
      >
        Todas
      </SessionFilterLink>,
    );

    const link = screen.getByRole("link", { name: "Todas las asignaturas" });

    expect(link.textContent).toBe("Todas");
    expect(link.getAttribute("aria-label")).toContain("Todas");
  });
});
