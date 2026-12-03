// Agente Testing · no modificar sin autorización del Orquestador.
// Adaptado por Develop en el ciclo 6, con autorización del Orquestador: la URL
// de la guía deja de salir de una constante escrita a mano (`campus-links.ts`,
// ya borrado) y sale de la clave `guia` del contenido, como pide
// `campus-metadata.test.ts`. Cambian dos líneas, el import y su uso; la
// comprobación es la misma y el valor también.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionResources } from "@/components/session-resources";
import { getGuideUrl } from "@/lib/campus";

/**
 * Los recursos salen de `content/campus.json` (directriz 4.2), así que los ids
 * de prueba son reales: uno de cada coste, para ver las tres marcas.
 */
describe("SessionResources", () => {
  it("enlaza cada recurso con su nombre", () => {
    render(<SessionResources resourceIds={["wilke"]} />);

    expect(
      screen.getByRole("link", { name: /Fundamentals of Data Visualization/ }),
    ).toHaveAttribute("href", "https://clauswilke.com/dataviz/");
  });

  it("marca los recursos gratuitos", () => {
    render(<SessionResources resourceIds={["wilke"]} />);

    expect(screen.getByText("gratis")).toBeInTheDocument();
  });

  it("marca los recursos baratos", () => {
    render(<SessionResources resourceIds={["cairo"]} />);

    expect(screen.getByText("barato")).toBeInTheDocument();
  });

  it("marca los recursos de pago", () => {
    render(<SessionResources resourceIds={["newline"]} />);

    expect(screen.getByText("de pago")).toBeInTheDocument();
  });

  it("abre los recursos en otra pestaña sin exponer la ventana (rel noopener)", () => {
    render(<SessionResources resourceIds={["wilke", "cairo"]} />);

    const links = screen.getAllByRole("link");

    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
    }
  });

  it("respeta el orden en que la sesión pide sus recursos", () => {
    render(<SessionResources resourceIds={["cairo", "wilke"]} />);

    const names = screen.getAllByRole("link").map((link) => link.textContent ?? "");

    expect(names[0]).toContain("How Charts Lie");
    expect(names[1]).toContain("Fundamentals of Data Visualization");
  });

  it("ignora un id de recurso que no existe", () => {
    render(<SessionResources resourceIds={["wilke", "no-existe"]} />);

    expect(screen.getAllByRole("link")).toHaveLength(1);
  });

  it("cuando la sesión no trae recursos, remite a la guía del máster", () => {
    render(<SessionResources resourceIds={[]} />);

    expect(screen.getByText(/Trabajo propio con lo que ya tienes/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /guía/ })).toHaveAttribute(
      "href",
      getGuideUrl(),
    );
  });

  it("también abre la guía con rel noopener", () => {
    render(<SessionResources resourceIds={[]} />);

    const guide = screen.getByRole("link", { name: /guía/ });

    expect(guide).toHaveAttribute("target", "_blank");
    expect(guide.getAttribute("rel")).toContain("noopener");
  });
});
