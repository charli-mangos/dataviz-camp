import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProgressNotice } from "@/components/progress-notice";

/**
 * El aviso que comparten el listado y la pantalla de una sesión. Los dos
 * fallos se cuentan distintos a propósito: no es lo mismo no poder leer el
 * progreso que no haber podido guardar un cambio.
 */
describe("ProgressNotice", () => {
  it("cuando todo va bien no pinta nada", () => {
    render(<ProgressNotice unavailable={false} saveFailed={false} />);

    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.queryByText("Aviso")).toBeNull();
  });

  it("avisa de que no se ha podido leer el progreso", () => {
    render(<ProgressNotice unavailable={true} saveFailed={false} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      /No se ha podido cargar tu progreso/,
    );
  });

  it("avisa de que el cambio no se ha guardado", () => {
    render(<ProgressNotice unavailable={false} saveFailed={true} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      /No se ha podido guardar ese cambio/,
    );
  });

  it("si tampoco se ha podido leer, manda ese aviso: es el que explica el resto", () => {
    render(<ProgressNotice unavailable={true} saveFailed={true} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      /No se ha podido cargar tu progreso/,
    );
  });
});
