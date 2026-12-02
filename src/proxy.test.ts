// Agente Testing · no modificar sin autorización del Orquestador.
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { config, proxy } from "@/proxy";

/**
 * El refresco de la sesión corre en cada petición, así que lo que importa es
 * que no tumbe la navegación: si Supabase no responde, la petición sigue y el
 * campus se ve sin progreso (`docs/DATOS.md` 4.1).
 *
 * Supabase se simula (directriz 6.4): lo que se comprueba es qué hace el proxy
 * con lo que la librería le devuelve, no la librería.
 */
const mocks = vi.hoisted(() => ({
  getUser: vi.fn(() => Promise.resolve({ data: { user: null }, error: null })),
  /** Las funciones de cookie que el proxy le pasa a `createServerClient`. */
  cookieMethods: null as {
    getAll: () => { name: string; value: string }[];
    setAll: (
      cookies: { name: string; value: string; options: object }[],
      headers: Record<string, string>,
    ) => void;
  } | null,
  createServerClient: vi.fn(),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: (url: string, key: string, options: { cookies: never }) => {
    mocks.createServerClient(url, key);
    mocks.cookieMethods = options.cookies;
    return { auth: { getUser: mocks.getUser } };
  },
}));

const ENV = {
  NEXT_PUBLIC_SUPABASE_URL: "https://proyecto-de-prueba.supabase.co",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_valor-de-prueba",
};

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", ENV.NEXT_PUBLIC_SUPABASE_URL);
  vi.stubEnv(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    ENV.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );

  mocks.cookieMethods = null;
  mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  mocks.createServerClient.mockClear();
  mocks.getUser.mockClear();
});

function request(url = "https://campus.ejemplo/sesiones"): NextRequest {
  return new NextRequest(new Request(url));
}

describe("proxy", () => {
  it("deja seguir la petición cuando hay sesión que refrescar", async () => {
    const response = await proxy(request());

    expect(response.status).toBe(200);
    expect(mocks.getUser).toHaveBeenCalled();
  });

  it("pide el usuario, que es lo que renueva el token", async () => {
    await proxy(request());

    expect(mocks.getUser).toHaveBeenCalledTimes(1);
  });

  it("no tumba la navegación si Supabase no responde", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.getUser.mockRejectedValue(new Error("fallo de red"));

    const response = await proxy(request());

    expect(response.status).toBe(200);
    expect(logged).toHaveBeenCalled();
  });

  it("devuelve en la respuesta las cookies que renueva Supabase", async () => {
    const response = await proxy(request());

    mocks.cookieMethods?.setAll(
      [{ name: "sb-token-de-prueba", value: "valor-renovado", options: {} }],
      {},
    );

    expect(response.cookies.get("sb-token-de-prueba")?.value).toBe("valor-renovado");
  });

  it("pone las cabeceras que impiden cachear una respuesta con sesión", async () => {
    const response = await proxy(request());

    mocks.cookieMethods?.setAll([], {
      "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
    });

    expect(response.headers.get("Cache-Control")).toBe(
      "private, no-cache, no-store, must-revalidate, max-age=0",
    );
  });

  it("le pasa a Supabase las cookies que trae la petición", async () => {
    const incoming = new NextRequest(new Request("https://campus.ejemplo/"), {});
    incoming.cookies.set("sb-token-de-prueba", "valor-que-llega");

    await proxy(incoming);

    expect(mocks.cookieMethods?.getAll()).toContainEqual(
      expect.objectContaining({ name: "sb-token-de-prueba", value: "valor-que-llega" }),
    );
  });

  it("si falta configuración lanza diciendo cuál, en vez de llamar a Supabase", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");

    await expect(proxy(request())).rejects.toThrow(/NEXT_PUBLIC_SUPABASE_URL/);
    expect(mocks.getUser).not.toHaveBeenCalled();
  });
});

describe("config.matcher", () => {
  const matches = (path: string): boolean =>
    config.matcher.some((pattern) => new RegExp(`^${pattern}$`).test(path));

  it("se ejecuta en las pantallas del campus", () => {
    for (const path of ["/", "/sesiones", "/entrar", "/sesiones?tipo=do"]) {
      expect(matches(path), path).toBe(true);
    }
  });

  it("no se ejecuta para los estáticos ni las imágenes", () => {
    for (const path of [
      "/_next/static/chunks/main.js",
      "/_next/image",
      "/favicon.ico",
      "/logo.svg",
      "/foto.png",
      "/robots.txt",
    ]) {
      expect(matches(path), path).toBe(false);
    }
  });
});
