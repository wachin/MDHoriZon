# Publicar una nueva entrada en MDHoriZon

[English](README.md) · **Español**

Esta guía explica, paso a paso, cómo añadir un tutorial nuevo a MDHoriZon y publicarlo en GitHub Pages:
dónde van sus archivos, cómo preparar la portada y las demás imágenes, qué metadatos hay que escribir,
cómo añadir la traducción al inglés y qué comandos hay que ejecutar en la terminal para comprobarlo y
publicarlo.

El sitio está publicado en **<https://wachin.github.io/MDHoriZon/>**. Los ejemplos usan este repositorio
(`~/AndroidD1/MDHoriZon`); cambia la ruta por la del lugar donde lo tengas clonado.

## Cómo se organiza una entrada

Cada artículo vive en dos lugares: una carpeta en `content/ES/` y su versión en inglés en `content/EN/`.
Cada carpeta contiene el archivo Markdown y una carpeta `images/` con sus imágenes.

```text
content/
├── ES/
│   └── OpenLP/                              ← programa (el tema o la aplicación)
│       └── 20261229-atajos-de-teclado/      ← carpeta con fecha: empieza por YYYYMMDD
│           ├── atajos-de-teclado.md         ← el artículo
│           └── images/
│               ├── portada.webp             ← la portada (la primera imagen del artículo)
│               └── paso-1.webp
└── EN/
    └── OpenLP/
        └── 20261229-keyboard-shortcuts/
            ├── keyboard-shortcuts.md        ← la traducción al inglés
            └── images/
                ├── portada.webp
                └── paso-1.webp
```

| Parte                         | Qué es                                                                                                                                                                                   |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ES/` y `EN/`                 | El idioma. `ES` se publica en `/es/…`; `EN` en `/en/…`. Cada idioma tiene su propia portada, búsqueda y nube de etiquetas.                                                               |
| `OpenLP/`                     | El **programa** (el tema o la aplicación). Aparece antes de la fecha en las tarjetas (por ejemplo «OpenLP · 29 de diciembre de 2026») y agrupa el artículo.                              |
| `20261229-atajos-de-teclado/` | La **carpeta con fecha**. Su nombre debe empezar por ocho dígitos `YYYYMMDD` que formen una fecha real; lo que va después es libre. Esa fecha aparece en la tarjeta y ordena la portada. |
| `atajos-de-teclado.md`        | El artículo. Cada carpeta tiene un solo archivo `.md`; su nombre forma parte de la URL.                                                                                                  |
| `images/`                     | Las imágenes del artículo, junto al `.md`, enlazadas con rutas relativas como `images/paso-1.webp`.                                                                                      |

La **URL** sale de la ruta: `content/ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado.md` se publica
en `/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/`. Cada parte se convierte en un slug
(minúsculas, sin tildes, espacios y símbolos cambiados por `-`). Si cambias el nombre de una carpeta o de
un archivo cambia la URL y no hay redirecciones, así que elige los nombres con cuidado.

El **título** es el primer encabezado `# ` del Markdown; es lo que muestran la página y la pestaña del
navegador. Para el resto de encabezados usa `##` y siguientes.

## Paso 1 — Elegir el programa y la carpeta con fecha

### Programa: reutilizar un tema o crear uno nuevo

Un programa es simplemente una carpeta dentro de la carpeta del idioma. Reutiliza uno que ya exista
cuando el tutorial encaje en él; puedes ver la lista actual con:

```bash
ls content/ES
ls content/EN
```

Si el tema es nuevo, crea la carpeta: no hay que editar código ni configuración. Usa nombres cortos y
estables, porque aparecen en todas las tarjetas y en la URL de cada artículo.

El programa en inglés no tiene que llamarse igual que en español: el enlace `alternate` une las dos
entradas. Algunos pares que ya existen son:

| Español (`content/ES/`)   | Inglés (`content/EN/`)    |
| ------------------------- | ------------------------- |
| `Varios`                  | `Miscellaneous`           |
| `Inteligencia-Artificial` | `Artificial-Intelligence` |
| `Gimp`                    | `GIMP`                    |
| `Fuentes`                 | `Fonts`                   |
| `Iconos`                  | `Icons`                   |
| `Tema-de-iconos`          | `Icon-Theme`              |
| `Teclado`                 | `Keyboard`                |
| `Google Chrome`           | `Google-Chrome`           |
| `JDwonloader`             | `JDownloader`             |
| `Linux-junto-a-Windows`   | `Linux-next-to-Windows`   |

