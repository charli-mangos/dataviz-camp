# Sistema de diseño — Data Viz Camp (v2)

**Referencia: el diseño editorial de un periódico serio.** Tipografía con
jerarquía fuerte, filetes de 1 px, mucho aire, y **gráficos que son contenido,
no adorno**. Esto es un campus de visualización de datos: si no hay un gráfico
en pantalla, algo falla.

Numerado para poder citarlo en los informes de Testing: `Diseño 3.2`.

> **v2 (02-12-2026).** La v1 era sobria pero anónima: sin un solo gráfico y sin
> más color que un acento. Podía ser el campus de cualquier cosa. La v2 mantiene
> la sobriedad y la disciplina, y añade tipografía editorial, una paleta de
> datos validada y cinco gráficos hechos con los datos reales del campus. Los
> números de sección 1–4 se conservan; la 5 es nueva.

## 1. Principios

1.1 **Papel y tinta primero.** El fondo es papel, el texto es tinta, las
divisiones son filetes de 1 px. El color entra donde **significa** algo: una
serie de datos, el progreso, lo que viene ahora. Nunca de relleno.

1.2 **Sin efectos.** Ni sombras, ni degradados, ni cristal, ni animaciones de
entrada. Se separa con línea o con aire.

1.3 **Estructura a la vista.** Rejilla y divisiones visibles. Bloques con borde
de 1 px, no tarjetas flotantes.

1.4 **Todo numerado.** Asignaturas (`A4`), sesiones (`07`), contadores
(`34/88`). Los números van en monoespaciada y con cifras tabulares.

1.4.1 **El cero delante es para los códigos, no para los contadores.** Una
sesión es `07`, nunca `7`. Un contador se escribe tal cual: `0/88`, `7/14`.

1.4.2 El código de sesión se **muestra** como `A1 · 01`; el identificador del
dato sigue siendo `A1-01`.

1.5 **Jerarquía de periódico.** Antetítulo en monoespaciada, titular en serif,
entradilla en sans, texto en sans. Cada pantalla se lee de un vistazo sabiendo
qué es lo importante.

1.6 **Densidad con aire, pero sin perderse.** Ancho máximo de contenido:
**1280 px**. Texto de lectura larga, a 68 caracteres como mucho.

1.6.1 **El aire va dentro, no a los lados.** En una pantalla grande, un bloque
estrecho flotando en medio hace que el campus parezca pobre. El margen lateral
mínimo es de 24 px y el contenido crece hasta el ancho máximo; el aire se
reparte entre los bloques, no alrededor de todo.

1.6.2 **Ritmo vertical regular**: 24 px entre bloques de la misma sección,
48 px entre secciones. Nada de huecos sueltos de 80 px entre dos cosas que se
leen seguidas.

1.7 **Nada de emojis ni iconos decorativos.** Si hace falta un símbolo, es
geométrico.

## 2. Tokens

Variables CSS en `globals.css`, expuestas a Tailwind con `@theme inline`.
**Ningún color suelto en los componentes**: siempre un token.

### 2.1 Color (modo claro, el principal)

| Token | Valor | Uso |
| --- | --- | --- |
| `--paper` | `#f4f3f1` | fondo de la página |
| `--surface` | `#ffffff` | bloques y paneles |
| `--surface-sunk` | `#eceae7` | huecos, barras vacías, celdas apagadas |
| `--ink` | `#14130f` | texto principal |
| `--ink-soft` | `#6b6862` | texto secundario, etiquetas |
| `--line` | `#d6d3cd` | filetes de 1 px |
| `--line-strong` | `#14130f` | borde del bloque enfatizado |
| `--accent` | `#eb6834` | **acción y «lo siguiente»**: botón principal, foco, la sesión que toca |
| `--on-accent` | `#14130f` | texto sobre el acento (5,81:1) |
| `--link` | `#184f95` | enlaces en texto corrido (7,31:1 sobre papel) |
| `--done` | `#2a78d6` | **lo completado**: celdas, barras de progreso |

