# Entrega — Prueba técnica Speed Paradigm

Checklist viva del entregable. Se actualiza a medida que avanza el proyecto.
`[ ]` pendiente · `[x]` hecho y comprobado.

## 1. Requisitos de la prueba

- [x] Proyecto en **Next.js** (App Router, TypeScript, Tailwind).
- [x] **Tres agentes** montados de verdad:
  - [x] Orquestador con su `CLAUDE.md` en la raíz.
  - [x] Subagente **Develop** en `.claude/agents/develop.md`.
  - [x] Subagente **Testing** en `.claude/agents/testing.md`.
  - [x] Directrices que Develop cumple y Testing verifica: `docs/DIRECTRICES.md`.
  - [x] Ciclo Orquestador → Develop → Testing → Develop explicado en `CLAUDE.md`.
- [x] **Base de datos gratuita**: Supabase (plan Free), proyecto `dataviz-camp`
      (`gpakpkfrlthgsafeyvhe`, eu-north-1). Tabla `session_progress` creada con
      RLS activado y tres políticas; confirmación de email desactivada.
- [ ] **Deploy gratuito en Vercel** (plan Hobby).
- [ ] **URL de producción pública**: Vercel Authentication desactivado en
      *Settings → Deployment Protection*.
- [ ] **Comprobado en ventana de incógnito** (sin sesión de Vercel).
- [ ] **Repo de GitHub público** con los `.md` de los agentes visibles.
- [x] **Sin claves de API en el repositorio**: `.env.local` ignorado,
      `.env.example` versionado.
- [x] La app tiene **login propio** (email y contraseña, Supabase Auth). El
      campus se puede mirar sin cuenta; la cuenta sólo guarda el progreso.
- [ ] Usuario y contraseña de prueba: creado en el panel. Falta anotar aquí el
      correo; la contraseña va en el mensaje de entrega, no en el repo.

## 2. Enlaces del entregable

| Qué | Dónde |
| --- | --- |
| App en producción | _pendiente_ |
| Repositorio público | _pendiente_ |
| Proyecto de Supabase | https://supabase.com/dashboard/project/gpakpkfrlthgsafeyvhe |

## 3. Usuario de prueba

| Campo | Valor |
| --- | --- |
| Email | `demo@dataviz-camp.dev` (pendiente de crear en el panel) |
| Contraseña | _pendiente (se entrega fuera del repo)_ |

> La contraseña de prueba **no se escribe en este fichero** si el repo es
> público: se entrega en el mensaje de la entrega.

## 4. Las cuatro preguntas

> Falta confirmar el enunciado literal de las cuatro preguntas de la prueba.
> Mientras tanto, estos son los huecos previstos.

**1. ¿Cómo has organizado los agentes y por qué?**

_pendiente_

**2. ¿Cómo se comunican entre ellos y cómo se resuelven los fallos?**

_pendiente_

**3. ¿Qué decisiones técnicas has tomado (base de datos, deploy) y por qué?**

_pendiente_

**4. ¿Qué harías distinto o qué mejorarías con más tiempo?**

_pendiente_

## 5. Pasos que tiene que hacer Carlos (cuentas propias)

Ninguno de estos los hace un agente: las cuentas son de Carlos.

1. ~~**Supabase**: crear el proyecto en plan Free.~~ Hecho.
2. ~~Copiar URL y clave publicable a `.env.local`, ejecutar la migración y
   desactivar la confirmación de email.~~ Hecho.
3. ~~**Supabase → Authentication → Users → Add user**: crear el usuario de
   prueba con *Auto Confirm User* marcado.~~ Hecho.
4. **GitHub**: crear el repo **público** `dataviz-camp` y conectar el remoto.
   ← **siguiente paso pendiente**
5. **Vercel**: importar el repo y añadir las variables de entorno **antes de
   la primera build** (las `NEXT_PUBLIC_*` las sustituye Next al construir, no
   se leen en caliente). Desplegar.
6. **Vercel → Settings → Deployment Protection**: desactivar *Vercel
   Authentication* y guardar.
7. Abrir la URL de producción en **incógnito** y confirmar que carga sin login.
