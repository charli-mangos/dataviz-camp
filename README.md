# Data Viz Camp — Campus virtual

Campus virtual del bootcamp **Data Viz Camp**: módulos, lecciones y progreso del
alumno, pensado para usarse **desde tablet**.

Este repositorio es la entrega de una **prueba técnica para Speed Paradigm**. La
prueba no pide sólo una app: pide demostrar un equipo de **tres agentes de
Claude Code** trabajando de verdad sobre el proyecto.

## El equipo de agentes

| Agente | Papel | Fichero |
| --- | --- | --- |
| **Orquestador** | Reparte el trabajo, decide el alcance, hace los commits | [`CLAUDE.md`](./CLAUDE.md) |
| **Develop** | Escribe el código y sus tests | [`.claude/agents/develop.md`](./.claude/agents/develop.md) |
| **Testing** | Verifica y devuelve los fallos hasta que todo pasa | [`.claude/agents/testing.md`](./.claude/agents/testing.md) |

Las reglas que Develop cumple y Testing verifica están en
[`docs/DIRECTRICES.md`](./docs/DIRECTRICES.md).

El ciclo es: **Orquestador → Develop → Testing →** (si hay fallos) **→ Develop**
→ … hasta que Testing aprueba. Ninguna tarea se cierra sin la aprobación de
Testing. Está explicado con detalle en [`CLAUDE.md`](./CLAUDE.md).

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4
- Vitest + Testing Library (jsdom)
- Base de datos: Supabase (plan Free)
- Deploy: Vercel (plan Hobby), con URL de producción pública

## Arrancar en local

```bash
npm install
cp .env.example .env.local   # y rellena los valores
npm run dev                  # http://localhost:3000
```

## Comprobaciones

```bash
npm run check      # lint + typecheck + tests (lo que ejecuta el agente Testing)
npm run lint
npm run typecheck
npm test
npm run build
```

## Variables de entorno

No hay ninguna clave en este repositorio. La plantilla está en
[`.env.example`](./.env.example); los valores reales van en `.env.local`
(ignorado por git) y en las variables de entorno de Vercel.

## Estructura

```
CLAUDE.md                 Instrucciones del agente Orquestador
AGENTS.md                 Avisos de Next.js 16 (lo regenera `next dev`)
.claude/agents/           Subagentes Develop y Testing
docs/DIRECTRICES.md       Reglas que Develop cumple y Testing verifica
docs/ENTREGA.md           Checklist del entregable de la prueba
docs/CONTENIDO-CAMPUS.md  Inventario del temario y modelo de datos
content/campus.json       Datos del campus (fuente de verdad, estáticos)
content/fuente/           El artifact original y el script de extracción
src/app/                  Rutas (App Router)
src/components/           Componentes de interfaz
src/lib/                  Lógica de dominio y acceso a datos
```

## Entrega

El estado del entregable (URL de producción, repo, usuario de prueba y las
cuatro preguntas) se mantiene en [`docs/ENTREGA.md`](./docs/ENTREGA.md).