Cuando el tema es nuevo, lo más sencillo es usar el mismo nombre en los dos idiomas (por ejemplo
`OpenLP`, `Kdenlive`, `GCompris`).

### Carpeta con fecha: empezar por la fecha

Crea una carpeta dentro del programa cuyo nombre empiece por la fecha de publicación como `YYYYMMDD`:

- `20261229-atajos-de-teclado` → 29 de diciembre de 2026.
- Lo que va después de los ocho dígitos es libre: un tema corto, `.2-…`, `_…`, etc., como en
  `20260414.2-instalar-…`.
- Los ocho dígitos deben formar una fecha real del calendario. Si no, la entrada se guarda sin fecha y se
  avisa con un mensaje.
- La fecha se muestra en la tarjeta y ordena la portada (lo más nuevo primero). No hace falta volver a
  escribirla en los metadatos.

### Nombre del archivo: corto y descriptivo

Usa un solo archivo `.md` por carpeta de entrada. En español, un nombre corto en español; en inglés, un
nombre en inglés:

- `atajos-de-teclado.md` → la última parte de la URL es `atajos-de-teclado`.
- `keyboard-shortcuts.md` → la última parte de la URL es `keyboard-shortcuts`.

Tanto el texto de la carpeta después de la fecha como el nombre del archivo pueden ser distintos en cada
idioma; lo que los une es el metadato `alternate` (paso 3). También es válido y habitual mantener el
mismo nombre de carpeta con fecha en los dos idiomas.

## Paso 2 — Crear las carpetas, las imágenes y el Markdown

Desde la raíz del repositorio:

```bash
mkdir -p "content/ES/OpenLP/20261229-atajos-de-teclado/images"
mkdir -p "content/EN/OpenLP/20261229-keyboard-shortcuts/images"
```

Después crea los dos archivos Markdown y copia las imágenes en la carpeta `images/` de cada idioma. La
carpeta en inglés necesita su propia copia de las imágenes, con los mismos nombres de archivo, porque las
referencias del Markdown son relativas a la carpeta del artículo.

### Imágenes: la portada y las ilustraciones

- Pon las imágenes en `images/`, junto al archivo `.md`, y enlázalas con una ruta **relativa**:

  ```markdown
  ![Portada: atajos de teclado en OpenLP](images/portada.webp)
  ```

- **La portada es la primera imagen —o el primer enlace a un video— del artículo.** Coloca la imagen de
  portada al principio del artículo, justo después del título o del primer párrafo, para que la tarjeta
  la muestre. El texto `alt` no hace falta para que una imagen sea la portada, pero es buena práctica
  para la accesibilidad.
- Si un artículo **no tiene ninguna imagen ni video**, la tarjeta usa la portada por defecto
  [`public/images/default-cover.webp`](../../public/images/default-cover.webp). Si cambias ese archivo,
  cambias la portada de todas las entradas que no tienen una propia.
- **Es preferible WebP** para las imágenes: la misma calidad en menos espacio. Para convertir a WebP las
  imágenes que ya están en `content/` (JPG/PNG) y actualizar sus referencias en el Markdown hace falta
  ImageMagick:

  ```bash
  node tools/images-to-webp.mjs --dry-run   # ver qué cambiaría
  node tools/images-to-webp.mjs             # convertir y actualizar las referencias
  ```

  También puedes guardar las imágenes como WebP desde tu editor; la herramienta no toca los archivos
  `.webp` ni `.svg`.

- **No pegues HTML crudo** como `<img>` o `<iframe>`: el HTML crudo del Markdown no se muestra (es la
  frontera de seguridad del motor). Usa imágenes y enlaces de Markdown. Un enlace de YouTube en una
  línea propia sí está soportado (la página muestra su miniatura y lo reproduce al hacer clic), y también
  sirve como portada.

### Escribir el Markdown

Empieza por el título como encabezado de primer nivel, y después la introducción y los pasos:

