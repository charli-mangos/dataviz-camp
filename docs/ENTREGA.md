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

> Falta confirmar el enunciado literal. Estas son las respuestas al enunciado
> previsto; si las preguntas reales difieren, el contenido se reaprovecha.

**1. ¿Cómo has organizado los agentes y por qué?**

Tres papeles con límites estrictos, no tres nombres distintos para lo mismo.

- **Orquestador** (`CLAUDE.md`): habla con la persona, decide el alcance, parte
  el trabajo en tareas verificables, resuelve las dudas de especificación y
  hace los commits. **No escribe código de producto.**
- **Develop** (`.claude/agents/develop.md`): implementa una tarea concreta.
  No decide alcance, no inventa contenido, no hace commits, no instala
  dependencias sin permiso y no silencia el linter para que pase el check.
- **Testing** (`.claude/agents/testing.md`): verifica. **Sólo puede escribir
  ficheros de test**; tiene prohibido tocar código de producto, incluso para
  un arreglo de una línea. Si lo arregla él, el ciclo se rompe y nadie aprende.

La pieza que hace que esto funcione no es ninguno de los tres: es
`docs/DIRECTRICES.md`, el contrato que Develop cumple y Testing verifica, con
las reglas numeradas para poder citarlas (`Directriz 3.2`). Un fallo que no se
puede anclar a una regla concreta no es un fallo: es una opinión, y va aparte.

**2. ¿Cómo se comunican entre ellos y cómo se resuelven los fallos?**

No se hablan entre sí: todo pasa por el Orquestador, que es quien tiene el
contexto. Testing arranca en frío en cada revisión, así que recibe por escrito
qué se pidió, qué ficheros se tocaron y qué dice Develop haber hecho — y se le
exige que no se fíe de ese resumen.

El ciclo es Orquestador → Develop → Testing → (si hay fallos) → Develop, hasta
`APROBADO`, con un máximo de tres vueltas antes de que el Orquestador pare y
pregunte. Testing responde siempre con un veredicto en la primera línea y los
fallos numerados: severidad, regla citada, `fichero:línea`, cómo reproducirlo y
qué se espera.

Funcionó de verdad, y se ve en el historial de commits:

- **Ciclo 1**: Testing rechazó por contraste — blanco sobre el acento daba
  3,30:1 medido en el navegador, bajo el 4,5:1 exigido. Lo había señalado antes
  el propio Develop como fallo **de la especificación**, sin desviarse por su
  cuenta. El Orquestador corrigió el documento y Develop el código.
- **Ciclo 2**: la pantalla de Sesiones se veía perfecta en una captura y estaba
  rota: el servidor mandaba las 88 filas dentro de un `<div hidden>` que sólo
  destapaba un script, así que sin JavaScript no se veía nada. Salió de
  `cacheComponents`, que trae el scaffold de Next 16.
- **Ciclo 3**: Testing rechazó por un `try/catch` que faltaba, leyendo el código
  de `@supabase/auth-js` para demostrar que `getUser()` relanza lo que no es un
  `AuthError`. De esa corrección salieron dos decisiones más.
- **Ciclo 4**: Develop justificó una decisión alegando que un fichero de test
  era ajeno; Testing comprobó que era suyo. La justificación era falsa.

Dos cosas que se corrigieron en el proceso, no en el código: se exigió a
Develop separar en sus informes **lo que ha visto funcionar de lo que deduce**,
y se marcaron los ficheros de test de Testing con una primera línea que dice de
quién son, porque Develop señaló con razón que no había forma de saberlo.

**3. ¿Qué decisiones técnicas has tomado y por qué?**

- **Next.js 16 (App Router) + TypeScript + Tailwind 4**, Server Components por
  defecto. En toda la app hay **un solo `"use client"`**.
- **Supabase** sobre Firebase: Postgres de verdad, auth incluida, RLS para que
  cada persona sólo vea lo suyo y el esquema versionado como SQL en el repo.
- **El temario es estático y vive en el repo**, no en la base de datos: no
  cambia por persona y, si el proyecto Free se pausa por inactividad, el campus
  sigue navegable. En Supabase va sólo lo de cada uno: la cuenta y su progreso.
- **Todo funciona sin JavaScript**: filtros como enlaces, búsqueda con `<form
  method="get">`, y login, registro y marcado con Server Actions. Se verifica
  con `curl` contra la build de producción en cada ciclo.
- **Si Supabase no responde, el campus se ve igual**, sin progreso y con aviso.
  Lo que no se disimula es la configuración rota: si falta una variable, el
  error se relanza nombrándola.
- **Diseño sobrio** inspirado en Teenage Engineering: papel, tinta y un solo
  acento; un sistema propio en `docs/DISENO.md`, vinculante y citable.
- **Tablet como dispositivo principal**: 1024×768 primero, 44 px de objetivo
  táctil con 8 px de separación, y nada que dependa del `hover`.

**4. ¿Qué harías distinto o qué mejorarías con más tiempo?**

- **Lo primero, pruebas de integración de verdad.** Todo lo que toca la base de
  datos está cubierto con la capa simulada, y Testing lo declaró como pendiente
  en tres informes seguidos en vez de darlo por bueno. Marcar una sesión contra
  Postgres sólo se ha comprobado a mano.
- **Pruebas de navegador automatizadas.** Las medidas de objetivos táctiles,
  contraste y desplazamiento se tomaron a mano en cada revisión; deberían ser
  una suite que corra sola.
- **Escribir la especificación con el primer ciclo delante, no antes.** Dos de
  los cuatro rechazos salieron de reglas mías ambiguas o equivocadas: el
  contraste del acento y el cero delante en los contadores.
- **Un límite de contexto para Testing.** Cada revisión parte de cero y hay que
  volver a contarle el proyecto entero; es la parte más cara del montaje.
- **Del campus en sí**: recordar qué sesión estaba abierta al filtrar, importar
  el progreso que el artifact original guardaba en `localStorage`, y una vista
  de una sesión a pantalla completa para usarla mientras se estudia.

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
