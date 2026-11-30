"use client";

import { useActionState } from "react";

import { InstrumentLabel } from "@/components/instrument-label";
import { Notice } from "@/components/notice";
import { Panel } from "@/components/panel";
import { AUTH_FIELD, NO_AUTH_ERROR, type AuthFormState } from "@/lib/auth-form";

/**
 * Formulario de cuenta: el de entrar y el de registrarse son el mismo con otra
 * acción y otros rótulos.
 *
 * Es el único componente de cliente del campus, y lo es por una sola razón:
 * pintar el error que **devuelve** la Server Action. El envío sigue siendo el
 * `<form action={...}>` nativo —sin `onSubmit` y sin estado de cliente que
 * envíe nada—, así que entrar y registrarse funcionan con JavaScript
 * desactivado: el navegador hace su `POST`, la acción responde y la pantalla
 * vuelve con el aviso puesto.
 */
export type AuthFormProps = {
  /** La Server Action que atiende el formulario. */
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  /** Rótulo del bloque: «Entrar», «Crear cuenta». */
  title: string;
  /** Texto del botón de enviar. */
  submitLabel: string;
  /** `current-password` al entrar, `new-password` al registrarse (directriz 3.6). */
  passwordAutoComplete: "current-password" | "new-password";
  /** Prefijo de los `id`: en la pantalla hay dos formularios con los mismos campos. */
  idPrefix: string;
  /** Lo que conviene saber antes de rellenarlo. */
  hint?: string;
  /** El bloque principal de la pantalla: borde de tinta y botón de acento. */
  primary?: boolean;
};

const FIELD =
  "min-h-11 w-full rounded-block border border-line bg-surface px-3 text-base text-ink";

const PRIMARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-block bg-accent px-4 text-sm font-medium text-on-accent active:bg-ink active:text-paper";

const SECONDARY_BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-block border border-line bg-surface px-4 text-sm font-medium text-ink active:bg-ink active:text-paper";

export function AuthForm({
  action,
  title,
  submitLabel,
  passwordAutoComplete,
  idPrefix,
  hint,
  primary = false,
}: AuthFormProps) {
  const [state, formAction] = useActionState(action, NO_AUTH_ERROR);

  const headingId = `${idPrefix}-titulo`;
  const emailId = `${idPrefix}-correo`;
  const passwordId = `${idPrefix}-contrasena`;

  return (
    <Panel labelledBy={headingId} emphasis={primary}>
      <InstrumentLabel as="h2" id={headingId}>
        {title}
      </InstrumentLabel>

      {state.error !== null ? (
        <Notice label="Aviso" role="alert">
          <p>{state.error}</p>
        </Notice>
      ) : null}

      <form action={formAction} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor={emailId}>
            <InstrumentLabel>Correo</InstrumentLabel>
          </label>

          <input
            id={emailId}
            name={AUTH_FIELD.email}
            type="email"
            autoComplete="email"
            required
            className={FIELD}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor={passwordId}>
            <InstrumentLabel>Contraseña</InstrumentLabel>
          </label>

          <input
            id={passwordId}
            name={AUTH_FIELD.password}
            type="password"
            autoComplete={passwordAutoComplete}
            required
            minLength={passwordAutoComplete === "new-password" ? 6 : undefined}
            className={FIELD}
          />
        </div>

        <button
          type="submit"
          className={primary ? PRIMARY_BUTTON : SECONDARY_BUTTON}
        >
          {submitLabel}
        </button>
      </form>

      {hint === undefined ? null : <p className="text-ink-soft">{hint}</p>}
    </Panel>
  );
}