```markdown
# Atajos de teclado en OpenLP

![Portada: atajos de teclado en OpenLP](images/portada.webp)

OpenLP tiene atajos de teclado que ahorran tiempo durante un culto o una presentación.

## Los atajos más útiles

| Tecla     | Acción                           |
| --------- | -------------------------------- |
| `F5`      | Iniciar la presentación          |
| `Espacio` | Pasar a la siguiente diapositiva |
| `Esc`     | Salir de la presentación         |

![Captura de la lista de canciones](images/paso-1.webp)

Si el tutorial viene de otra parte, puedes anotar la fuente con `**Fuente:**` y el enlace.
```

Puedes usar: Markdown de GitHub (listas, tablas, citas, listas de tareas, enlaces automáticos), bloques
de código con resaltado y botón de copiar, matemáticas con KaTeX (`$…$` y `$$…$$`) y diagramas Mermaid
(` ```mermaid `). El [Documento de Prueba Dorado](../../tests/fixtures/Golden-Test-Document.md) muestra
todos los elementos soportados.

## Paso 3 — Añadir los metadatos (frontmatter)

Los metadatos son un bloque pequeño entre dos líneas `---` al principio del archivo `.md`. Ponlo en
**las dos** versiones del idioma.

### Archivo en español

```markdown
---
description: 'Atajos de teclado de OpenLP para proyectar, cambiar de diapositiva y manejar la lista de canciones sin usar el ratón.'
tags:
  - openlp
  - atajos de teclado
  - presentaciones
alternate: EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts
---

# Atajos de teclado en OpenLP

![Portada: atajos de teclado en OpenLP](images/portada.webp)

OpenLP tiene atajos de teclado que ahorran tiempo durante un culto o una presentación.
```

### Archivo en inglés

```markdown
---
description: 'OpenLP keyboard shortcuts for projecting, changing slides and managing the song list without using the mouse.'
tags:
  - openlp
  - keyboard shortcuts
  - presentations
alternate: ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado
---

# Keyboard shortcuts in OpenLP

![Cover: OpenLP keyboard shortcuts](images/portada.webp)

OpenLP has keyboard shortcuts that save time during a service or a presentation.
```

### Campos

| Campo         | Valor            | Qué hace                                                                                                                                                                                                                                                            |
| ------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description` | texto            | Resumen de una línea que se ve en las tarjetas, en los resultados de búsqueda y como `<meta name="description">` de la página. **No** se repite al principio del artículo. Procura que no pase de unos 150 caracteres y ponlo entre comillas si contiene `:` o `#`. |
| `tags`        | lista de textos  | Etiquetas para la nube de etiquetas, las listas por etiqueta y la búsqueda. Usa de 2 a 5 etiquetas concretas en minúsculas, sacadas del título y del contenido; pueden ser de varias palabras (`- atajos de teclado`).                                              |
| `alternate`   | texto            | El **id** del mismo artículo en el otro idioma: su ruta dentro de `content/` sin `.md`, empezando por `EN/` o `ES/`. Ponlo en **los dos** lados para que el selector ES \| EN y los enlaces `hreflang` apunten el uno al otro.                                      |
| `title`       | texto            | Opcional. Sustituye al título que se toma del primer encabezado `#`.                                                                                                                                                                                                |
| `date`        | `YYYY-MM-DD`     | Opcional. Sustituye a la fecha de la carpeta; si existen las dos y no coinciden, se avisa y gana el frontmatter.                                                                                                                                                    |
| `order`       | número           | Opcional. Posición manual dentro de un índice, menor primero; la portada sigue ordenando por fecha, lo más nuevo primero.                                                                                                                                           |
| `draft`       | `true` / `false` | Opcional. `true` mantiene el artículo fuera del sitio (portada, búsqueda, etiquetas y páginas generadas); útil para trabajos en curso.                                                                                                                              |

- **No existe `tag:`** (en singular) ni `category:`: el programa es la carpeta y las etiquetas son
  `tags`. Los campos desconocidos se ignoran con un aviso, que los tests y la compilación informan.
- `description`, `tags` y `alternate` son los tres campos que hacen que la entrada funcione bien en el
  sitio; técnicamente son opcionales, pero toda entrada nueva debería llevarlos.
- El valor de `alternate` es el **id** del otro archivo: `content/` + ese valor + `.md` debe existir. En
  el ejemplo, `EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts` significa
  `content/EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts.md`.
- Si el artículo **todavía no tiene traducción**, omite `alternate` en el archivo en español; el selector
  ES \| EN llevará entonces a la portada en inglés. No lo apuntes nunca a un archivo que no existe.

## Paso 4 — Traducir la entrada al inglés

Repite los mismos pasos dentro de `content/EN/`:

1. Crea la carpeta del programa en inglés y la carpeta con fecha, por ejemplo
   `content/EN/OpenLP/20261229-keyboard-shortcuts/`.
2. Copia la carpeta `images/` de la entrada en español, con los mismos nombres de archivo, para que las
   referencias a las imágenes sigan funcionando.
3. Escribe `keyboard-shortcuts.md` como una traducción completa y fiel:
   - traduce el título, los párrafos, las listas, las tablas y los textos `alt` de las imágenes;
   - deja sin traducir el código, los comandos, las rutas de archivos, las URL, los nombres de programas
     y las referencias a imágenes (`images/…`);
   - traduce `**Fuente:**` como `**Source:**` con la misma URL (si lo usas);
   - no resumas ni omitas secciones; la versión inglesa debe tener la misma estructura (el mismo número
     de encabezados, imágenes y bloques de código).
4. Escribe el frontmatter en inglés: `description` en inglés, `tags` en inglés y
   `alternate: ES/OpenLP/20261229-atajos-de-teclado/atajos-de-teclado` (el id del archivo en español, sin
   `.md`).
5. Comprueba que el frontmatter en español apunta al archivo en inglés:
   `alternate: EN/OpenLP/20261229-keyboard-shortcuts/keyboard-shortcuts`. Los dos se apuntan mutuamente.

Si más adelante cambias la carpeta con fecha o el nombre del archivo en un idioma, actualiza `alternate`
en el otro; si no, el selector y los enlaces `hreflang` se romperán.

Si publicas primero la entrada en español y la traduces después, el artículo ya es válido: omite
`alternate` por ahora y añádelo, en los dos lados, cuando exista el archivo en inglés.

## Paso 5 — Ver la entrada en local

```bash
npm run dev
```

El comando muestra una URL local, normalmente <http://localhost:5173/>. Abre la entrada nueva en los dos
idiomas:

- Español: `http://localhost:5173/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/`
- Inglés: `http://localhost:5173/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/`

Comprueba:

- que la portada muestra una tarjeta con el **programa · la fecha**, la **portada** y el título;
- que el artículo muestra el título, las etiquetas y las imágenes (una imagen rota es un problema de
  ruta);
- que el selector **ES | EN** de la cabecera abre el artículo en el otro idioma;
- que al pulsar una etiqueta se abre su lista y que la etiqueta aparece en la nube;
- que el diseño se ve bien en una ventana estrecha (móvil) y en el otro esquema de color;
- que una entrada con `draft: true` no aparece.

## Paso 6 — Ejecutar las comprobaciones y la compilación

Ejecuta estos comandos antes de publicar. Son las mismas comprobaciones que hace CI:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

- `format:check` revisa el código y la documentación con Prettier. `content/` está excluido a propósito:
  Prettier nunca debe reescribir los artículos. Si falla un archivo de código o documentación,
  `npm run format` lo corrige.
- `lint` y `typecheck` revisan el código de la aplicación.
- `npm test` indexa toda la biblioteca real: el contenido inválido hace fallar los tests, y los avisos
  (campo desconocido en el frontmatter, una carpeta con fecha que no es una fecha, una imagen rota…)
  aparecen en la salida. Con la biblioteca actual (alrededor de mil documentos) tarda un par de minutos.
- `npm run build` genera el sitio de producción en `dist/`, prerenderiza una página HTML por artículo y
  escribe `sitemap.xml` y `robots.txt`; también informa de los avisos de contenido.
- `npm run preview` sirve ese resultado; muestra la URL (normalmente <http://localhost:4173/MDHoriZon/>).
  Abre ahí el artículo nuevo y comprueba el enlace de idioma y el `hreflang` de la página generada.

No publiques si alguno de estos comandos falla.

## Paso 7 — Hacer el commit y publicar

```bash
cd /home/wachin/AndroidD1/MDHoriZon
git status
git add content/ES content/EN
git commit -m "content: add tutorial on OpenLP keyboard shortcuts"
git push origin main
```

- Mira primero `git status`: añade solo lo que pertenece a la entrada (y a la documentación o el código
  que hayas cambiado, si es el caso). `dist/`, `dist-ssr/`, `.cache/` y `8vo/` están ignorados por git; no
  los añadas a la fuerza.
- Al empujar a `main` se inician dos workflows de `.github/workflows/`:
  - **CI**: formato, lint, tipos, tests y compilación;
  - **Deploy to GitHub Pages**: compila y publica `dist/`.
- Síguelos desde la terminal (GitHub CLI) o desde la pestaña **Actions** del repositorio:

  ```bash
  gh run list --limit 5
  gh run watch <run-id> --exit-status
  ```

  Espera a que los dos terminen en verde. Si CI falla, corrige lo que indique, haz otro commit y vuelve a
  empujar.

- GitHub Pages debe estar configurado una vez con **Settings → Pages → Build and deployment → Source:
  GitHub Actions**. En este repositorio ya lo está; si clonaste o hiciste un fork, sigue la sección 7 del
  [README](../../README.md#7-publish-it-on-github-pages). El workflow toma la ruta base y el origen del
  sitio de GitHub Pages, así que no hay que editar ninguna configuración.

## Paso 8 — Comprobar la entrada publicada

Cuando termine **Deploy to GitHub Pages** (y tras un rato de propagación), abre:

- Español: <https://wachin.github.io/MDHoriZon/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/>
- Inglés: <https://wachin.github.io/MDHoriZon/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/>

Puedes comprobar el estado desde la terminal:

```bash
curl -sI https://wachin.github.io/MDHoriZon/es/openlp/20261229-atajos-de-teclado/atajos-de-teclado/ | head -1
curl -sI https://wachin.github.io/MDHoriZon/en/openlp/20261229-keyboard-shortcuts/keyboard-shortcuts/ | head -1
```

Las dos deben responder `HTTP/2 200`. Comprueba también que la portada incluye la entrada, que el
selector ES | EN y los enlaces `hreflang` de la página se apuntan mutuamente y que las imágenes cargan.
Las URL nuevas aparecen solas en `sitemap.xml`. Si tenías el sitio abierto antes, recárgalo: el service
worker instalado puede servir la versión anterior durante un momento.

Si publicas desde un fork, usa tu propia URL (`https://<tu-usuario>.github.io/<tu-repositorio>/…`) en
lugar de `wachin.github.io/MDHoriZon`.

## Lista de comprobación antes de publicar

- [ ] Existe la carpeta del programa en español (`content/ES/<Programa>/`) o se creó una carpeta de tema
      nuevo.
- [ ] El nombre de la carpeta de la entrada empieza por una fecha real (`YYYYMMDD`); dentro hay un solo
      archivo `.md`.
- [ ] La imagen de portada es la primera imagen del artículo (o el artículo usa la portada por defecto a
      propósito).
- [ ] Todas las imágenes están en `images/` y se enlazan con rutas relativas.
- [ ] El frontmatter en español tiene `description`, `tags` y `alternate` (si existe la traducción).
- [ ] Existe la carpeta en inglés con el `.md` traducido, su propia copia de `images/` y el frontmatter en
      inglés (`description`, `tags` y `alternate` apuntando al español).
- [ ] Los dos valores de `alternate` coinciden con las rutas reales, sin `.md`.
- [ ] `npm run dev` muestra bien la tarjeta, el artículo, las imágenes, las etiquetas y el selector
      ES | EN.
- [ ] `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` pasan.
- [ ] El commit está empujado a `main`; CI y Deploy to GitHub Pages están en verde.
- [ ] Las URL publicadas responden 200 y se enlazan entre sí con `hreflang`.

## Ayudas opcionales

| Ayuda                                     | Qué hace                                                                                                                                                            |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `node tools/images-to-webp.mjs --dry-run` | Muestra qué imágenes JPG/PNG de `content/` se convertirían a WebP (necesita ImageMagick).                                                                           |
| `node tools/images-to-webp.mjs`           | Las convierte y actualiza las referencias del Markdown. No toca `.webp` ni `.svg`.                                                                                  |
| `node tools/metadata-drafts.mjs`          | Escribe `docs/content-metadata.md`, un índice de revisión que muestra el frontmatter de cada entrada y borra un `description` y unas `tags` para las que no tienen. |
| `node tools/metadata-drafts.mjs --apply`  | Escribe esos borradores en las entradas que no tienen frontmatter. Nunca sobrescribe metadatos existentes; revisa el resultado antes de hacer commit.               |
| `npm run format`                          | Formatea el código y la documentación con Prettier. Nunca toca `content/`.                                                                                          |

## Problemas frecuentes

| Síntoma                                                           | Causa y solución                                                                                                                                                                          |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| La entrada no aparece en el sitio                                 | `draft: true`; la carpeta con fecha no empieza por una fecha real; el archivo está en la carpeta del idioma equivocado; la compilación o el despliegue aún no han terminado.              |
| La tarjeta muestra la portada por defecto                         | El artículo no tiene ninguna imagen ni enlace de video; añade una imagen al principio (la primera es la portada).                                                                         |
| Una imagen se ve rota                                             | La ruta relativa no coincide con el archivo: revisa `images/`, el nombre y las mayúsculas. La carpeta en inglés necesita su propia copia de `images/`.                                    |
| El selector ES \| EN lleva a la portada del otro idioma           | Falta `alternate`, tiene una errata, incluye `.md` o no empieza por `EN/` / `ES/`; o el archivo al que apunta no existe.                                                                  |
| Un aviso dice que se ignoró un campo desconocido del frontmatter  | `tag:` en lugar de `tags:`, o `category:` (que no existe). El programa es la carpeta; las etiquetas son `tags`.                                                                           |
| La fecha sale mal o no sale                                       | El nombre de la carpeta debe empezar por ocho dígitos que formen una fecha real; corrígelo, o pon `date: YYYY-MM-DD` en el frontmatter (gana el frontmatter y se avisa de la diferencia). |
| La URL cambió después de publicar                                 | Renombrar una carpeta o un archivo cambia la URL; no hay redirecciones. Actualiza `alternate` en el otro idioma o conserva la ruta antigua si ya la habías compartido.                    |
| Un HTML crudo (`<img>`, `<iframe>`) se ve como texto o no aparece | El HTML crudo no se muestra. Usa imágenes y enlaces de Markdown; un enlace de YouTube en una línea propia sí funciona.                                                                    |
| CI falla por el formato                                           | Ejecuta `npm run format` para el código y la documentación, y haz commit del resultado. `content/` está excluido a propósito.                                                             |
| `npm test` o `npm run build` tarda mucho                          | La biblioteca tiene alrededor de mil documentos; es normal. Las comprobaciones de contenido los indexan todos.                                                                            |

## Documentación relacionada

- [README: cómo se organiza el contenido](../../README.md#3-how-the-content-is-organised),
  [frontmatter](../../README.md#4-frontmatter-the-optional-metadata-at-the-top),
  [imágenes](../../README.md#5-images), [Markdown que puedes usar](../../README.md#6-markdown-you-can-use)
  y [publicar en GitHub Pages](../../README.md#7-publish-it-on-github-pages) (en inglés).
- [ADR 0009: el modelo de contenido](../architecture/0009-content-model.md) — por qué la identidad sale
  del árbol de carpetas y cómo se resuelven fechas, títulos y portadas (en inglés).
- [ADR 0010: medios y videos incrustados](../architecture/0010-media-and-embeds.md) — cómo funcionan las
  portadas y los enlaces de video (en inglés).
- [ADR 0014: publicación en HTML estático](../architecture/0014-static-html-publishing.md) — qué escribe
  la compilación y cómo se publica el sitio (en inglés).
- [El Documento de Prueba Dorado](../../tests/fixtures/Golden-Test-Document.md) — todos los elementos de
  Markdown que soporta el motor (en inglés).
