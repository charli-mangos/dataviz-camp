// Agente Testing · no modificar sin autorización del Orquestador.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

/**
 * Contrato de tokens: `src/app/globals.css` tiene que declarar exactamente los
 * valores de la tabla de `docs/DISENO.md` (Diseño 2.1) y del modo oscuro
 * (Diseño 2.5). El aspecto lo manda ese fichero y es vinculante (directriz 3.9),
 * así que un token que se desvía es un fallo, no una preferencia.
 */

const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

function declarations(block: string): Map<string, string> {
  const found = new Map<string, string>();

  for (const [, name, value] of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    if (name !== undefined && value !== undefined) {
      found.set(name, value.trim());
    }
  }

  return found;
}

function lightBlock(): Map<string, string> {
  const match = /:root\s*\{([\s\S]*?)\}/.exec(css);
  if (match?.[1] === undefined) throw new Error("globals.css no declara :root");

  return declarations(match[1]);
}

function darkBlock(): Map<string, string> {
  const match =
    /@media\s*\(prefers-color-scheme:\s*dark\)\s*\{\s*:root\s*\{([\s\S]*?)\}/.exec(css);
  if (match?.[1] === undefined) {
    throw new Error("globals.css no declara el modo oscuro (Diseño 2.5)");
  }

  return declarations(match[1]);
}

/** Resuelve un `var(--otro)` dentro del mismo juego de tokens. */
function resolve(
  tokens: Map<string, string>,
  name: string,
  fallback?: Map<string, string>,
): string | undefined {
  const value = tokens.get(name) ?? fallback?.get(name);
  const reference = value === undefined ? null : /^var\(\s*(--[\w-]+)\s*\)$/.exec(value);

  if (reference?.[1] === undefined) return value;

  return resolve(tokens, reference[1], fallback);
}

// Diseño 2.1: la tabla de color del modo claro, que es el principal.
const LIGHT_TOKENS: Record<string, string> = {
  "--paper": "#f4f3f1",
  "--surface": "#ffffff",
  "--surface-sunk": "#eceae7",
  "--ink": "#14130f",
  "--ink-soft": "#6b6862",
  "--line": "#d6d3cd",
  "--line-strong": "#14130f",
  "--accent": "#ff4f00",
  "--on-accent": "#14130f",
  "--done": "#14130f",
};

// Diseño 2.5: el modo oscuro, con el acento igual.
const DARK_TOKENS: Record<string, string> = {
  "--paper": "#121210",
  "--surface": "#1a1917",
  "--surface-sunk": "#222120",
  "--ink": "#f0eeea",
  "--ink-soft": "#9a968e",
  "--line": "#2e2c29",
  "--line-strong": "#f0eeea",
  "--accent": "#ff4f00",
};

describe("tokens de color en modo claro (Diseño 2.1)", () => {
  const light = lightBlock();

  for (const [name, expected] of Object.entries(LIGHT_TOKENS)) {
    it(`declara ${name} como ${expected}`, () => {
      expect(resolve(light, name)?.toLowerCase()).toBe(expected);
    });
  }
});

describe("tokens de color en modo oscuro (Diseño 2.5)", () => {
  const light = lightBlock();
  const dark = darkBlock();

  for (const [name, expected] of Object.entries(DARK_TOKENS)) {
    it(`declara ${name} como ${expected}`, () => {
      expect(resolve(dark, name, light)?.toLowerCase()).toBe(expected);
    });
  }

  it("mantiene la tinta sobre el acento, que no cambia con el modo (Diseño 2.2)", () => {
    expect(resolve(dark, "--on-accent", light)?.toLowerCase()).toBe("#14130f");
  });
});

describe("tokens expuestos a Tailwind (Diseño 2 y directriz 3.9)", () => {
  it("expone los colores con @theme inline", () => {
    expect(css).toMatch(/@theme inline\s*\{/);

    for (const name of Object.keys(LIGHT_TOKENS)) {
      expect(css).toContain(`--color-${name.slice(2)}: var(${name});`);
    }
  });

  it("no añade ninguna tipografía fuera de Geist (Diseño 2.6)", () => {
    expect(css).toContain("--font-sans: var(--font-geist-sans);");
    expect(css).toContain("--font-mono: var(--font-geist-mono);");
  });

  it("no usa sombras ni degradados (Diseño 1.2)", () => {
    expect(css).not.toMatch(/box-shadow|text-shadow|linear-gradient|radial-gradient/);
  });
});
