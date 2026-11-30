import { describe, expect, it } from "vitest";

import { signInErrorMessage, signUpErrorMessage } from "@/lib/auth-form";

/**
 * Lo que se enseña en pantalla es español y en cristiano: nunca el mensaje
 * crudo de Supabase, que llega en inglés.
 */
describe("signInErrorMessage", () => {
  it("explica que el correo o la contraseña no son correctos", () => {
    expect(signInErrorMessage("invalid_credentials")).toBe(
      "Ese correo o esa contraseña no son correctos.",
    );
  });

  it("pide esperar cuando hay demasiados intentos", () => {
    expect(signInErrorMessage("over_request_rate_limit")).toMatch(/Espera un momento/);
  });

  it("tiene un mensaje para un código que no conoce", () => {
    expect(signInErrorMessage("codigo_que_no_existe")).toBe(
      "No se ha podido entrar. Vuelve a probar en un momento.",
    );
  });

  it("tiene un mensaje cuando el error llega sin código", () => {
    expect(signInErrorMessage(undefined)).toMatch(/No se ha podido entrar/);
  });
});

describe("signUpErrorMessage", () => {
  it("manda entrar cuando ya hay cuenta con ese correo", () => {
    expect(signUpErrorMessage("user_already_exists")).toMatch(/Ya hay una cuenta/);
  });

  it("dice el mínimo cuando la contraseña es corta", () => {
    expect(signUpErrorMessage("weak_password")).toMatch(/6 caracteres/);
  });

  it("avisa de que el correo no vale", () => {
    expect(signUpErrorMessage("email_address_invalid")).toBe(
      "Ese correo no tiene una forma válida.",
    );
  });

  it("tiene un mensaje para un código que no conoce", () => {
    expect(signUpErrorMessage("codigo_que_no_existe")).toBe(
      "No se ha podido crear la cuenta. Vuelve a probar en un momento.",
    );
  });
});
