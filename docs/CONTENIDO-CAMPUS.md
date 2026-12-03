# Contenido del campus — fuente de verdad

El temario **no se inventa** (directriz 4.2). Todo el contenido sale del
artifact de Claude **«Campus Dataviz»**
(`claude.ai/artifact/VhRegQR9dHh5LMT4qGfQvP`), que ya tenía el campus medio
hecho como HTML de un solo fichero.

Ese contenido está extraído y versionado en este repositorio:

| Fichero | Qué es |
| --- | --- |
| `content/campus.json` | **Los datos del campus**, normalizados. Lo que consume la app. |
| `content/fuente/campus-dataviz-artifact.html` | El artifact original, tal cual. Referencia para textos y diseño. |
| `content/fuente/datos-extraidos.js` | El trozo de `<script>` del artifact con los datos en bruto. |
| `content/fuente/convert.mjs` | El script que convirtió ese trozo en `campus.json`. |

La extracción fue **mecánica**, no reescrita a mano: ningún texto se ha
cambiado, resumido ni inventado.

### Una excepción, autorizada por Carlos

La palabra **«máster» se sustituye por «el campus»** en todos los textos
visibles, incluidos los portados literalmente del artifact («el cuaderno del
máster» → «el cuaderno del campus»). Es una decisión de marca del dueño del
contenido, tomada el 03-12-2026, y es la **única** licencia sobre la
literalidad que exige la directriz 4.2. No autoriza ninguna otra reescritura:
el resto de los textos siguen siendo literales.

La marca pasa a ser **`dataViz`** (ver `docs/DISENO.md` 2.5.1).

## Qué hay dentro

- **8 asignaturas**: A1–A7 más el TFM.
- **88 sesiones** de unas 2,5 h, alternando `learn` (Aprender) y `do` (Practicar).
- **62 recursos** externos (lecturas, cursos, herramientas, datos, comunidad),
  casi todos gratuitos.
- **8 entregas** (una por asignatura) y **5 hitos** dentro del TFM.

| Asignatura | Nombre | Sesiones | Entrega |
| --- | --- | --- | --- |
| A1 | Fundamentos de visualización | 8 | 5 gráficos rehechos |
| A2 | Análisis de datos moderno | 12 | P1 · Informe reproducible |
| A3 | Cartografía y geodatos | 10 | P2 · Mapa editorial de Murcia |
| A4 | Visualización web | 14 | P3 · Mercado de la piedra natural |
| A5 | Interactividad avanzada | 12 | P4 · Scrollytelling |
| A6 | Dashboards y BI | 10 | P5 · Comparativa de dashboards |
| A7 | Narrativa de datos | 4 | Anteproyecto del TFM |
| TFM | Trabajo Fin de Máster | 18 | TFM entregado |

## Modelo de datos

```ts
type Subject = {
  id: string;          // "A1" … "A7", "TFM"
  name: string;
  description: string;
  deliverable: string; // la entrega de la asignatura
};

type Resource = {
  id: string;          // "wilke", "duckdb", …
  subjectId: string;
  name: string;
  url: string;
  cost: "gratis" | "barato" | "pago";
  kind: "lectura" | "curso" | "herramienta" | "datos" | "comunidad";
};

type Session = {
  id: string;          // "A1-01" … "TFM-18"
  subjectId: string;
  number: number;      // posición dentro de la asignatura
  type: "learn" | "do";
  title: string;
  steps: string[];     // qué hacer, en orden
  resourceIds: string[];
  activityCode: string | null; // código de actividad de la guía, p. ej. "A1.2"
  flag: "ent" | "hito" | null; // entrega / hito
  outcome: string | null;      // "Al terminar tendrás…"
};
```

Invariantes comprobadas en la extracción (y que los tests deben mantener):

- `Session.id` es único.
- Todo `resourceIds` apunta a un `Resource` existente: 0 huérfanos.
- Cada asignatura tiene al menos una sesión con `flag: "ent"`.

## Qué parte es contenido y qué parte es base de datos

- **`content/campus.json` es estático** y vive en el repo: no cambia según el
  usuario, así que no tiene por qué estar en una base de datos. Ventaja añadida:
  si el proyecto de Supabase se pausa (plan Free), el campus sigue navegable.
- **En Supabase va sólo lo que es de cada persona**: la cuenta y qué sesiones
  tiene marcadas como hechas.

## Las cuatro vistas del artifact original

Hay que portarlas, no reinventarlas:

1. **Inicio** — expediente: sesiones hechas sobre el total, horas pendientes
   aproximadas, entregas conseguidas, una rejilla de celdas con el progreso
   coloreada por asignatura, la tarjeta de «Tu siguiente sesión» y las ocho
   tarjetas de asignatura con su barra de progreso.
2. **Sesiones** — listado agrupado por asignatura, con buscador y filtros
   (asignatura, tipo, estado, sólo entregas), casilla para marcar cada sesión y
   un desplegable con los pasos, los recursos y el «Al terminar tendrás».
3. **Recursos** — biblioteca de los 62 recursos con filtros por asignatura,
   tipo y coste, y cuántas sesiones usan cada uno.
4. **Cómo trabajar** — el método: el cuaderno, el repo, el diario visual, cómo
   publicar las entregas, cómo es una sesión y qué hacer si te atascas. Los
   textos están en el HTML original.

## Decisiones de adaptación (pendientes de confirmar con Carlos)

- El artifact guarda el progreso en `localStorage` con la clave `campus-dv-v1`.
  En la app irá en Supabase, ligado a la cuenta. Conviene **importar el progreso
  antiguo** si existe.
- El artifact enlaza a una «Guía del máster», que es **otro artifact**
  (`claude.ai/artifact/VXEuWowefJXB9ZacBtfkuB`). Por ahora se mantiene como
  enlace externo.
- El artifact está pensado para ratón y escritorio (filtros en barra lateral
  pegajosa, casillas de 20 px). En el campus nuevo manda la tablet: controles de
  44 px como mínimo y filtros alcanzables con el pulgar (directrices 3.1–3.3).
