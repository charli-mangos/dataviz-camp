import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("HomePage", () => {
  it("muestra el nombre del campus como encabezado principal", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /data viz camp/i }),
    ).toBeInTheDocument();
  });
});
