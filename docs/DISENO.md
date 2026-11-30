# Sistema de diseño — Data Viz Camp

Referencia estética: **Teenage Engineering**. Sobrio, funcional, con aire.
Numerado para poder citarlo en los informes de Testing: `Diseño 2.3`.

La idea en una frase: **un instrumento, no una web de curso**. La pantalla
parece un panel bien diseñado — rejilla visible, etiquetas pequeñas en
monoespaciada, números siempre a la vista, un solo color de acento — y todo lo
demás es papel, tinta y una línea de 1 px.

## 1. Principios

1.1 **Sobriedad por defecto.** Blanco, negro y grises. El color aparece sólo
donde significa algo (lo activo, lo hecho, lo siguiente). Si un elemento no
comunica nada, se quita.

1.2 **Sin efectos.** Ni sombras, ni degradados, ni cristal, ni animaciones de
entrada. Separar con **línea de 1 px** o con espacio, nunca con una sombra.

1.3 **Estructura a la vista.** La rejilla y las divisiones se ven. Los bloques
son rectángulos con borde de 1 px, no tarjetas flotantes.

1.4 **Todo numerado.** Asignaturas (`A4`), sesiones (`07`), contadores
(`34/88`). Los números van en monoespaciada y con cifras tabulares.

1.4.1 **El cero delante es para los códigos, no para los contadores.** Una
sesión es `07`, nunca `7`. Un contador se escribe tal cual: `0/88`, `7/14`. Las
cifras tabulares ya mantienen la columna quieta, y `00/88` se lee como un
número de serie en vez de como una cuenta. (Aclaración tras el fallo F2 del
ciclo 1: la redacción anterior no distinguía los dos casos.)

1.4.2 El código de sesión se **muestra** como `A1 · 01`; el identificador del
dato sigue siendo `A1-01`. Son dos cosas distintas a propósito.

1.5 **Etiquetas de instrumento.** Los rótulos de sección y de campo van en
MAYÚSCULAS, monoespaciada, 11 px, con `letter-spacing` de 0.08em. El texto de
leer (pasos, descripciones) va en la tipografía de texto, a 16 px o más.

1.6 **Densidad con aire.** Información compacta y ordenada, pero con márgenes
generosos alrededor. Ancho máximo de contenido: 1120 px.

1.7 **Nada de emojis ni iconos decorativos.** Si hace falta un símbolo, es
geométrico: un cuadrado, una flecha, un signo `+`.

## 2. Tokens

Se declaran como variables CSS en `globals.css` y se exponen a Tailwind con
`@theme inline`. **Ningún color suelto en los componentes**: siempre un token.

### 2.1 Color (modo claro, el principal)

| Token | Valor | Uso |
| --- | --- | --- |
| `--paper` | `#f4f3f1` | fondo de la página |
| `--surface` | `#ffffff` | bloques y paneles |
| `--surface-sunk` | `#eceae7` | huecos, barras vacías, celdas apagadas |
| `--ink` | `#14130f` | texto principal |
| `--ink-soft` | `#6b6862` | texto secundario, etiquetas |
| `--line` | `#d6d3cd` | bordes y divisiones de 1 px |
| `--line-strong` | `#14130f` | borde del bloque enfatizado |
| `--accent` | `#ff4f00` | **el único acento**: lo activo, lo siguiente |
| `--on-accent` | `#14130f` | texto sobre el acento (tinta, no blanco: ver 2.2) |
| `--done` | `#14130f` | lo completado se marca en negro, no en verde |

2.2 **Sobre el acento se escribe en tinta, no en blanco.** `#ffffff` sobre
`#ff4f00` da 3,3:1 y no llega al 4,5:1 que exige la directriz 3.5; `#14130f`
sobre el mismo naranja da ~5,7:1. Además es más sobrio. (Lo detectó Develop en
el ciclo 1 revisando esta misma especificación.)

2.2.1 **Un acento y sólo uno.** `--accent` se reserva para: la sesión siguiente,
el elemento activo de un filtro, el foco y el botón principal. Si aparece en
más de dos sitios por pantalla, sobra en uno.

2.3 **Lo hecho se pinta en negro** (`--done`), no en verde. Lo pendiente es gris
hundido. El semáforo verde/ámbar/rojo no existe en este sistema; para el error
se usa el acento más un texto que lo explique.

2.4 **Las asignaturas no tienen cada una su color.** Se distinguen por su código
(`A1`…`TFM`) en monoespaciada, no por una paleta de ocho colores. (Esto cambia
a propósito el artifact original.)

2.5 Modo oscuro: `--paper #121210`, `--surface #1a1917`, `--surface-sunk
#222120`, `--ink #f0eeea`, `--ink-soft #9a968e`, `--line #2e2c29`,
`--line-strong #f0eeea`, acento igual. Mismo contrato, misma sobriedad.

### 2.6 Tipografía

- Texto: **Geist Sans** (ya instalada, `--font-sans`).
- Números, códigos y etiquetas: **Geist Mono** (ya instalada, `--font-mono`).
- No se añaden tipografías nuevas.

