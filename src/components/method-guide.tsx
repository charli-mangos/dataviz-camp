import type { ReactNode } from "react";

import { Panel } from "@/components/panel";
import { getResourcesByIds } from "@/lib/campus";

/**
 * «Cómo trabajar»: el método del campus, portado del artifact original
 * (`content/fuente/campus-dataviz-artifact.html`, función `metodo()`).
 *
 * Los textos son los del artifact, literales: no se reescriben ni se resumen
 * (directriz 4.2). Lo que cambia es la forma, no las palabras — bloques con
 * borde de 1 px en vez de tarjetas (Diseño 3.1) y una columna estrecha para
 * que la línea se lea sin perderse.
 */
export type MethodGuideProps = {
  /** URL de la guía del campus, de donde sale la rúbrica. */
  guideUrl: string;
};

type MethodSectionProps = {
  /** Título del bloque: va como `h2`, debajo del `h1` de la pantalla. */
  title: string;
  id: string;
  children: ReactNode;
};

const LINK =
  "inline-flex min-h-11 items-center gap-1 text-link underline underline-offset-4 active:bg-ink active:text-paper";

const CODE = "rounded-block border border-line bg-surface-sunk px-1 font-mono";

/*
 * El bloque de código se desplaza a sangre hasta el borde del bloque que lo
 * contiene: el `-mx-5` se come el relleno de 20 px del `Panel` y el `px-5` se
 * lo devuelve al texto, así que el código arranca alineado con los párrafos
 * pero, cuando la línea no cabe, se corta a media letra contra el borde en vez
 * de acabar limpio dentro de un recuadro (Diseño 4.5). Es la misma solución
 * que la navegación y las barras de filtro, y sin degradados (Diseño 1.2).
 *
 * Por eso lleva línea sólo arriba y abajo: los lados coinciden con el borde
 * del bloque, que ya está ahí.
 */
const BLOCK =
  "-mx-5 overflow-x-auto border-y border-line bg-surface-sunk px-5 py-3 font-mono";

function MethodSection({ title, id, children }: MethodSectionProps) {
  return (
    <Panel labelledBy={id}>
      <h2 id={id} className="font-serif text-xl font-semibold tracking-tight">
        {title}
      </h2>

      {children}
    </Panel>
  );
}

