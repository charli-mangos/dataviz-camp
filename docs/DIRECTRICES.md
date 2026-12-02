# Directrices de desarrollo — Data Viz Camp

Contrato entre los agentes **Develop** (las cumple) y **Testing** (las verifica).
Cada regla está numerada para poder citarla en los informes: `Directriz 3.2`.

Si una regla estorba de verdad, se discute y **se cambia este fichero**. Lo que
no se hace es saltársela en silencio.

---

## 1. Entorno y seguridad

1.1 **Ninguna clave, token o contraseña en un fichero versionado.** Ni en
código, ni en tests, ni en documentación, ni en un comentario "temporal".

1.2 Los secretos viven en `.env.local` (ignorado por git). Toda variable nueva
se documenta en `.env.example` con un valor de ejemplo claramente falso
(`https://tu-proyecto.supabase.co`, `pega-aqui-tu-clave`).

1.3 Sólo lo que puede ver el navegador lleva el prefijo `NEXT_PUBLIC_`. Una
clave de servicio (`service_role` o equivalente) **nunca** lleva ese prefijo ni
se importa desde un componente de cliente.

1.4 Todo tiene que funcionar en **planes gratuitos** (Supabase Free, Vercel
Hobby). Nada que requiera tarjeta ni una cuenta de pago.

1.5 Las dependencias nuevas se justifican. Antes de añadir una librería se
comprueba si el stack actual (Next, React, Tailwind, Vitest) ya lo resuelve.

## 2. Código y tipos

2.1 TypeScript en modo estricto. **Prohibido** `any`, `@ts-ignore`,
`@ts-expect-error` sin comentario que lo justifique, y `eslint-disable` puesto
para que pase el check.

2.2 Tipos explícitos en los límites: props de componentes, valores de retorno de
funciones exportadas y formas de los datos que vienen de la base de datos.

2.3 Nada de `console.log` en el código que se queda. Para errores de verdad,
`console.error` con contexto suficiente.

2.4 Server Components por defecto. `"use client"` sólo cuando hay estado,
efectos o eventos del navegador, y en el componente más pequeño posible.

2.5 Identificadores en inglés (`lessonId`, `completionRate`). Textos de interfaz
y comentarios en español.

2.6 Ficheros y carpetas en `kebab-case` (`lesson-card.tsx`). Componentes
exportados en `PascalCase`.

2.7 Un fichero, una responsabilidad. Si un componente pasa de ~150 líneas o
mezcla datos y presentación, se parte.

2.7.1 Excepción: un componente que es **sólo prosa** del material del campus
(una vista de contenido literal) puede pasar de 150 líneas. Partir un texto
seguido por criterios inventados lo empeora. La regla apunta a la lógica
mezclada con presentación, no a la longitud por sí sola.

2.8 Next.js 16 cambia APIs respecto a versiones anteriores. Antes de usar una
API del framework que no esté ya en el código, se consulta
`node_modules/next/dist/docs/`.

## 3. Interfaz táctil (la tablet es el dispositivo principal)

3.1 Se diseña primero para **tablet** (768–1024 px de ancho) y se comprueba
también en móvil (390 px) y escritorio (1280 px). En ningún ancho aparece scroll
horizontal.

3.2 **Todo control táctil mide 44 × 44 px como mínimo** (botones, enlaces de
navegación, casillas, pestañas). En Tailwind: `min-h-11 min-w-11` o padding
equivalente.

3.3 Nada depende del `hover`: en una tablet no existe. El estado `hover` es
decoración; la información y las acciones tienen que estar visibles o
accesibles con un toque.

3.4 Foco visible siempre (`focus-visible`), y nunca `outline: none` sin
sustituto. Todo lo que se puede tocar se puede alcanzar con teclado.

3.5 Contraste mínimo AA (4.5:1 en texto normal). Cuerpo de texto a 16 px o más.

3.6 Semántica real: `button` para acciones, `a`/`Link` para navegar,
encabezados en orden (un solo `h1` por pantalla), `label` asociado a cada campo,
`alt` en las imágenes informativas (vacío en las decorativas).

3.7 Los estados se contemplan: cargando, vacío y error. Una lista vacía muestra
un mensaje, no un hueco en blanco.

3.8 Sin bibliotecas de componentes nuevas: Tailwind y HTML semántico.

3.9 El aspecto lo manda **`docs/DISENO.md`**: tokens, componentes y reglas de
tablet. Es vinculante igual que este fichero. Ningún color, radio ni tipografía
suelto en un componente: siempre un token.

## 4. Textos y contenido

4.1 Toda la interfaz en español, con tono cercano y de tú.

4.2 **El temario no se inventa.** Módulos, lecciones y textos del campus salen
del material que da Carlos. Si falta algo, se pregunta.

4.3 Nada de `TODO`, `lorem ipsum` ni datos de relleno que parezcan reales en
pantallas que se van a enseñar.

## 5. Datos

5.1 El acceso a la base de datos vive en `src/lib/` (o en rutas de API), nunca
suelto dentro de un componente de página o de UI.

5.2 Los datos que entran se validan antes de usarse. Un error de la base de
datos se gestiona y se enseña al usuario; no se traga en silencio.

5.3 Las tablas nuevas llevan **RLS activado** y políticas explícitas. Una tabla
sin políticas es un fallo bloqueante.

5.4 El esquema se versiona como SQL en `supabase/migrations/` (o equivalente),
no sólo tocado a mano en el panel web.

5.5 La lógica de dominio (progreso, orden de lecciones, desbloqueos) se escribe
como funciones puras y testeables, separada de la consulta a datos.

## 6. Tests

6.1 Todo módulo de `src/lib/` con lógica tiene su `*.test.ts` al lado, con los
casos límite (lista vacía, valores cero, error).

6.2 Todo componente nuevo con comportamiento tiene al menos un test: que
renderiza y que su interacción principal funciona.

6.3 Los tests buscan por rol y texto accesible (`getByRole`, `getByLabelText`),
nunca por clases CSS ni por estructura del DOM.

6.4 Los tests no llaman a servicios externos: la capa de datos se simula.

6.5 Un test por comportamiento, con nombre en español que describa la
expectativa (`"devuelve 0 cuando no hay lecciones"`).

6.6 `npm run check` (lint + typecheck + tests) tiene que pasar en verde. Nada se
aprueba con el check en rojo, y los tests no se marcan como omitidos para que
pase.

6.7 Un fallo que aparece se cubre primero con un test que lo reproduzca.

## 7. Git y entrega

7.1 Commits en español, *conventional commits*: `feat:`, `fix:`, `docs:`,
`test:`, `chore:`, `style:`, `refactor:`.

7.2 Un commit, un cambio con sentido. Nunca se commitea `.env.local`,
`node_modules` ni `.next`.

7.3 La rama principal es `main` y se mantiene siempre desplegable: lo que está
en `main` tiene que poder ir a producción.

7.4 `docs/ENTREGA.md` se mantiene al día a medida que avanza la prueba.