2.2 **Dos colores con significado, y sólo dos, fuera de los gráficos.**
`--done` es lo hecho; `--accent` es lo que toca ahora y la acción. Si aparece
un tercero fuera de un gráfico, sobra.

2.2.1 Sobre el acento se escribe en **tinta**, no en blanco: `#ffffff` sobre
`#eb6834` da 2,89:1 y no llega al 4,5:1 de la directriz 3.5; la tinta da 5,81.

2.3 **Lo hecho se pinta en azul `--done`, no en verde ni en negro.** El verde
de «correcto» no existe en este sistema; para el error se usa el acento más un
texto que lo explique.

2.4 **Las asignaturas no tienen cada una su color** en la interfaz: se
distinguen por su código en monoespaciada. El color categórico vive **sólo
dentro de los gráficos** (sección 5).

2.5 Modo oscuro: `--paper #121210`, `--surface #1a1a19`, `--surface-sunk
#222120`, `--ink #f0eeea`, `--ink-soft #9a968e`, `--line #2e2c29`,
`--line-strong #f0eeea`, `--accent #eb6834`, `--on-accent #14130f`,
`--link #86b6ef`, `--done #3987e5`. Mismo contrato, misma sobriedad.

### 2.5.1 La marca

La marca es **`dataViz`**: una palabra, minúscula la `d` y mayúscula la `V`.
No lleva «Camp» ni ninguna coletilla.

- Va en serif, en el mayor tamaño de la pantalla de Inicio, y en la cabecera
  en tamaño de bloque.
- **No lleva antetítulo encima.** El «CAMPUS VIRTUAL» que había desaparece: la
  marca no necesita que le expliquen lo que es.
- Debajo, la bajada: «Campus de visualización y análisis de datos».
- No se escribe en mayúsculas, ni se parte en dos líneas, ni se le cambia la
  caja interna: siempre `dataViz`.

### 2.6 Tipografía

Tres familias, cada una con un trabajo:

| Rol | Familia | Uso |
| --- | --- | --- |
| Titulares | **Source Serif 4** (`next/font/google`) | `h1` y `h2` de pantalla |
| Texto e interfaz | **Geist Sans** (ya instalada) | párrafos, botones, listas |
| Cifras y códigos | **Geist Mono** (ya instalada) | números, etiquetas, códigos |

| Rol | Tamaño / peso |
| --- | --- |
| Titular de pantalla | 34–40 px, serif 600, `tracking-tight` |
| Titular de bloque | 20–24 px, serif 600 |
| Entradilla | 18 px, sans 400, `--ink-soft` |
| Texto | 16 px, sans 400, interlineado 1.6 |
| Etiqueta (mono, mayúsculas) | 11 px, 500, `tracking-[0.08em]` |
| Cifra grande | 32–40 px, mono 600, `tabular-nums` |

2.6.1 **Los titulares de pantalla dejan de ir en mayúsculas.** En serif
editorial, la caja alta grande es ruido: `Biblioteca de recursos`, no
`BIBLIOTECA DE RECURSOS`. Las mayúsculas se quedan en las etiquetas mono.

### 2.7 Geometría y espacio

- Radio de esquina: **2 px**. Nada redondeado; sin píldoras ni círculos.
- Borde: siempre **1 px** de `--line`. Dos excepciones, que son señales de
  estado y no decoración: `:focus-visible` y `:target`, a 2 px de `--accent`.
- Espaciado en múltiplos de 4 px.

## 3. Componentes

3.1 **Bloque**: fondo `--surface`, borde 1 px, radio 2 px, relleno 20 px, con
su etiqueta de instrumento arriba. Sin sombra.

3.2 **Botón**: rectángulo de 1 px, altura mínima **44 px**.
- Principal: fondo `--accent`, texto `--on-accent`, sin borde.
- Secundario: fondo `--surface`, borde `--line`, texto `--ink`.
- Al pulsar se **invierte** (fondo `--ink`, texto `--paper`).

