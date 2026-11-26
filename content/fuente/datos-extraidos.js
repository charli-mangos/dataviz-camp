const GUIDE="https://claude.ai/artifact/VXEuWowefJXB9ZacBtfkuB";
const SUBJ=[
 {id:"A1",name:"Fundamentos de visualización",d:"Elegir el gráfico, color, escala y anotación con intención.",ent:"5 gráficos rehechos"},
 {id:"A2",name:"Análisis de datos moderno",d:"SQL con DuckDB, Polars, estadística e informes en Quarto.",ent:"P1 · Informe reproducible"},
 {id:"A3",name:"Cartografía y geodatos",d:"GeoPandas, clasificación, proyecciones, QGIS e Illustrator.",ent:"P2 · Mapa editorial de Murcia"},
 {id:"A4",name:"Visualización web",d:"Svelte, D3 y Observable Plot, responsive y accesible.",ent:"P3 · Mercado de la piedra natural"},
 {id:"A5",name:"Interactividad avanzada",d:"Mapas web, canvas y WebGL, scrollytelling.",ent:"P4 · Scrollytelling"},
 {id:"A6",name:"Dashboards y BI",d:"Power Query, modelo en estrella, DAX y dashboards con código.",ent:"P5 · Comparativa de dashboards"},
 {id:"A7",name:"Narrativa de datos",d:"Encontrar la historia y plantear el proyecto final.",ent:"Anteproyecto del TFM"},
 {id:"TFM",name:"Trabajo Fin de Máster",d:"Pieza interactiva basada en un análisis propio, publicada y defendida.",ent:"TFM entregado"}
];
const KIND={lectura:"Lectura",curso:"Curso",herramienta:"Herramienta",datos:"Datos",comunidad:"Comunidad"};
const R={};
function r(id,s,n,u,c,k){R[id]={id,s,n,u,c,k}}
r("wilke","A1","Fundamentals of Data Visualization, Claus Wilke","https://clauswilke.com/dataviz/","gratis","lectura");
r("dwblog","A1","Blog de Datawrapper","https://blog.datawrapper.de/","gratis","lectura");
r("cairo","A1","How Charts Lie, Alberto Cairo","https://www.albertocairo.com/","barato","lectura");
r("dwacad","A1","Datawrapper Academy","https://academy.datawrapper.de/","gratis","curso");
r("ftvv","A1","Visual Vocabulary del Financial Times","https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary","gratis","herramienta");
r("dw","A1","Datawrapper","https://www.datawrapper.de/","gratis","herramienta");
r("mc30","A1","#30DayMapChallenge","https://30daymapchallenge.com/","gratis","comunidad");
r("ine","A2","INE","https://www.ine.es/","gratis","datos");
r("eurostat","A2","Eurostat","https://ec.europa.eu/eurostat/data/database","gratis","datos");
r("sqlbolt","A2","SQLBolt","https://sqlbolt.com/","gratis","curso");
r("kaggle","A2","Kaggle Learn (SQL y pandas)","https://www.kaggle.com/learn","gratis","curso");
r("duckdb","A2","Documentación de DuckDB","https://duckdb.org/docs/","gratis","herramienta");
r("polars","A2","Guía de usuario de Polars","https://docs.pola.rs/","gratis","herramienta");
r("mckinney","A2","Python for Data Analysis, Wes McKinney","https://wesmckinney.com/book/","gratis","lectura");
r("openintro","A2","OpenIntro Statistics","https://www.openintro.org/book/os/","gratis","lectura");
r("seeing","A2","Seeing Theory","https://seeing-theory.brown.edu/","gratis","curso");
r("quarto","A2","Quarto: Get Started","https://quarto.org/docs/get-started/","gratis","herramienta");
r("altair","A2","Altair","https://altair-viz.github.io/","gratis","herramienta");
r("gds","A3","Geographic Data Science with Python","https://geographicdata.science/book/intro.html","gratis","lectura");
r("axis","A3","Cartography Guide, Axis Maps","https://www.axismaps.com/guide","gratis","lectura");
r("geopandas","A3","Documentación de GeoPandas","https://geopandas.org/","gratis","herramienta");
r("st","A3","Introduction to QGIS, Spatial Thoughts","https://spatialthoughts.com/courses/introduction-to-qgis","gratis","curso");
r("pw","A3","Projection Wizard","https://projectionwizard.org/","gratis","herramienta");
r("dom","A3","Storytelling with Data in Illustrator (Domestika)","https://www.domestika.org/en/courses/3601-information-design-storytelling-with-data-in-illustrator","barato","curso");
r("qgisexp","A3","Exportar composiciones desde QGIS","https://docs.qgis.org/latest/es/docs/user_manual/print_composer/create_output.html","gratis","lectura");
r("cnig","A3","Centro de Descargas del CNIG","https://centrodedescargas.cnig.es/","gratis","datos");
r("crem","A3","CREM / Econet","https://econet.carm.es/","gratis","datos");
r("ne","A3","Natural Earth","https://www.naturalearthdata.com/","gratis","datos");
r("svelte","A4","Tutorial oficial de Svelte","https://svelte.dev/tutorial","gratis","curso");
r("plot","A4","Observable Plot","https://observablehq.com/plot/","gratis","herramienta");
r("watt","A4","How to learn D3.js, Amelia Wattenberger","https://wattenberger.com/blog/d3","gratis","lectura");
r("d3","A4","Documentación de D3","https://d3js.org/getting-started","gratis","lectura");
r("chartab","A4","Chartability (accesibilidad)","https://chartability.fizz.studio/","gratis","lectura");
r("beeswarm","A4","Beeswarm con Svelte y D3 (Newline)","https://newline.co/courses/building-a-beeswarm-chart-with-svelte-and-d3","gratis","curso");
r("fcc","A4","Curso Svelte + D3 (freeCodeCamp)","https://www.freecodecamp.org/news/learn-interactive-data-visualization-with-svelte-and-d3/","gratis","curso");
r("d3geo","A4","d3-geo","https://d3js.org/d3-geo","gratis","herramienta");
r("mapshaper","A4","Mapshaper","https://mapshaper.org/","gratis","herramienta");
r("topojson","A4","TopoJSON","https://github.com/topojson/topojson","gratis","herramienta");
r("obsgal","A4","Galería de D3 en Observable","https://observablehq.com/@d3/gallery","gratis","lectura");
r("layercake","A4","LayerCake","https://layercake.graphics/","gratis","herramienta");
r("comtrade","A4","UN Comtrade","https://comtradeplus.un.org/","gratis","datos");
r("newline","A4","Better Data Visualizations with Svelte (plan B)","https://newline.co/courses/better-data-visualizations-with-svelte","pago","curso");
r("knight","A5","Hands-On Mapmaking for Journalism (Knight Center)","https://journalismcourses.org/pt-br/?p=57184","gratis","curso");
r("maplibre","A5","MapLibre GL JS","https://maplibre.org/maplibre-gl-js/docs/","gratis","herramienta");
r("protomaps","A5","Protomaps","https://docs.protomaps.com/","gratis","herramienta");
r("canvas","A5","Tutorial de Canvas (MDN)","https://developer.mozilla.org/es/docs/Web/API/Canvas_API/Tutorial","gratis","lectura");
r("deck","A5","deck.gl","https://deck.gl/docs","gratis","herramienta");
r("scrollama","A5","Scrollama","https://github.com/russellsamora/scrollama","gratis","herramienta");
r("pudstart","A5","Plantilla Svelte de The Pudding","https://github.com/the-pudding/svelte-starter","gratis","herramienta");
r("pudding","A5","The Pudding","https://pudding.cool/","gratis","lectura");
r("renfe","A5","Datos abiertos de Renfe (GTFS)","https://data.renfe.com/","gratis","datos");
r("marmenor","A5","Canal Mar Menor","https://canalmarmenor.carm.es/","gratis","datos");
r("mslearn","A6","Power BI en Microsoft Learn","https://learn.microsoft.com/es-es/training/powerplatform/power-bi","gratis","curso");
r("dax","A6","DAX Guide (SQLBI)","https://dax.guide/","gratis","lectura");
r("ddp","A6","Dashboard Design Patterns","https://dashboarddesignpatterns.github.io/","gratis","lectura");
r("obsfw","A6","Observable Framework","https://observablehq.com/framework/","gratis","herramienta");
r("pl300","A6","Guía de estudio del PL-300","https://learn.microsoft.com/es-es/credentials/certifications/resources/study-guides/pl-300","gratis","lectura");
r("bde","A6","Banco de España (estadísticas)","https://www.bde.es/","gratis","datos");
r("djh","A7","The Data Journalism Handbook","https://datajournalism.com/read/handbook/one","gratis","lectura");
r("kcfree","A7","Data Journalism and Visualization with Free Tools","https://www.classcentral.com/course/independent-data-journalism-and-visualization-with-free-tools-17192","gratis","curso");
r("dvs","TFM","Data Visualization Society","https://www.datavisualizationsociety.org/","gratis","comunidad");
r("tidy","TFM","#TidyTuesday","https://github.com/rfordatascience/tidytuesday","gratis","comunidad");

