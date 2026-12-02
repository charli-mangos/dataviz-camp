// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionSearchForm } from "@/components/session-search-form";
import { NO_FILTERS, type SessionFilters } from "@/lib/session-filters";

/**
 * La búsqueda tiene que funcionar sin JavaScript: un `<form method="get">` que
 * lleva los demás filtros en campos ocultos para no perderlos al buscar.
 */
function filters(overrides: Partial<SessionFilters> = {}): SessionFilters {
  return { ...NO_FILTERS, ...overrides };
}

function hiddenFields(container: HTMLElement): Record<string, string> {
  const found: Record<string, string> = {};

  for (const input of container.querySelectorAll('input[type="hidden"]')) {
    found[input.getAttribute("name") ?? ""] = input.getAttribute("value") ?? "";
  }

  return found;
}

describe("SessionSearchForm", () => {
  it("busca con GET contra el listado, para funcionar sin JavaScript", () => {
    const { container } = render(<SessionSearchForm filters={filters()} />);
    const form = container.querySelector("form");

    expect(form).toHaveAttribute("method", "get");
    expect(form).toHaveAttribute("action", "/sesiones");
  });

  it("da al campo un rótulo asociado", () => {
    render(<SessionSearchForm filters={filters()} />);

    expect(screen.getByRole("searchbox", { name: /buscar/i })).toBeInTheDocument();
  });

  it("deja el campo vacío cuando no se ha buscado nada", () => {
    render(<SessionSearchForm filters={filters()} />);

    expect(screen.getByRole("searchbox", { name: /buscar/i })).toHaveValue("");
  });

  it("conserva lo buscado en el campo", () => {
    render(<SessionSearchForm filters={filters({ query: "mapa editorial" })} />);

    expect(screen.getByRole("searchbox", { name: /buscar/i })).toHaveValue(
      "mapa editorial",
    );
  });

  it("no manda ningún campo oculto cuando no hay más filtros puestos", () => {
    const { container } = render(<SessionSearchForm filters={filters()} />);

    expect(hiddenFields(container)).toEqual({});
  });

  it("lleva los demás filtros ocultos para no perderlos al buscar", () => {
    const { container } = render(
      <SessionSearchForm
        filters={filters({
          subjectId: "A4",
          type: "do",
          status: "pendientes",
          deliverablesOnly: true,
        })}
      />,
    );

    expect(hiddenFields(container)).toEqual({
      asignatura: "A4",
      tipo: "do",
      estado: "pendientes",
      entregas: "1",
    });
  });

  it("no manda el conmutador de entregas cuando está quitado", () => {
    const { container } = render(
      <SessionSearchForm filters={filters({ deliverablesOnly: false, subjectId: "A1" })} />,
    );

    expect(hiddenFields(container)).toEqual({ asignatura: "A1" });
  });

  it("ofrece un botón de enviar de verdad, no un enlace", () => {
    render(<SessionSearchForm filters={filters()} />);

    expect(screen.getByRole("button", { name: "Buscar" })).toHaveAttribute(
      "type",
      "submit",
    );
  });
});