3.3 **Filtro / conmutador**: rectángulo de 44 px de alto, borde 1 px. Activo =
fondo `--ink`, texto `--paper`. Sin píldoras y sin depender del `hover`.

3.4 **Casilla de sesión hecha**: cuadrado de **28 px** dentro de un área
tocable de **44 × 44 px**, borde 1 px, radio 2 px. Marcada = relleno `--done`
con la marca en `--paper`.

3.5 **Rejilla de progreso**: una celda por sesión, 12 × 12 px, separación 3 px,
radio 1 px. Hecha = `--done`. Pendiente = `--surface-sunk` con borde interior.
La siguiente sesión = `--accent`. Lleva `aria-label` con el recuento.

3.5.1 Ese `title` por celda es un extra para ratón y **nunca** guarda
información que no esté ya visible o en el `aria-label`.

3.6 **Barra de progreso**: 4 px de alto, fondo `--surface-sunk`, relleno
`--done`, sin radio, con su cifra en mono al lado.

3.7 **Marca de tipo de sesión**: rectángulo con borde de 1 px y texto mono en
mayúsculas. `ENTREGA` e `HITO` con fondo `--ink` y texto `--paper`.

3.8 Sin bibliotecas de componentes ni de gráficos: Tailwind, HTML semántico y
**SVG escrito a mano**.

3.9 **Cabecera fija.** La cabecera se queda arriba al desplazar, para poder
cambiar de sección desde cualquier punto de una lista de 88 sesiones.

- Fondo `--surface`, filete de 1 px abajo, sin sombra (Diseño 1.2).
- **Compacta**: en una tablet apaisada hay 768 px de alto y la cabecera no
  puede comerse más de ~72 px. La marca va en tamaño de bloque, no de
  titular, y la bajada no viaja con ella.
- Mantiene los 44 px de objetivo táctil y los 8 px de separación (4.3), y en
  anchos estrechos la fila de secciones se desplaza en horizontal (4.2).
- Los anclajes (`:target`) necesitan `scroll-margin-top` suficiente para no
  quedar debajo de ella.

## 4. Tablet

4.1 Se diseña a **1024 × 768** y se comprueba a **768 × 1024**, 390 px y
1280 px. En ningún ancho hay desplazamiento horizontal de la página.

4.2 Los filtros y la navegación no van en barra lateral pegajosa: en anchos
estrechos son filas que se desplazan en horizontal, alcanzables con el pulgar.

4.3 Objetivo táctil mínimo **44 × 44 px** y **8 px de separación** entre
controles contiguos.

4.4 Nada depende del `hover`: en una tablet no existe.

4.5 Se evita el desplazamiento horizontal de la página; lo que sí se desplaza
(filas de filtros, bloques de código) **se corta a media letra contra el borde**
para que se note que continúa. Nunca con un degradado, que está prohibido.

## 5. Gráficos

Esta sección es nueva en la v2 y manda sobre cualquier gráfico del campus. La
paleta está **validada** con el validador del método de visualización, en los
dos modos, sobre nuestras superficies: pasa banda de luminosidad, suelo de
croma, separación para daltonismo y suelo de visión normal.

### 5.1 La paleta de datos

| Slot | Claro | Oscuro | Para qué |
| --- | --- | --- | --- |
| 1 azul | `#2a78d6` | `#3987e5` | primera serie · magnitud · lo hecho |
| 2 naranja | `#eb6834` | `#d95926` | segunda serie · lo que toca ahora |
| 3 verde azulado | `#1baf7a` | `#199e70` | tercera serie |
| 4 ámbar | `#eda100` | `#c98500` | cuarta serie |
| 5 magenta | `#e87ba4` | `#d55181` | quinta serie |

5.1.1 **Se asignan en este orden y no se rotan.** El orden es el mecanismo de
seguridad para daltonismo, no una preferencia estética. Nunca se genera un
color nuevo: a partir de cinco series se agrupa en «otros» o se parte en
varios gráficos pequeños.

5.1.2 **El color sigue a la entidad, no a su posición.** Si un filtro cambia
cuántas series hay, las que quedan no cambian de color.

