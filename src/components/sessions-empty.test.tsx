import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionsEmpty } from "@/components/sessions-empty";

describe("SessionsEmpty", () => {
  it("dice que ninguna sesión coincide con los filtros", () => {
    render(<SessionsEmpty />);

    expect(
      screen.getByText("Ninguna sesión coincide con estos filtros."),
    ).toBeInTheDocument();
  });

  it("ofrece quitar los filtros volviendo al listado completo", () => {
    render(<SessionsEmpty />);

    expect(screen.getByRole("link", { name: "Quitar los filtros" })).toHaveAttribute(
      "href",
      "/sesiones",
    );
  });
});