export function MethodGuide({ guideUrl }: MethodGuideProps) {
  // La comunidad a la que remite «Si te atascas» es un recurso del temario.
  const [society] = getResourcesByIds(["dvs"]);

  return (
    <div className="flex max-w-[68ch] flex-col gap-6">
      <MethodSection id="cuaderno" title="1. El cuaderno del campus">
        <p>
          Un único archivo donde apuntas lo que aprendes en cada sesión de tipo{" "}
          <b>Aprender</b>. Puede ser <code className={CODE}>notas.md</code> dentro de
          tu repo, una página de Notion u Obsidian. Lo importante es que sea uno solo
          y que puedas buscar en él.
        </p>

        <p>Por cada sesión, una entrada con esta plantilla:</p>

        <pre className={BLOCK}>{`## A1·01 · Codificación, ejes y color
Fecha: 14/11/2026

Ideas clave (3):
1. En barras el eje empieza en cero: la longitud es el valor.
2. Color secuencial para cantidades, divergente si hay un punto medio.
3. Si hay más de 6 categorías, el color deja de servir: etiqueta.

Quiero probar: ...
Dudas: ...
Enlaces útiles: ...`}</pre>

        <p>
          <b>Qué cuenta como «idea»:</b> algo que cambiaría cómo haces un gráfico,
          escrito como regla que puedas aplicar. «El capítulo habla del color» no es
          una idea; «Uso gris para el contexto y un solo color para lo que quiero
          destacar» sí.
        </p>
      </MethodSection>

      <MethodSection id="repo" title="2. El repo del campus">
        <p>
          Un repositorio público en GitHub, por ejemplo{" "}
          <code className={CODE}>master-dataviz</code>, con una carpeta por
          asignatura. Las sesiones de tipo <b>Practicar</b> terminan siempre con algo
          guardado aquí, aunque esté a medias.
        </p>

        <pre className={BLOCK}>{`master-dataviz/
├─ notas.md
├─ diario-visual.md
├─ a1-fundamentos/
├─ a2-analisis/
├─ a3-mapas/
├─ a4-web/
├─ a5-interactivos/
├─ a6-dashboards/
├─ a7-narrativa/
└─ tfm/`}</pre>

        <p>
          Cada carpeta con un <code className={CODE}>README.md</code> corto: qué hay,
          de dónde salen los datos y cómo reproducirlo.
        </p>
      </MethodSection>

      <MethodSection id="diario" title="3. El diario visual">
        <p>
          Al final de las sesiones de práctica, 15 minutos para guardar 2 piezas
          profesionales que te gusten (de The Pudding, Reuters Graphics, El Orden
          Mundial, el FT...).
        </p>

        <p>
          En <code className={CODE}>diario-visual.md</code>: captura o enlace y una
          línea sobre por qué funciona. Ejemplo: «Usa un único color de acento y el
          resto en gris: se ve la historia sin leer la leyenda».
        </p>

        <p>
          Al acabar el campus tendrás un archivo de referencias propio para
          inspirarte.
        </p>
      </MethodSection>

      <MethodSection id="publicar" title="4. Publicar las entregas">
        <p>
          Las sesiones marcadas como <b>Entrega</b> se publican en una sección de
          visualización de tu web personal. Cada entrada lleva:
        </p>

        <ol className="flex list-decimal flex-col gap-1 pl-5">
          <li>Imagen principal.</li>
          <li>La pregunta que responde, en una frase.</li>
          <li>Herramientas usadas.</li>
          <li>Enlaces al repo y, si existe, a la versión interactiva.</li>
          <li>Dos o tres líneas sobre qué aprendiste.</li>
        </ol>

        <p>
          Además, compártela en LinkedIn. Para revisarla antes, usa la rúbrica de la{" "}
          <a href={guideUrl} target="_blank" rel="noopener" className={LINK}>
            guía del campus
            <span aria-hidden="true">↗</span>
          </a>
          .
        </p>
      </MethodSection>

      <MethodSection id="sesion" title="Cómo es una sesión">
        <ul className="flex list-disc flex-col gap-1 pl-5">
          <li>
            Dura unas <b>2,5 h</b>, pero no hay reloj: si se alarga, continúa en la
            siguiente vez.
          </li>
          <li>
            <b>Aprender</b>: leer o hacer un cursillo y tomar notas en el cuaderno.
          </li>
          <li>
            <b>Practicar</b>: hacer algo y guardarlo en el repo.
          </li>
          <li>Márcala como hecha solo cuando tengas lo de «Al terminar tendrás».</li>
          <li>Si la dejas a medias, apunta en el cuaderno dónde te quedaste.</li>
        </ul>
      </MethodSection>

      <MethodSection id="atascos" title="Si te atascas">
        <ul className="flex list-disc flex-col gap-1 pl-5">
          <li>Lee el mensaje de error entero y búscalo tal cual.</li>
          <li>
            Busca un ejemplo que funcione (documentación, Observable, GitHub) y
            adáptalo poco a poco.
          </li>
          <li>
            Pregunta en la comunidad de la{" "}
            {society === undefined ? (
              "Data Visualization Society"
            ) : (
              <a href={society.url} target="_blank" rel="noopener" className={LINK}>
                Data Visualization Society
                <span aria-hidden="true">↗</span>
              </a>
            )}{" "}
            o pídeme ayuda con la sesión concreta.
          </li>
          <li>
            Si llevas más de una sesión bloqueado en lo mismo, sigue con la siguiente
            y vuelve después.
          </li>
        </ul>
      </MethodSection>
    </div>
  );
}
