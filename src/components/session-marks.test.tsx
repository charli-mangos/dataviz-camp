// Agente Testing · no modificar sin autorización del Orquestador.
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SessionMarks } from "@/components/session-marks";

describe("SessionMarks", () => {
  it("rotula una sesión de aprender", () => {
    render(<SessionMarks type="learn" flag={null} />);

    expect(screen.getByText("Aprender")).toBeInTheDocument();
  });

  it("rotula una sesión de practicar", () => {
    render(<SessionMarks type="do" flag={null} />);

    expect(screen.getByText("Practicar")).toBeInTheDocument();
  });

  it("no añade ninguna marca cuando la sesión no es entrega ni hito", () => {
    render(<SessionMarks type="learn" flag={null} />);

    expect(screen.queryByText("Entrega")).not.toBeInTheDocument();
    expect(screen.queryByText("Hito")).not.toBeInTheDocument();
  });

  it("marca las entregas además del tipo de sesión", () => {
    render(<SessionMarks type="do" flag="ent" />);

    expect(screen.getByText("Practicar")).toBeInTheDocument();
    expect(screen.getByText("Entrega")).toBeInTheDocument();
  });

  it("marca los hitos del TFM", () => {
    render(<SessionMarks type="do" flag="hito" />);

    expect(screen.getByText("Hito")).toBeInTheDocument();
  });
});
