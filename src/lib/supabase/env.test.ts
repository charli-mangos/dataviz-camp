import { describe, expect, it } from "vitest";

import {
  MissingSupabaseEnvError,
  readSupabaseEnv,
  SUPABASE_KEY_VAR,
  SUPABASE_URL_VAR,
} from "@/lib/supabase/env";

/**
 * Si falta una variable, el error tiene que decir cuál y qué hacer: lo que no
 * vale es pasar `undefined` a la librería y que reviente por dentro.
 */
const COMPLETE = {
  [SUPABASE_URL_VAR]: "https://ejemplo.supabase.co",
  [SUPABASE_KEY_VAR]: "sb_publishable_de-ejemplo",
};

describe("readSupabaseEnv", () => {
  it("devuelve la URL y la clave cuando están las dos", () => {
    expect(readSupabaseEnv(COMPLETE)).toEqual({
      url: "https://ejemplo.supabase.co",
      publishableKey: "sb_publishable_de-ejemplo",
    });
  });

  it("recorta los espacios de los valores", () => {
    const env = readSupabaseEnv({
      [SUPABASE_URL_VAR]: "  https://ejemplo.supabase.co  ",
      [SUPABASE_KEY_VAR]: "sb_publishable_de-ejemplo\n",
    });

    expect(env.url).toBe("https://ejemplo.supabase.co");
    expect(env.publishableKey).toBe("sb_publishable_de-ejemplo");
  });

  it("dice qué variable falta cuando no está la URL", () => {
    expect(() => readSupabaseEnv({ [SUPABASE_KEY_VAR]: "sb_publishable_x" })).toThrow(
      MissingSupabaseEnvError,
    );

    expect(() => readSupabaseEnv({ [SUPABASE_KEY_VAR]: "sb_publishable_x" })).toThrow(
      SUPABASE_URL_VAR,
    );
  });

  it("dice qué variable falta cuando no está la clave", () => {
    expect(() =>
      readSupabaseEnv({ [SUPABASE_URL_VAR]: "https://ejemplo.supabase.co" }),
    ).toThrow(SUPABASE_KEY_VAR);
  });

  it("cuenta las dos cuando no hay ninguna, y manda copiar .env.example", () => {
    try {
      readSupabaseEnv({});
      expect.unreachable("tenía que lanzar");
    } catch (error) {
      expect(error).toBeInstanceOf(MissingSupabaseEnvError);
      expect((error as MissingSupabaseEnvError).missing).toEqual([
        SUPABASE_URL_VAR,
        SUPABASE_KEY_VAR,
      ]);
      expect((error as MissingSupabaseEnvError).message).toContain(".env.example");
    }
  });

  it("una variable en blanco cuenta como que falta", () => {
    expect(() =>
      readSupabaseEnv({ ...COMPLETE, [SUPABASE_KEY_VAR]: "   " }),
    ).toThrow(SUPABASE_KEY_VAR);
  });
});
