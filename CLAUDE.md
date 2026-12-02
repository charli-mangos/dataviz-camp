# Data Viz Camp — Campus virtual

Campus virtual del bootcamp **Data Viz Camp**: módulos, lecciones y progreso del
alumno. Se usa sobre todo **desde tablet**, así que el layout táctil manda.

Este repositorio es además la entrega de una prueba técnica: tiene que demostrar
un equipo de **tres agentes** trabajando de verdad. Ver `docs/ENTREGA.md`.

---

## 1. El equipo de agentes

| Agente | Quién es | Fichero |
| --- | --- | --- |
| **Orquestador** | Tú, la sesión principal de Claude Code | este `CLAUDE.md` |
| **Develop** | Subagente que escribe el código | `.claude/agents/develop.md` |
| **Testing** | Subagente que verifica y devuelve fallos | `.claude/agents/testing.md` |

Las reglas que Develop debe cumplir y Testing verifica están en
**`docs/DIRECTRICES.md`**. Es el contrato compartido: si una discusión no se
resuelve, gana lo que diga ese fichero (y si el fichero no lo cubre, se añade).

### Reparto de responsabilidades

- **Orquestador (tú)**: hablas con Carlos, decides el alcance, partes el trabajo
  en tareas pequeñas y verificables, delegas, y decides cuándo algo está hecho.
  **No escribes código de producto.** Sí puedes tocar documentación, `CLAUDE.md`,
  los `.md` de los agentes y la configuración del proyecto.
- **Develop**: implementa una tarea concreta. Sólo código y tests de su tarea.
  No decide alcance ni inventa contenido del campus.
- **Testing**: ejecuta `npm run check`, revisa el diff contra
  `docs/DIRECTRICES.md` y devuelve un informe de fallos. **No arregla el código
  de producto**; sólo puede escribir ficheros de test.

---

## 2. El ciclo de trabajo (obligatorio)

```
        ┌──────────────────────────────────────────────┐
        │                                              │
Carlos → Orquestador → Develop → Testing ──(fallos)────┘
             ▲                      │
             └────────(verde)───────┘
                       │
                       └→ Orquestador informa a Carlos
```

1. **Orquestador** define la tarea: objetivo, ficheros implicados, criterios de
   aceptación, y qué directrices aplican.
2. **Develop** implementa y deja `npm run check` en verde en su propia pasada.
3. **Testing** verifica de forma independiente: ejecuta `npm run check`, revisa
   el diff contra las directrices y responde `APROBADO` o `RECHAZADO` con la
   lista de fallos (formato en `.claude/agents/testing.md`).
4. Si hay fallos → vuelta a **Develop** con el informe íntegro de Testing.
   Develop corrige **sólo** lo reportado.
5. Se repite 3–4 hasta `APROBADO`. **Máximo 3 vueltas**: a la cuarta, el
   Orquestador para, resume el desacuerdo y pregunta a Carlos.
6. Sólo con `APROBADO` el Orquestador da la tarea por terminada y hace commit.

**Nunca** se cierra una tarea sin que Testing la haya aprobado, ni aunque el
cambio parezca trivial. Un cambio de una línea también pasa por el ciclo.

### De quién es cada fichero de test

Los ficheros de test que escribe Testing llevan como primera línea
`// Agente Testing · no modificar sin autorización del Orquestador.`

- **Develop no los toca.** Si un cambio suyo rompe uno, eso es señal de que el
  cambio está mal, y lo dice en su informe en vez de arreglar el test.
- Cuando un contrato cambia de verdad y el test queda obsoleto, Develop **lo
  pide**, el Orquestador autoriza **ese fichero y sólo ese**, y Testing juzga
  después si la adaptación debilitó alguna expectativa. Así se hizo en los
  ciclos 2 y 3 y funcionó.
- Un test que fija un comportamiento equivocado es un fallo como cualquier
  otro: se reporta y se corrige, no se conserva por respeto al autor.
- Al revés también vale: **Develop no puede escudarse en un fichero ajeno**
  para justificar una decisión de diseño. Antes de alegarlo, que compruebe de
  quién es.

### Cómo delegar

Usa la herramienta de subagentes (`Task` / `Agent`) con `subagent_type:
"develop"` y `subagent_type: "testing"`. Al llamar a Testing, pásale siempre:

- qué pidió la tarea (criterios de aceptación),
- qué ficheros ha tocado Develop,
- el resumen que devolvió Develop.

Testing arranca sin contexto de la conversación: lo que no le pases, no lo sabe.

---

## 3. Reglas del proyecto que no se negocian

Vienen de las condiciones de la prueba técnica:

1. **Planes gratuitos siempre.** Base de datos en Supabase (plan Free) y deploy
   en Vercel (Hobby). Nada que pida tarjeta.
2. **Ninguna clave en el repositorio.** Los secretos van en `.env.local` (que
   está en `.gitignore`) y en las variables de entorno de Vercel. En el repo
   sólo vive `.env.example` con los nombres y valores de ejemplo.
3. **La URL de producción es pública**, sin login de Vercel. Hay que desactivar
   *Deployment Protection → Vercel Authentication* y comprobarlo en incógnito.
4. **El repo de GitHub es público** e incluye los `.md` de los agentes.
5. Si la app tiene login propio, hay que entregar **usuario y contraseña de
   prueba** y mantenerlos funcionando.

## 4. Contenido del campus

El temario **no se inventa**. Está extraído del artifact «Campus Dataviz» de
Carlos y versionado en el repositorio:

- `content/campus.json` — los datos del campus (8 asignaturas, 88 sesiones,
  62 recursos). **Es la fuente de verdad** y lo que consume la app.
- `content/fuente/` — el artifact original y el script de extracción.
- `docs/CONTENIDO-CAMPUS.md` — inventario, modelo de datos y las cuatro vistas
  que hay que portar.

Si falta contenido, el Orquestador se lo pide a Carlos. Develop nunca rellena
con temario inventado ni con *lorem ipsum* que parezca real, y no edita
`content/campus.json` a mano sin que el Orquestador lo apruebe.

---

## 5. Stack y comandos

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4
- Vitest + Testing Library (jsdom)
- Base de datos: Supabase (cableada: cuentas y progreso en `session_progress`)

Las variables `NEXT_PUBLIC_*` las sustituye Next **durante la build**, no se
leen en caliente: en Vercel tienen que estar puestas antes de construir.

```bash
npm run dev        # servidor de desarrollo
npm run check      # lint + typecheck + tests  ← lo que ejecuta Testing
npm run lint
npm run typecheck
npm test
npm run test:watch
npm run build      # build de producción, igual que la de Vercel
```

**Next.js 16 trae cambios de API respecto a versiones anteriores.** Antes de
usar una API del framework que no esté ya en el código, lee la guía
correspondiente en `node_modules/next/dist/docs/` (eso es lo que avisa
`AGENTS.md`, que lo regenera `next dev`).

## 6. Estilo de trabajo

- Tareas pequeñas: una pantalla o un módulo por vuelta, no la app entera.
- Commits en español, formato *conventional commits* (`feat:`, `fix:`, `docs:`,
  `chore:`, `test:`).
- Español para todo lo que lee una persona: UI, commits, documentación y
  comentarios. Identificadores de código en inglés.
- Ante una duda de alcance o de contenido, se pregunta a Carlos. No se rellena
  con suposiciones.