5.1.3 **Magnitud = un solo tono** (azul, claro → oscuro). **Identidad =** la
paleta categórica. Nunca un arcoíris.

### 5.2 Reglas de construcción

5.2.1 **Etiquetas directas, siempre.** Cuatro de los cinco colores no llegan a
3:1 contra el papel, así que el color **nunca** es la única vía: cada serie
lleva su nombre y su cifra escritos al lado. Esto no es opcional.

5.2.2 **Sin tooltips ni `hover`.** El campus funciona sin JavaScript
(directriz 3.3 y 4.4). La información que en otro sitio estaría en un tooltip
va escrita, y cada gráfico tiene **su tabla equivalente** accesible.

5.2.3 **Un solo eje.** Jamás dos escalas verticales en el mismo gráfico. Dos
magnitudes distintas son dos gráficos.

5.2.4 Marcas finas: líneas de 2 px, puntos de 8 px o más, **2 px de hueco de
superficie** entre segmentos apilados y entre barras contiguas.

5.2.5 Rejilla y ejes **recesivos**: `--line` a 1 px, sin marco completo, sin
líneas de rejilla verticales en gráficos de barras horizontales.

5.2.6 El texto de un gráfico va con tokens de texto (`--ink`, `--ink-soft`),
**nunca con el color de la serie**.

5.2.7 Leyenda siempre que haya dos series o más. Con una sola, el título la
nombra y no hay leyenda.

5.2.8 Cada gráfico se genera en servidor, sin librería, con `role="img"` y un
`aria-label` que diga qué muestra y el dato principal. Normalmente es **SVG
escrito a mano**; la rejilla de sesiones (5.3.2) es HTML y vale igual, porque
cumple lo mismo.

5.2.9 **Ningún texto de un gráfico baja de 11 px renderizados**, que es el
tamaño más pequeño de la escala (2.6). Si el SVG escala con su ancho, las
unidades del `viewBox` se eligen para que a 390 px se siga cumpliendo. La
jerarquía dentro del gráfico se hace con peso y color, no bajando de ese
suelo: las etiquetas de serie son el mecanismo de 5.2.1 y son justo las que no
pueden quedarse pequeñas.

### 5.3 Los gráficos del campus

Estos cinco, con los datos reales, y ninguno de adorno:

1. **Progreso por asignatura** (Inicio) — barras horizontales, una por
   asignatura, magnitud en un solo tono (`--done`). Cifra `7/14 · 50%` a la
   derecha de cada barra.
2. **Rejilla de las 88 sesiones** (Inicio) — la que ya existe, que es el mejor
   gráfico del campus: hecha, pendiente y la siguiente.
3. **Aprender y practicar por asignatura** (Inicio o Sesiones) — barras
   apiladas de dos series (slots 1 y 3) con leyenda y etiquetas directas.
   Enseña que el máster alterna teoría y práctica a partes casi iguales.
4. **Recursos por tipo** (Recursos) — barras horizontales, cinco categorías
   (lectura, curso, herramienta, datos, comunidad) con sus cifras.
5. **Coste de los recursos** (Recursos) — tres tramos ordenados (gratis,
   barato, de pago) en una barra apilada única, con la cifra de cada tramo.
   Cuenta de un vistazo que el máster es casi todo gratis.

5.3.1 Ningún gráfico inventa datos ni rellena huecos: salen de
`content/campus.json` y del progreso de la persona. Con la lista vacía, los
gráficos se ven igual, a cero, y lo dicen.

## 6. Qué cambia respecto a la v1

| v1 | v2 |
| --- | --- |
| Ni un gráfico | Cinco, con los datos reales |
| Un solo acento `#ff4f00` | Acento validado `#eb6834` + paleta de datos de 5 |
| Lo hecho en negro | Lo hecho en azul `--done` |
| Titulares en mayúsculas y sans | Titulares en serif, caja normal |
| Geist Sans + Geist Mono | **+ Source Serif 4** para titulares |
| Enlaces en el color del texto | `--link` azul, 7,31:1 |
