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
- [ ] **Base de datos gratuita**: Supabase (plan Free). *Pendiente de crear el proyecto.*
- [ ] **Deploy gratuito en Vercel** (plan Hobby).
- [ ] **URL de producción pública**: Vercel Authentication desactivado en
      *Settings → Deployment Protection*.
- [ ] **Comprobado en ventana de incógnito** (sin sesión de Vercel).
- [ ] **Repo de GitHub público** con los `.md` de los agentes visibles.
- [x] **Sin claves de API en el repositorio**: `.env.local` ignorado,
      `.env.example` versionado.
- [ ] Usuario y contraseña de prueba (si la app acaba teniendo login propio).

## 2. Enlaces del entregable

| Qué | Dónde |
| --- | --- |
| App en producción | _pendiente_ |
| Repositorio público | _pendiente_ |
| Proyecto de Supabase | _pendiente_ |

## 3. Usuario de prueba

| Campo | Valor |
| --- | --- |
| Email | _pendiente_ |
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

1. **GitHub**: crear el repo **público** `dataviz-camp` y conectar el remoto.
2. **Supabase**: crear proyecto en plan Free, copiar URL y claves a `.env.local`.
3. **Vercel**: importar el repo, añadir las variables de entorno, desplegar.
4. **Vercel → Settings → Deployment Protection**: desactivar *Vercel
   Authentication* y guardar.
5. Abrir la URL de producción en **incógnito** y confirmar que carga sin login.