| Rol | Tamaño / peso |
| --- | --- |
| Título de pantalla | 28–32 px, 600, `tracking-tight` |
| Título de bloque | 18–20 px, 600 |
| Texto | 16 px, 400, interlineado 1.55 |
| Etiqueta (mono, mayúsculas) | 11 px, 500, `tracking-[0.08em]` |
| Cifra grande | 32–40 px, 600, mono, `tabular-nums` |

### 2.7 Geometría y espacio

- Radio de esquina: **2 px** en bloques y controles. Nada redondeado; las
  píldoras y los círculos no se usan.
- Borde: siempre **1 px** de `--line`. Las dos excepciones son señales de
  estado, no decoración: el `:focus-visible` y el resaltado `:target`, que van
  a 2 px de `--accent`.
- Espaciado en múltiplos de 4 px. Separación entre bloques: 16 o 24 px.

## 3. Componentes

3.1 **Bloque** (`.panel` del artifact): fondo `--surface`, borde 1 px, radio
2 px, relleno 20 px. Lleva arriba una etiqueta de instrumento (2.6) y debajo su
contenido. Sin sombra.

3.2 **Botón**: rectángulo de 1 px, altura mínima **44 px**, texto 14–15 px.
- Principal: fondo `--accent`, texto `--on-accent`, sin borde.
- Secundario: fondo `--surface`, borde `--line`, texto `--ink`.
- Al pulsar (`:active`) se **invierte** (fondo `--ink`, texto `--paper`): la
  respuesta al toque es el cambio de estado, no una animación.

3.3 **Filtro / conmutador**: rectángulo de 44 px de alto con borde de 1 px.
Activo = fondo `--ink`, texto `--paper`. No se usan píldoras redondeadas ni se
depende del `hover` (directriz 3.3).

3.4 **Casilla de sesión hecha**: cuadrado de **28 px** dentro de un área
tocable de **44 × 44 px**, borde 1 px, radio 2 px. Marcada = relleno `--done`
con la marca en `--paper`: en modo oscuro `--done` es claro y una marca blanca
literal desaparecería. Es la misma lógica que la tinta sobre el acento (2.2). Es el control más usado del campus: tiene que apetecer
tocarlo y acertarse con el dedo.

3.5 **Rejilla de progreso** (lo de las celdas del artifact, que se queda porque
es lo más parecido a un secuenciador): una celda por sesión, 12 × 12 px,
separación 3 px, radio 1 px. Hecha = `--done`. Pendiente = `--surface-sunk` con
borde interior. La siguiente sesión = `--accent`. Lleva `aria-label` con el
recuento, y cada celda su `title` con asignatura y título.

3.5.1 Ese `title` es un extra para ratón y **nunca** guarda información que no
esté ya visible o en el `aria-label`: en una tablet no se ve (Diseño 4.4).

3.6 **Barra de progreso**: 4 px de alto, fondo `--surface-sunk`, relleno
`--done`, sin radio. Al lado, siempre, la cifra en mono (`7/14 · 50%`).

3.7 **Marca de tipo de sesión**: rectángulo con borde de 1 px y texto mono en
mayúsculas: `APRENDER` / `PRACTICAR`. `ENTREGA` e `HITO` van con fondo `--ink`
y texto `--paper`. Sin colores de relleno.

3.8 **Tabla de datos**: divisiones de 1 px, cabecera con etiqueta de
instrumento, cifras alineadas a la derecha con `tabular-nums`.

## 4. Tablet

4.1 Se diseña a **1024 × 768 (horizontal)** y se comprueba a **768 × 1024
(vertical)**, además de 390 px y 1280 px. (Amplía la directriz 3.1.)

4.2 Los filtros **no van en una barra lateral pegajosa**: en tablet vertical
pasan a una fila horizontal desplazable, arriba, alcanzable con el pulgar.

4.3 Objetivo de toque mínimo 44 × 44 px (directriz 3.2) y **8 px de separación**
entre controles contiguos, para no fallar el toque.

4.4 Nada de `:hover` como única vía: el tooltip del artifact pasa a ser texto
visible o un desplegable que se abre al toque.

4.5 Se evita el desplazamiento horizontal de la página; sólo las filas de
filtros pueden desplazarse, y se nota que hay más (no se corta en seco).

## 5. Qué cambia respecto al artifact original

| Antes | Ahora |
| --- | --- |
| Ocho colores de asignatura | Códigos en monoespaciada, un solo acento |
| Azul `#2f4bd8` como color de marca | Negro y papel; acento naranja `#ff4f00` |
| Píldoras redondeadas, radio 12 px | Rectángulos, radio 2 px |
| Verde para lo hecho | Negro para lo hecho |
| Barra lateral de filtros pegajosa | Fila de filtros arriba en tablet vertical |
| Casillas de 20 px, tooltips al pasar el ratón | Controles de 44 px, sin `hover` |
| Space Grotesk + Inter + JetBrains Mono | Geist Sans + Geist Mono |
