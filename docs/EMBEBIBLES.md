# Qué recursos se pueden embeber

Comprobado el 03-12-2026 pidiendo las cabeceras de las 62 URLs de
`content/campus.json` y mirando `X-Frame-Options` y `frame-ancestors`.

| | |
| --- | --- |
| Se pueden embeber | **32** (respondieron 200 y sin cabecera que lo impida) |
| Lo prohíben | **26** |
| Sin respuesta clara | **4** (`kaggle`, `gds`, `watt`, `knight`) |

Un sitio puede cambiar de opinión en cualquier momento, así que **el embebido
es un extra, nunca la única vía**: cada recurso conserva su enlace y su
tarjeta. Si el marco se queda en blanco, no se pierde nada.

## Los que lo prohíben, y con qué

- `canvas` — deny
- `comtrade` — deny
- `ftvv` — deny
- `pudstart` — deny
- `qgisexp` — deny
- `scrollama` — deny
- `tidy` — deny
- `topojson` — deny
- `obsfw` — frame-ancestors
- `obsgal` — frame-ancestors
- `plot` — frame-ancestors
- `bde` — sameorigin
- `beeswarm` — sameorigin
- `cairo` — sameorigin
- `chartab` — sameorigin
- `crem` — sameorigin
- `dom` — sameorigin
- `eurostat` — sameorigin
- `fcc` — sameorigin
- `ine` — sameorigin
- `kcfree` — sameorigin
- `mslearn` — sameorigin
- `newline` — sameorigin
- `pl300` — sameorigin
- `renfe` — sameorigin
- `sqlbolt` — sameorigin

## Sin respuesta clara

- `kaggle` — no devolvió 200 al comprobarlo; tratar como no embebible hasta verificar
- `gds` — no devolvió 200 al comprobarlo; tratar como no embebible hasta verificar
- `watt` — no devolvió 200 al comprobarlo; tratar como no embebible hasta verificar
- `knight` — no devolvió 200 al comprobarlo; tratar como no embebible hasta verificar

## Los 32 que sí

`wilke` `mc30` `dw` `duckdb` `dwblog` `mckinney` `polars` `altair` `quarto` `dwacad` `axis` `openintro` `pw` `svelte` `cnig` `geopandas` `ne` `seeing` `mapshaper` `d3` `st` `layercake` `maplibre` `pudding` `deck` `protomaps` `ddp` `marmenor` `dax` `d3geo` `dvs` `djh` 
