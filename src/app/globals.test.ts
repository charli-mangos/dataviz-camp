// Agente Testing · no modificar sin autorización del Orquestador.
// Adaptado por Develop en el ciclo 5, con autorización del Orquestador: la v2
// de docs/DISENO.md cambia el contrato de tokens (acento #eb6834, lo hecho en
// azul --done, --link nuevo, la paleta de datos de la sección 5.1 y el modo
// oscuro), así que los valores de la v1 que fijaba este fichero quedaron
// obsoletos. No se ha quitado ninguna comprobación: sólo se actualizan los
// valores que cambian y se añaden los tokens y la familia serif nuevos.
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

// Diseño 2.1 (v2): la tabla de color del modo claro, que es el principal.
const LIGHT_TOKENS: Record<string, string> = {
  "--paper": "#f4f3f1",
  "--surface": "#ffffff",
  "--surface-sunk": "#eceae7",
  "--ink": "#14130f",
  "--ink-soft": "#6b6862",
  "--line": "#d6d3cd",
  "--line-strong": "#14130f",
  "--accent": "#eb6834",
  "--on-accent": "#14130f",
  "--link": "#184f95",
  "--done": "#2a78d6",
  // Paleta de datos (Diseño 5.1), en su orden, que no se rota (Diseño 5.1.1).
  "--data-1": "#2a78d6",
  "--data-2": "#eb6834",
  "--data-3": "#1baf7a",
  "--data-4": "#eda100",
  "--data-5": "#e87ba4",
};

// Diseño 2.5 (v2): el modo oscuro, con el acento igual.
const DARK_TOKENS: Record<string, string> = {
  "--paper": "#121210",
  "--surface": "#1a1a19",
  "--surface-sunk": "#222120",
  "--ink": "#f0eeea",
  "--ink-soft": "#9a968e",
  "--line": "#2e2c29",
  "--line-strong": "#f0eeea",
  "--accent": "#eb6834",
  "--link": "#86b6ef",
  "--done": "#3987e5",
  "--data-1": "#3987e5",
  "--data-2": "#d95926",
  "--data-3": "#199e70",
  "--data-4": "#c98500",
  "--data-5": "#d55181",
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

  it("expone las tres familias y ninguna más (Diseño 2.6)", () => {
    expect(css).toContain("--font-serif: var(--font-source-serif);");
    expect(css).toContain("--font-sans: var(--font-geist-sans);");
    expect(css).toContain("--font-mono: var(--font-geist-mono);");

    // Tres familias, cada una con su trabajo: ninguna cuarta.
    expect(css.match(/--font-[\w-]+:/g)).toHaveLength(3);
  });

  it("no usa sombras ni degradados (Diseño 1.2)", () => {
    expect(css).not.toMatch(/box-shadow|text-shadow|linear-gradient|radial-gradient/);
  });
});