const SESS=[];
function add(s,list){list.forEach((x,i)=>{const [t,title,steps,res,act,flag,out]=x;SESS.push({id:s+"-"+String(i+1).padStart(2,"0"),s,n:i+1,t,title,steps,res,act:act||"",flag:flag||"",out:out||""})})}
const L="learn",P="do";
add("A1",[
 [L,"Codificación, ejes y color",["Lee en Wilke el capítulo 2 (cómo se traducen los datos a posición, color o tamaño), el 3 (ejes y escalas) y el 4 (escalas de color). Calcula unos 90 minutos.","Fíjate en los ejemplos marcados como «bad» o «ugly»: son los errores que más verás en prensa.","Abre tu cuaderno y escribe 3 ideas en forma de regla que puedas aplicar. Ejemplo: «En un gráfico de barras el eje empieza en cero, porque la longitud de la barra es el valor»."],["wilke"],"","","3 reglas propias en el cuaderno y claridad sobre cuándo usar una escala de color secuencial, divergente o categórica."],
 [P,"Primeros gráficos en Datawrapper",["Crea una cuenta gratuita en Datawrapper.","En Datawrapper Academy sigue los tutoriales de gráfico de barras, de líneas y de mapa coroplético con sus datos de ejemplo.","Mira el tema del día del #30DayMapChallenge, haz un mapa sencillo y publícalo con el hashtag en LinkedIn o Bluesky."],["dwacad","dw","mc30"],"A1.3","","3 gráficos de práctica en tu cuenta y tu primer mapa publicado."],
 [L,"Principios de diseño",["Lee en Wilke los capítulos 17-20: tinta proporcional, solapamiento de puntos, uso del color con criterio y redundancia.","Descarga el póster del Visual Vocabulary del FT y tenlo a mano: es la chuleta de «qué gráfico para qué pregunta».","En el cuaderno, escribe 3 reglas nuevas y una lista de 5 tipos de pregunta (cambio en el tiempo, ranking, parte de un todo, distribución, relación) con el gráfico que usarías en cada una."],["wilke","ftvv"],"","","Tu propia chuleta de «qué gráfico para qué pregunta»."],
 [P,"Vocabulario visual",["En el INE busca una tabla con categorías y años, por ejemplo la tasa de paro por comunidad autónoma en los últimos 10 años, y descárgala en CSV.","Haz con esos datos 6 gráficos distintos en Datawrapper: barras, líneas, barras apiladas, mapa, tabla con barras y uno a tu elección.","Escribe una pregunta concreta, elige el gráfico que mejor la responde y justifícalo en 150 palabras en el cuaderno."],["ine","dw"],"A1.1","","6 versiones del mismo dato y un texto corto que defiende la mejor."],
 [L,"Color y anotación",["Lee en Wilke los capítulos 21-23: varios paneles, títulos y leyendas, y equilibrio entre datos y contexto.","En el blog de Datawrapper lee 3 artículos: uno sobre elegir colores, uno sobre títulos o anotaciones y uno a tu elección.","Con todo lo leído hasta ahora, escribe en el cuaderno tu checklist de 8-10 puntos para revisar un gráfico antes de publicarlo."],["wilke","dwblog"],"","","Tu checklist de revisión, que usarás en todos los makeovers."],
 [P,"Makeovers 1-3",["Recopila 5 gráficos mejorables de prensa española o informes de empresa: haz captura y guarda el enlace a la fuente.","Para los 3 primeros: consigue o reconstruye los datos, pásales tu checklist y rehazlos en Datawrapper.","Anota en el cuaderno, por cada gráfico, qué fallaba, qué has cambiado y por qué."],["dw"],"A1.2","","3 parejas antes/después con su explicación."],
 [L,"Gráficos que engañan",["Lee 2-3 capítulos de How Charts Lie; los de escalas manipuladas y datos insuficientes son los más útiles. Si no tienes el libro, repasa Wilke capítulos 2-4 y 17.","Busca en prensa un ejemplo real de cada trampa que hayas leído.","Añade esas trampas a tu checklist."],["cairo","wilke"],"","","Checklist ampliada y una colección de ejemplos reales de gráficos engañosos."],
 [P,"Makeovers 4-5 y entrega",["Rehaz los gráficos 4 y 5 con el mismo método.","Crea la entrada de la entrega en tu web: título, una frase de introducción y los 5 antes/después, cada uno con 2-3 líneas de explicación.","Autoevalúate con la rúbrica de la guía y apunta qué mejorarías."],["dw"],"A1.2","ent","Entrega A1 publicada en tu web."]
]);
add("A2",[
 [L,"SQL desde cero",["Haz las lecciones de SQLBolt: SELECT, WHERE, ORDER BY, JOIN y GROUP BY. Se hacen en el navegador.","Si ya dominas SQL, haz solo las últimas lecciones como repaso y lee la introducción de DuckDB.","Escribe en el cuaderno una chuleta con la estructura SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY y un ejemplo de cada parte."],["sqlbolt"],"","","Soltura con consultas básicas y una chuleta propia."],
 [P,"Primeras consultas en DuckDB",["Instala DuckDB con pip install duckdb, o descarga su ejecutable de línea de comandos.","Descarga un CSV grande del INE o de Eurostat (por ejemplo, población por municipio y año) y consúltalo directamente con SELECT * FROM 'archivo.csv', sin importarlo antes.","Escribe 10 consultas que respondan preguntas reales (¿qué 10 municipios crecieron más?, ¿cuál es la media por provincia?) y guárdalas en a2-analisis/consultas.sql con un comentario cada una."],["duckdb","ine","eurostat"],"A2.1","","10 consultas comentadas en el repo."],
 [L,"SQL avanzado",["En Kaggle Learn haz el curso Advanced SQL: uniones complejas y funciones de ventana.","En la documentación de DuckDB lee las páginas de funciones de ventana (Window Functions) y de lectura de Parquet.","Explica en el cuaderno, con tus palabras y un ejemplo, qué hace OVER (PARTITION BY … ORDER BY …)."],["kaggle","duckdb"],"","","Entender las funciones de ventana, lo que más diferencia a un analista."],
 [P,"Las 25 consultas",["Amplía tu archivo hasta 25 consultas.","Incluye al menos 5 con funciones de ventana: ranking por provincia, variación respecto al año anterior (LAG), media móvil, porcentaje sobre el total y acumulado.","Exporta un resultado a Parquet y compara su tamaño con el CSV original."],["duckdb"],"A2.1","","25 consultas comentadas: una prueba pública de tu nivel de SQL."],
 [L,"Limpieza de datos",["Lee en Python for Data Analysis los capítulos 5-7: pandas básico, carga de datos y limpieza.","Lee en la guía de Polars las secciones Getting started, Expressions y Lazy API.","Haz en el cuaderno una tabla de equivalencias pandas ↔ Polars con las 8 operaciones que más vayas a usar."],["mckinney","polars"],"","","Saber limpiar datos con las dos librerías y entender por qué Polars es más rápido."],
 [P,"Limpieza con Polars",["Elige un conjunto de datos sucio de verdad: nulos, fechas como texto, nombres de municipio escritos de varias formas. En datos.gob.es hay muchos.","Crea a2-analisis/limpieza.ipynb y límpialo paso a paso con Polars: una celda por paso y una línea que explique qué arregla.","Guarda el resultado limpio en Parquet."],["polars"],"A2.2","","Un notebook de limpieza documentado y datos limpios para la siguiente práctica."],
 [L,"Agregar y graficar rápido",["Lee en Python for Data Analysis los capítulos 8-10: unir tablas, agrupar y agregar.","Haz en Altair los tutoriales Getting Started y Basic Statistical Visualization."],["mckinney","altair"],"","","Saber pasar de una tabla agregada a un gráfico en tres líneas de código."],
 [P,"Notebook exploratorio",["Con tus datos limpios, crea a2-analisis/exploracion.ipynb.","Haz 10-15 gráficos rápidos en Altair sin pulirlos: distribuciones, evolución temporal, comparaciones entre grupos y relaciones entre dos variables.","Debajo de cada gráfico escribe una línea: qué parece decir y si podría ser ruido (pocos datos, valores atípicos, efecto del tamaño)."],["altair"],"A2.2","","Una exploración con 2-3 posibles historias anotadas."],
 [L,"Estadística útil",["Lee en OpenIntro el capítulo 1 (datos), el 2 (resumir datos) y las partes de distribución normal e intervalos de confianza de los capítulos 4 y 5.","Haz en Seeing Theory los capítulos Basic Probability y Frequentist Inference.","Explica en el cuaderno, con un ejemplo de tus datos, qué es un intervalo de confianza."],["openintro","seeing"],"","","Saber cuándo una diferencia es real y cuándo puede ser azar."],
 [P,"Incertidumbre visible",["Elige una comparación de tu exploración, por ejemplo entre dos grupos.","Muéstrala de tres formas en Altair: solo la media, la distribución completa (puntos o histograma) y la media con su intervalo de confianza.","Escribe un párrafo: qué concluiría un lector con cada versión y cuál es la más honesta."],["altair"],"A2.3","","Un mini ensayo visual sobre incertidumbre, muy útil para el portfolio."],
 [L,"Informes reproducibles",["Instala Quarto y sigue Get Started con Python (Jupyter o VS Code).","Aprende a renderizar a HTML y a publicar en GitHub Pages (sección Publishing de Quarto).","Lee el capítulo 8 de OpenIntro (regresión lineal) por si tu informe la necesita."],["quarto","openintro"],"","","Un primer documento de Quarto renderizado."],
 [P,"P1 · Informe reproducible",["Elige una pregunta con datos del INE, por ejemplo: ¿en qué provincias ha subido más la vivienda que los salarios?","Escribe el informe en Quarto: pregunta, datos y fuentes, limpieza con DuckDB o Polars, 4-6 gráficos, conclusiones y limitaciones.","Publícalo en GitHub Pages y crea la entrada en tu web con enlaces al informe y al repo."],["quarto","ine"],"A2.4","ent","Entrega P1: tu primer análisis reproducible público."]
]);
add("A3",[
 [L,"Pensar en geográfico",["Lee los capítulos 1-3 de Geographic Data Science with Python. Puedes saltarte el código que no te interese.","En la documentación de GeoPandas haz Introduction to GeoPandas: leer archivos, sistemas de coordenadas y uniones.","Apunta en el cuaderno la diferencia entre un sistema de coordenadas geográfico (EPSG:4326) y uno proyectado (EPSG:25830, el habitual en España)."],["gds","geopandas"],"","","Saber cargar, reproyectar y unir datos geográficos."],
 [P,"Primer coroplético en Python",["Descarga en el CNIG las líneas límite municipales y quédate con la Región de Murcia.","Descarga del CREM una variable por municipio (población o renta) y únela a los municipios por código INE.","Haz un primer mapa con GeoPandas (.plot o .explore) en a3-mapas/murcia.ipynb."],["cnig","crem","geopandas"],"A3.1","","Los 45 municipios con datos unidos y un primer mapa."],
 [L,"Clasificación, color y proyección",["Lee en Axis Maps las secciones de clasificación de datos, color y mapas de coropletas.","Abre Projection Wizard, marca España y luego el mundo, y anota qué proyecciones te recomienda en cada caso y por qué."],["axis","pw"],"","","Criterio para elegir clasificación, paleta y proyección."],
 [P,"Tres clasificaciones",["Haz el mismo mapa con tres clasificaciones usando la librería mapclassify: cuantiles, cortes naturales (Jenks) e intervalos elegidos por ti.","Ponlos uno al lado del otro en una sola figura.","Escribe 150 palabras: qué historia cuenta cada uno y cuál es la más honesta para tu variable."],["geopandas"],"A3.1","","Una comparación que demuestra criterio cartográfico."],
 [L,"QGIS para componer",["Del curso de Spatial Thoughts haz solo los módulos de simbología, etiquetas y composición de impresión (Print Layout).","Carga tu capa de Murcia en QGIS y prueba la simbología graduada."],["st"],"","","Saber componer un mapa listo para exportar."],
 [P,"Composición en QGIS",["Crea en QGIS una composición con tu mapa, título, leyenda, escala, fuente y un minimapa de situación de España hecho con Natural Earth.","Cuida la jerarquía: lo importante destaca y el contexto va en gris.","Exporta a PNG y a SVG."],["st","ne"],"A3.2","","Un mapa completo y correcto, listo para pulir."],
 [L,"Diseño editorial",["Compra el curso de Domestika de Valentina D'Efilippo; espera a una oferta, suele bajar a 10-15 €.","Haz el curso entero (unas 3,5 h). Si no te da en una sesión, termínalo en la siguiente.","Apunta en el cuaderno su proceso de diseño paso a paso."],["dom"],"","","Un proceso de diseño de información y soltura en Illustrator."],
 [P,"Kit de estilo",["Crea en Illustrator kit-estilo.ai con: paleta (5-6 colores y grises), 2 tipografías, estilos de párrafo (título, entradilla, etiqueta, fuente) y dos mesas de trabajo, web horizontal y redes 4:5.","Abre en Illustrator el SVG de tu mapa de QGIS, ordena las capas y aplícale tu kit."],["qgisexp"],"A3.3","","Un kit de estilo que dará coherencia a todo tu portfolio."],
 [L,"Del SIG a la página",["Lee en el manual de QGIS cómo exportar composiciones a SVG y PDF manteniendo las capas.","Revisa tus mapas con la rúbrica de la guía y apunta 3 mejoras concretas."],["qgisexp"],"","","Una lista de mejoras para P2."],
 [P,"P2 · Mapa editorial de Murcia",["Elige un ángulo: agua y trasvase, regadío y exportación, o Mar Menor.","Haz el mapa principal y 2-3 minimapas o gráficos de apoyo, con titular, entradilla, anotaciones y fuente, usando tu kit.","Saca una versión para redes en 4:5 y publica la entrega en tu web."],["cnig","crem"],"A3.4","ent","Entrega P2: tu primer mapa de calidad editorial."]
]);
add("A4",[
 [L,"Svelte desde cero",["Haz la primera parte del tutorial oficial de Svelte: introducción, reactividad, props, lógica (if, each) y eventos.","Crea un proyecto con npx sv create a4-web y comprueba que arranca."],["svelte"],"","","Un proyecto Svelte funcionando en tu ordenador."],
 [P,"Barras a mano",["Crea BarChart.svelte: un gráfico de barras en SVG a partir de un array, calculando a mano posiciones y alturas.","Añade ejes y etiquetas, también a mano.","Apunta qué te ha costado más: eso es lo que D3 te resuelve."],["svelte"],"A4.1","","Entender qué hay debajo de cualquier librería de gráficos."],
 [L,"Observable Plot",["Lee en la documentación de Plot: What is Plot?, Getting started, Marks, Scales y Facets.","Prueba los ejemplos en un notebook de Observable (gratis) cambiando parámetros."],["plot"],"","","Hacer cualquier gráfico estándar en JavaScript en minutos."],
 [P,"Prototipos en Plot",["Rehaz 5 gráficos de tu informe P1 con Observable Plot, en un notebook o dentro de tu proyecto Svelte.","Añade a uno de ellos facetas (varios gráficos pequeños con la misma escala)."],["plot"],"A4.2","","5 prototipos que podrás convertir en piezas a medida."],
 [L,"La parte de D3 que importa",["Lee la guía de Amelia Wattenberger: qué módulos de D3 usar con un framework y cuáles ignorar.","Lee en la documentación de D3 las escalas (linear, band, time) y las formas (line, area).","Lee los principios de Chartability y guarda su lista de comprobación."],["watt","d3","chartab"],"","","Usar D3 para los cálculos y dejar que Svelte pinte."],
 [P,"Scatterplot interactivo",["Crea Scatter.svelte con escalas de D3, ejes, puntos y un tooltip al pasar el ratón.","Hazlo responsive para que se adapte al ancho del contenedor (bind:clientWidth).","Revísalo con la lista de Chartability y corrige al menos 3 cosas: contraste, texto alternativo o uso con teclado."],["d3","chartab"],"A4.3","","Tu primer gráfico interactivo de nivel profesional."],
 [L,"Interacción y beeswarm",["Tutorial de Svelte: transiciones, animaciones y stores.","Haz el mini curso gratuito de beeswarm de Newline."],["svelte","beeswarm"],"","","Saber animar y usar simulaciones de fuerzas."],
 [P,"Beeswarm",["Haz un beeswarm con datos propios, por ejemplo los municipios de España según su renta.","Añade tooltip y una transición al cambiar de variable."],["beeswarm"],"A4.4","","Un gráfico vistoso para el portfolio."],
 [L,"Mapas en SVG",["Lee la documentación de d3-geo: proyecciones y geoPath.","Sube tu archivo de Murcia a Mapshaper, simplifícalo al 10-20 % y expórtalo a TopoJSON.","Apunta cuánto pesaba antes y después."],["d3geo","mapshaper","topojson"],"","","Geometrías ligeras listas para la web."],
 [P,"Coroplético web",["Crea ChoroplethMap.svelte: carga el TopoJSON, pinta los municipios con d3-geo y colorea con una escala de D3.","Añade leyenda, tooltip y comportamiento responsive."],["d3geo"],"A4.5","","El mapa de A3 convertido en interactivo."],
 [L,"Proyecto completo y datos de comercio",["Haz el curso Svelte + D3 de freeCodeCamp para ver un proyecto de principio a fin.","En UN Comtrade aprende a buscar por código arancelario: la piedra natural está en los códigos 2515 (mármol en bruto), 2516 (granito en bruto) y 6802 (piedra trabajada)."],["fcc","comtrade"],"","","Saber estructurar un proyecto completo y descargar datos de comercio."],
 [P,"P3 · Datos de la piedra natural",["Descarga de UN Comtrade las exportaciones mundiales de los códigos 2515, 2516 y 6802 de los últimos años.","Analízalas en DuckDB: principales exportadores e importadores, flujos de país a país y peso de España.","Guarda las consultas y un CSV final con los flujos para el mapa."],["comtrade","duckdb"],"A4.6","","Datos listos y 3-4 hallazgos que contar."],
 [L,"Mapas de flujos",["Busca en la galería de D3 ejemplos de flujos, arcos y diagramas de cuerdas, y elige un enfoque.","Lee la introducción de LayerCake por si te ayuda a organizar el gráfico.","Si te has atascado durante la asignatura, valora el curso de pago de Newline como plan B."],["obsgal","layercake","newline"],"","","Un boceto del mapa de flujos decidido."],
 [P,"P3 · Mapa de flujos",["Construye el mapa de flujos interactivo: al pasar por un país se resaltan sus rutas.","Añade un ranking de países y una versión estática para redes.","Publica en GitHub Pages o Vercel y crea la entrada en tu web."],["layercake"],"A4.6","ent","Entrega P3: una pieza interactiva con tu sello del sector de la piedra."]
]);
add("A5",[
 [L,"Mapas web",["Apúntate a Hands-On Mapmaking for Journalism del Knight Center (o a su edición vigente) y haz la introducción y el módulo 1.","Mira en MapLibre los ejemplos de mostrar un mapa, añadir una capa GeoJSON y mostrar popups."],["knight","maplibre"],"","","Entender cómo funciona un mapa web por teselas."],
 [P,"Primer mapa web",["Crea una página con MapLibre que muestre un mapa base y una capa GeoJSON propia, por ejemplo las estaciones de tren de España.","Añade un popup con información al hacer clic."],["maplibre"],"A5.1","","Tu primer mapa web interactivo."],
 [L,"Mapas base propios",["Knight Center: módulos 2 y 3.","Lee en Protomaps qué es un archivo PMTiles y cómo extraer solo la zona que necesitas."],["knight","protomaps"],"","","Hacer mapas web sin depender de servicios de pago."],
 [P,"Mapa con base propia",["Extrae con Protomaps un PMTiles de España o de Murcia.","Úsalo como mapa base en tu página de MapLibre y adapta el estilo a tu paleta."],["protomaps"],"A5.1","","Un mapa web completamente tuyo y gratuito."],
 [L,"Rendimiento",["Haz el tutorial de Canvas de MDN hasta la parte de dibujar formas.","Lee la introducción de deck.gl y el ejemplo de ScatterplotLayer sobre MapLibre."],["canvas","deck"],"","","Saber cuándo dejar SVG: a partir de unos pocos miles de elementos."],
 [P,"Prueba de rendimiento",["Genera 50.000 puntos aleatorios.","Píntalos en SVG, en canvas y con deck.gl. Mide con las herramientas del navegador cuánto tarda cada uno y cómo responde al hacer zoom.","Escribe un post corto con los resultados."],["canvas","deck"],"A5.2","","Un experimento técnico que demuestra perfil de ingeniería."],
 [L,"Scrollytelling",["Lee el README y los ejemplos de Scrollama.","Clona la plantilla Svelte de The Pudding y arráncala."],["scrollama","pudstart"],"","","Entender cómo un bloque de texto dispara un cambio en el gráfico."],
 [P,"Prototipo de scroll",["Crea una página de 3 pasos: al llegar a cada uno, el mapa hace zoom a una zona y cambia la capa visible.","Pruébala en el móvil."],["scrollama"],"A5.3","","La mecánica del scrollytelling resuelta."],
 [L,"Desmontar a The Pudding",["Elige 3 piezas de scrollytelling de The Pudding.","Haz una ficha de cada una en el cuaderno: pregunta, número de pasos, qué cambia en cada paso, cómo se ve en móvil y qué copiarías."],["pudding"],"","","3 fichas de referencia para P4 y el TFM."],
 [P,"P4 · Guion y datos",["Elige tema: Murcia en tren (tiempos de viaje desde Murcia con el GTFS de Renfe) o el Mar Menor (calidad del agua y usos del suelo).","Escribe el guion: 5-6 pasos, cada uno con su frase y lo que mostrará el mapa.","Prepara los datos de cada paso."],["renfe","marmenor"],"A5.4","","Guion cerrado y datos listos."],
 [L,"Publicar",["Knight Center: módulo 4, sobre publicar mapas sin plataformas de terceros.","Decide dónde publicarás P4 (GitHub Pages o Vercel) y cómo la enlazarás desde tu web."],["knight"],"","","Un plan de publicación claro."],
 [P,"P4 · Scrollytelling",["Implementa los 5-6 pasos a partir de tu prototipo.","Pruébala en móvil y ordenador y corrige lo que falle.","Publica la pieza y su entrada en tu web, con el análisis en el repo."],["pudstart"],"A5.4","ent","Entrega P4: una pieza de scrollytelling publicada."]
]);
add("A6",[
 [L,"Preparar datos para BI",["En Microsoft Learn haz los módulos de introducción a Power BI y de preparar datos.","Si trabajas en Mac, decide antes cómo vas a usar Power BI (un PC, una máquina virtual o la versión web) o si cambias a Tableau Public."],["mslearn"],"","","Entender el flujo de trabajo de una herramienta de BI."],
 [P,"Power Query",["Elige un conjunto de datos con sentido de negocio: pagos con tarjeta del Banco de España, estadísticas de pagos del BCE o ventas abiertas.","Impórtalo y límpialo con Power Query: tipos de dato, columnas sobrantes, filas inválidas."],["mslearn","bde"],"A6.1","","Datos limpios dentro de la herramienta de BI."],
 [L,"Modelado y DAX",["Microsoft Learn: módulos de modelado de datos y de DAX.","Ten abierta la DAX Guide para consultar CALCULATE, SUMX, DATEADD y TOTALYTD."],["mslearn","dax"],"","","Entender el modelo en estrella y las medidas."],
 [P,"Modelo y medidas",["Construye un modelo en estrella: una tabla de hechos, 2-3 dimensiones y una tabla calendario.","Escribe 10 medidas DAX: total, media, variación interanual, acumulado del año, porcentaje sobre el total y ranking."],["dax"],"A6.2","","Un modelo sólido sobre el que construir el dashboard."],
 [L,"Diseñar dashboards",["Microsoft Learn: módulo de diseño de informes.","Lee en Dashboard Design Patterns los patrones de estructura de página y de métricas."],["mslearn","ddp"],"","","Criterio para que un dashboard se entienda sin explicación."],
 [P,"Informe de 3 páginas",["Página 1, resumen: 3-4 indicadores clave y su evolución.","Página 2, detalle: desglose por dimensiones. Página 3, exploración: filtros y tabla.","Aplica tu paleta y repásalo con tu checklist de A1."],["ddp"],"A6.3","","Un dashboard empresarial completo."],
 [L,"Dashboards con código",["Lee Getting started de Observable Framework y la parte de cargadores de datos con DuckDB."],["obsfw"],"","","Hacer dashboards estáticos y rápidos con código."],
 [P,"Versión con código",["Rehaz el mismo dashboard en Observable Framework con Plot y SQL.","Publícalo gratis en GitHub Pages."],["obsfw"],"A6.4","","El mismo dashboard en dos tecnologías."],
 [L,"Repaso PL-300",["Lee la guía de estudio del PL-300 y marca qué partes dominas y cuáles no.","Decide si te presentarás al examen; solo compensa si te orientas a puestos de BI."],["pl300"],"","","Saber qué te falta para certificarte, si te interesa."],
 [P,"P5 · Comparativa",["Escribe un post en tu web con capturas o un vídeo corto de los dos dashboards.","Sube el archivo de BI y el proyecto de Framework al repo.","Cierra con una conclusión: qué herramienta usarías en cada caso y por qué."],["obsfw"],"A6.5","ent","Entrega P5: prueba de que sabes de BI y de dashboards con código."]
]);
add("A7",[
 [L,"Encontrar la historia",["Lee en The Data Journalism Handbook los capítulos sobre encontrar historias en datos y verificarlos.","Haz el módulo 3 del material libre del Knight Center.","Escribe en el cuaderno 5 tipos de historia con datos (cambio, ranking, contraste, valor atípico, relación) con un ejemplo de cada uno."],["djh","kcfree"],"","","Un método para pasar de los datos al titular."],
 [P,"Pieza corta",["Elige un tema de actualidad con datos públicos.","Analízalo con DuckDB o Polars, haz un gráfico o mapa y escribe un titular y unas 300 palabras.","Publícala en tu web y en LinkedIn."],["dw"],"A7.1","","Una pieza corta con formato de medio."],
 [L,"Narrativa y exploración",["Haz el módulo 6 del material del Knight Center (narrativa con datos).","Explora los datos de los temas del TFM de la guía: comprueba que existen, que se pueden descargar y que cubren lo que necesitas."],["kcfree"],"","","Tema del TFM elegido con datos comprobados."],
 [P,"Anteproyecto del TFM",["Escribe una página con: pregunta, hipótesis, fuentes ya localizadas, formatos (web, estático, redes y dashboard opcional), boceto en papel y riesgos.","Añade un plan B: qué recortas si se alarga."],[],"A7.2","ent","Entrega A7: el plan de tu TFM."]
]);
add("TFM",[
 [L,"Arranque",["Relee el anteproyecto con la rúbrica de la guía al lado.","Recorta lo que no quepa y guarda la versión final en la carpeta tfm/ del repo."],[],"","","Alcance cerrado."],
 [P,"Datos completos",["Descarga todas las fuentes en tfm/datos/raw.","Escribe un README con el origen, la fecha de descarga y la licencia de cada fuente."],[],"TFM","hito","Hito: datos completos y documentados."],
 [L,"Limpieza",["Crea tfm/analisis.qmd y limpia y une los datos con DuckDB o Polars.","Documenta cada decisión de limpieza."],["duckdb","polars","quarto"],"","","Datos limpios y reproducibles."],
 [P,"Exploración",["Haz 10-15 gráficos rápidos con Altair o Plot.","Señala las 2-3 historias más fuertes."],["altair","plot"],"","","Candidatas a historia."],
 [L,"Análisis definitivo",["Calcula las cifras que vas a publicar y compruébalas por dos caminos distintos.","Trata la incertidumbre: intervalos, tamaños de muestra y limitaciones."],["openintro"],"","","Cifras verificadas."],
 [P,"Tesis y titular",["Escribe la tesis en 3 frases y un titular provisional.","Publica el informe de Quarto."],["quarto"],"TFM","hito","Hito: informe de análisis publicado."],
 [L,"Storyboard",["Dibuja en papel cada paso de la pieza web, la imagen estática y el carrusel.","Escribe junto a cada dibujo la frase que lo acompaña."],[],"","","Guion visual completo."],
 [P,"Prototipos",["Prototipa las vistas clave en Observable Plot con los datos reales.","Ajusta el storyboard según lo que veas."],["plot"],"TFM","hito","Hito: guion visual validado."],
 [L,"Esqueleto web",["Crea el proyecto en Svelte a partir de la plantilla de The Pudding.","Monta los pasos de scroll con texto provisional."],["svelte","scrollama"],"","","La estructura de la pieza funcionando."],
 [P,"Visualización principal",["Construye la visualización central con D3, MapLibre o deck.gl según tus datos."],["d3","maplibre","deck"],"","","La pieza principal en pie."],
 [L,"Pulido técnico",["Interacciones, transiciones y responsive.","Revisa el rendimiento en el móvil."],["canvas"],"","","Una pieza fluida."],
 [P,"Accesibilidad",["Pasa la lista de Chartability.","Corrige contraste, textos alternativos y navegación con teclado."],["chartab"],"TFM","hito","Hito: versión web terminada."],
 [L,"Versión estática",["Exporta la vista principal a SVG y dale acabado en Illustrator con tu kit."],["qgisexp"],"","","Imagen principal lista."],
 [P,"Redes y dashboard",["Prepara un carrusel 4:5 o un GIF.","Si te da tiempo, un dashboard de exploración en Observable Framework."],["obsfw"],"TFM","hito","Hito: versión estática y redes terminadas."],
 [L,"Texto",["Escribe el texto (1.200-2.000 palabras) y la nota metodológica: fuentes, decisiones y limitaciones."],["djh"],"","","Textos completos."],
 [P,"Revisión externa",["Comparte la pieza en la comunidad de la Data Visualization Society y con 2-3 personas de confianza.","Reúne el feedback en una lista."],["dvs"],"","","Una lista de correcciones."],
 [L,"Publicación",["Aplica las correcciones.","Publica en tu web, GitHub y LinkedIn."],[],"","","TFM publicado."],
 [P,"Defensa",["Graba una presentación de 10 minutos: pregunta, método, hallazgos y decisiones de diseño.","Súbela junto a la pieza."],[],"TFM","ent","TFM entregado. Enhorabuena."]
]);
