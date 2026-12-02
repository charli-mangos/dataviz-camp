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
- [x] **Deploy gratuito en Vercel** (plan Hobby), proyecto `dataviz-camp`.
- [x] **URL de producción pública**: responde 200 sin ninguna sesión de
      Vercel. La protección no estaba activada en esta cuenta; comprobado, no
      sólo supuesto.
- [x] **Comprobado sin sesión**: peticiones limpias, sin cookies, desde
      fuera del navegador. `/`, `/sesiones`, `/entrar` y `/sesiones?asignatura=A3`
      devuelven 200, con las 88 sesiones en el HTML y el filtro aplicado en
      servidor.
- [x] **Repo de GitHub público** con los `.md` de los agentes visibles:
      comprobado sin login que `CLAUDE.md`, `.claude/agents/develop.md`,
      `.claude/agents/testing.md` y `docs/DIRECTRICES.md` devuelven 200, y que
      `.env.local` devuelve 404.
- [x] **Sin claves de API en el repositorio**: `.env.local` ignorado,
      `.env.example` versionado.
- [x] La app tiene **login propio** (email y contraseña, Supabase Auth). El
      campus se puede mirar sin cuenta; la cuenta sólo guarda el progreso.
- [x] Usuario y contraseña de prueba: `demo@dataviz-camp.dev`. La contraseña
      va en el mensaje de entrega, **nunca en este repositorio**.

## 2. Enlaces del entregable

| Qué | Dónde |
| --- | --- |
| App en producción | https://dataviz-camp.vercel.app |
| Repositorio público | https://github.com/charli-mangos/dataviz-camp |
| Proyecto de Supabase | https://supabase.com/dashboard/project/gpakpkfrlthgsafeyvhe |

## 3. Usuario de prueba

| Campo | Valor |
| --- | --- |
| Email | `demo@dataviz-camp.dev` |
| Contraseña | _pendiente (se entrega fuera del repo)_ |

> La contraseña de prueba **no se escribe en este fichero** si el repo es
> público: se entrega en el mensaje de la entrega.

## 3.1 Comprobado en producción, a mano

Lo que ningún agente podía verificar, porque a Develop y a Testing se les
prohibió crear cuentas y entrar con ellas:

- **Registro de punta a punta** desde `/entrar` en la URL de producción: la
  cuenta se crea y se entra en el momento, sin confirmación por email.
- **Entrar, marcar una sesión y desmarcarla**, con el progreso sobreviviendo
  a una recarga: la escritura llega de verdad a `session_progress`.
- **El campus sin cuenta**, con el temario entero y sin casillas.

## 4. Las cuatro preguntas

**No se responden en este repositorio**: van en el formulario web de Speed
Paradigm. Se anotan aquí sólo para no perderlas y para dejar preparado el
borrador de la tercera, que es la única que sale del trabajo hecho aquí.

**1. ¿Qué integraciones con otros programas has hecho (Holded, WhatsApp
Business API, A3…)?** — La contesta Carlos: es su experiencia profesional.

**2. ¿Has publicado apps en las tiendas (App Store / Google Play)? ¿Cuáles?**
— La contesta Carlos.

**3. ¿Qué sistemas de agentes has montado?** — Borrador, a partir de este
proyecto:

> Un equipo de tres agentes de Claude Code sobre un campus virtual en Next.js
> y Supabase: un **orquestador** que reparte el trabajo y hace los commits, un
> agente **develop** que programa y otro de **testing** que verifica contra un
> documento de directrices numeradas y sólo puede escribir ficheros de test —
> tiene prohibido tocar código de producto, incluso para un arreglo de una
> línea. Nada se cierra sin su aprobación.
>
> En cinco ciclos encontró cosas que no se ven mirando la pantalla: una
> pantalla que parecía perfecta pero no funcionaba sin JavaScript porque el
> servidor mandaba el contenido dentro de un `<div hidden>`; un `try/catch`
> que faltaba, justificado leyendo el código de la librería instalada; y una
> justificación falsa de develop, que alegó una restricción que no existía.
> Dos de los rechazos salieron de reglas ambiguas de la propia
> especificación, no del código.
>
> El repositorio está abierto, con los `.md` de los agentes y el historial de
> los ciclos: https://github.com/charli-mangos/dataviz-camp

**4. ¿Cómo le dirías a un cliente que lo que pide no entra en lo contratado?**
— La contesta Carlos: es su trato con clientes. (Si quiere, se redacta junto,
pero la postura tiene que ser suya.)

**¿Algo más que quieras contarnos?** (opcional) — Buen sitio para el enlace de
la app y el repo.

## 5. Pasos que tiene que hacer Carlos (cuentas propias)

Ninguno de estos los hace un agente: las cuentas son de Carlos.

1. ~~**Supabase**: crear el proyecto en plan Free.~~ Hecho.
2. ~~Copiar URL y clave publicable a `.env.local`, ejecutar la migración y
   desactivar la confirmación de email.~~ Hecho.
3. ~~**Supabase → Authentication → Users → Add user**: crear el usuario de
   prueba con *Auto Confirm User* marcado.~~ Hecho.
4. ~~**GitHub**: crear el repo **público** `dataviz-camp`.~~ Hecho.
5. ~~**Vercel**: importar el repo, variables antes de la build, desplegar.~~ Hecho.
6. **Vercel → Settings → Deployment Protection**: comprobado que la URL ya
   es pública. Si en algún momento se activara la protección, hay que
   desactivarla ahí. ← conviene mirarlo una vez antes de entregar.
7. ~~Comprobar la URL sin sesión.~~ Hecho, con peticiones sin cookies.
