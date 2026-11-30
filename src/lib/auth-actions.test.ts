import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { signIn, signOut, signUp } from "@/lib/auth-actions";
import { AUTH_FIELD, EMPTY_CREDENTIALS, NO_AUTH_ERROR } from "@/lib/auth-form";

/**
 * Las Server Actions con el cliente simulado (directriz 6.4): aquí no se habla
 * con Supabase ni se crean cuentas.
 *
 * `redirect()` corta la ejecución lanzando, igual que en producción, así que
 * los casos que acaban en redirección se comprueban con `rejects`.
 */
const mocks = vi.hoisted(() => ({
  auth: {
    signInWithPassword: vi.fn(),
    signUp: vi.fn(),
    signOut: vi.fn(),
  },
  redirect: vi.fn((path: string) => {
    throw new Error(`redirect:${path}`);
  }),
  revalidatePath: vi.fn(),
}));

vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: () => Promise.resolve({ auth: mocks.auth }),
}));

const PASSWORD = "contrasena-de-prueba";

function credentials(email = "alumna@ejemplo.es", password = PASSWORD): FormData {
  const formData = new FormData();
  formData.append(AUTH_FIELD.email, email);
  formData.append(AUTH_FIELD.password, password);
  return formData;
}

beforeEach(() => {
  mocks.auth.signInWithPassword.mockResolvedValue({ data: {}, error: null });
  mocks.auth.signUp.mockResolvedValue({ data: { session: {} }, error: null });
  mocks.auth.signOut.mockResolvedValue({ error: null });
});

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe("signIn", () => {
  it("pide el correo y la contraseña antes de molestar a Supabase", async () => {
    const state = await signIn(NO_AUTH_ERROR, new FormData());

    expect(state).toEqual({ error: EMPTY_CREDENTIALS });
    expect(mocks.auth.signInWithPassword).not.toHaveBeenCalled();
  });

  it("no acepta un correo en blanco", async () => {
    const state = await signIn(NO_AUTH_ERROR, credentials("   "));

    expect(state).toEqual({ error: EMPTY_CREDENTIALS });
  });

  it("devuelve el error en español cuando las credenciales no son correctas", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.auth.signInWithPassword.mockResolvedValue({
      data: {},
      error: { code: "invalid_credentials", message: "Invalid login credentials" },
    });

    const state = await signIn(NO_AUTH_ERROR, credentials());

    expect(state).toEqual({ error: "Ese correo o esa contraseña no son correctos." });
  });

  it("no enseña el mensaje crudo de Supabase", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.auth.signInWithPassword.mockResolvedValue({
      data: {},
      error: { code: "invalid_credentials", message: "Invalid login credentials" },
    });

    const state = await signIn(NO_AUTH_ERROR, credentials());

    expect(state.error).not.toContain("Invalid login credentials");
  });

  it("nunca registra la contraseña", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.auth.signInWithPassword.mockResolvedValue({
      data: {},
      error: { code: "invalid_credentials", message: "Invalid login credentials" },
    });

    await signIn(NO_AUTH_ERROR, credentials("alumna@ejemplo.es", PASSWORD));

    const written = logged.mock.calls.flat().map(String).join(" ");

    expect(logged).toHaveBeenCalled();
    expect(written).not.toContain(PASSWORD);
  });

  it("al entrar lleva a Inicio y manda repintar el campus", async () => {
    await expect(signIn(NO_AUTH_ERROR, credentials())).rejects.toThrow("redirect:/");

    expect(mocks.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "alumna@ejemplo.es",
      password: PASSWORD,
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/", "layout");
  });
});

describe("signUp", () => {
  it("al registrarse se entra directamente y se va a Inicio", async () => {
    await expect(signUp(NO_AUTH_ERROR, credentials())).rejects.toThrow("redirect:/");

    expect(mocks.auth.signUp).toHaveBeenCalledWith({
      email: "alumna@ejemplo.es",
      password: PASSWORD,
    });
  });

  it("devuelve el error en español cuando ya hay cuenta con ese correo", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.auth.signUp.mockResolvedValue({
      data: { session: null },
      error: { code: "user_already_exists", message: "User already registered" },
    });

    const state = await signUp(NO_AUTH_ERROR, credentials());

    expect(state.error).toMatch(/Ya hay una cuenta/);
  });

  it("si el registro no deja sesión abierta, lo dice en vez de fingir que se ha entrado", async () => {
    mocks.auth.signUp.mockResolvedValue({ data: { session: null }, error: null });

    const state = await signUp(NO_AUTH_ERROR, credentials());

    expect(state.error).toMatch(/Confirma el correo/);
    expect(mocks.redirect).not.toHaveBeenCalled();
  });

  it("pide el correo y la contraseña antes de molestar a Supabase", async () => {
    const state = await signUp(NO_AUTH_ERROR, new FormData());

    expect(state).toEqual({ error: EMPTY_CREDENTIALS });
    expect(mocks.auth.signUp).not.toHaveBeenCalled();
  });
});

describe("signOut", () => {
  it("cierra la sesión y vuelve a Inicio", async () => {
    await expect(signOut()).rejects.toThrow("redirect:/");

    expect(mocks.auth.signOut).toHaveBeenCalled();
    expect(mocks.revalidatePath).toHaveBeenCalledWith("/", "layout");
  });

  it("vuelve a Inicio aunque Supabase devuelva error al cerrar", async () => {
    const logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
    mocks.auth.signOut.mockResolvedValue({ error: { code: "unexpected_failure" } });

    await expect(signOut()).rejects.toThrow("redirect:/");

    expect(logged).toHaveBeenCalled();
  });
});
