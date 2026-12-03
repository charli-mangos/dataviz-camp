import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionNeighbourNav } from "@/components/session-neighbour-nav";
import type { Session } from "@/lib/campus";

function session(overrides: Partial<Session> & Pick<Session, "id">): Session {
  return {
    subjectId: "A4",
    number: 7,
    type: "do",
    title: "Escalas y ejes a mano",
    steps: [],
    resourceIds: [],
    activityCode: null,
    flag: null,
    outcome: null,
    ...overrides,
  };
}

const previous = session({ id: "A4-06", number: 6, title: "Ejes a mano" });
const next = session({ id: "A4-08", number: 8, title: "Mapas con d3-geo" });

describe("SessionNeighbourNav", () => {
  it("se presenta como la navegación entre sesiones contiguas", () => {
    render(<SessionNeighbourNav neighbours={{ previous, next }} />);

    expect(
      screen.getByRole("navigation", { name: "Sesiones contiguas" }),
    ).toBeInTheDocument();
  });

  it("enlaza la anterior con su código y su título", () => {
    render(<SessionNeighbourNav neighbours={{ previous, next }} />);

    const link = screen.getByRole("link", { name: /Sesión anterior/ });

    expect(link).toHaveAttribute("href", "/sesiones/A4-06");
    expect(link).toHaveTextContent("A4 · 06");
    expect(link).toHaveTextContent("Ejes a mano");
  });

  it("enlaza la siguiente con su código y su título", () => {
    render(<SessionNeighbourNav neighbours={{ previous, next }} />);

    const link = screen.getByRole("link", { name: /Sesión siguiente/ });

    expect(link).toHaveAttribute("href", "/sesiones/A4-08");
    expect(link).toHaveTextContent("A4 · 08");
    expect(link).toHaveTextContent("Mapas con d3-geo");
  });

  it("en la primera sesión del campus sólo ofrece la siguiente", () => {
    render(<SessionNeighbourNav neighbours={{ previous: null, next }} />);

    expect(screen.queryByRole("link", { name: /Sesión anterior/ })).toBeNull();
    expect(screen.getByRole("link", { name: /Sesión siguiente/ })).toBeInTheDocument();
  });

  it("en la última sólo ofrece la anterior", () => {
    render(<SessionNeighbourNav neighbours={{ previous, next: null }} />);

    expect(screen.getByRole("link", { name: /Sesión anterior/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Sesión siguiente/ })).toBeNull();
  });

  it("sin vecinas no pinta nada, ni una barra vacía", () => {
    render(<SessionNeighbourNav neighbours={{ previous: null, next: null }} />);

    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
