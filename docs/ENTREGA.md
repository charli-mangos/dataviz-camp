# Entrega — Prueba técnica Speed Paradigm

Qué se pedía, dónde está y **cómo se comprobó cada cosa**. Nada marcado como
hecho por suposición: todo lo de abajo se verificó con una petición, una
consulta o una medida.

## 1. Requisitos de la prueba

- [x] Proyecto en **Next.js** (App Router, TypeScript, Tailwind).
- [x] **Tres agentes** montados de verdad:
  - [x] Orquestador con su `CLAUDE.md` en la raíz.
  - [x] Subagente **Develop** en `.claude/agents/develop.md`.
  - [x] Subagente **Testing** en `.claude/agents/testing.md`.
  - [x] Directrices que Develop cumple y Testing verifica: `docs/DIRECTRICES.md`.
  - [x] Ciclo Orquestador → Develop → Testing → Develop explicado en `CLAUDE.md`.
- [x] **Base de datos gratuita**: Supabase (plan Free). Tabla
      `session_progress` con RLS activado y tres políticas, creada desde
      `supabase/migrations/0001_progreso.sql`.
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

## 4. Cómo arrancarlo en local

```bash
npm install
cp .env.example .env.local   # URL y clave publicable de un proyecto de Supabase
npm run dev                  # http://localhost:3000
```

Para crear la tabla del progreso en un proyecto nuevo, ejecuta
`supabase/migrations/0001_progreso.sql` en el editor SQL de Supabase.

```bash
npm run check   # lint + typecheck + tests: lo que ejecuta el agente Testing
npm run build
```

## 5. Cómo se construyó

En cinco ciclos del equipo de agentes, visibles en el historial de commits.
El reparto y el ciclo están en [`CLAUDE.md`](../CLAUDE.md); las reglas que
Develop cumple y Testing verifica, en
[`docs/DIRECTRICES.md`](./DIRECTRICES.md); el sistema de diseño, en
[`docs/DISENO.md`](./DISENO.md).

Testing rechazó en cuatro de los cinco ciclos. Entre otras cosas encontró una
pantalla que se veía perfecta pero no servía nada sin JavaScript, un
`try/catch` que faltaba —justificándolo con el código de la librería
instalada— y una justificación falsa del agente que programa. Dos de los
rechazos salieron de reglas ambiguas de la propia especificación, no del
código.

Al cerrar: **457 tests**, 14 de esos ficheros escritos por el agente Testing,
que sólo puede escribir tests y tiene prohibido tocar código de producción.
