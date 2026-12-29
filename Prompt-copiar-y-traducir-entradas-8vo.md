# Tarea: copiar las entradas de «Facilitar el Software Libre en el Ecuador» al sitio MDHoriZon (ES y EN)

Trabajas en el repositorio `/home/wachin/AndroidD1/MDHoriZon`, que es el motor MDHoriZon (la web se
publica en https://wachin.github.io/MDHoriZon/). Antes de tocar nada lee `AGENTS.md`, `README.md`
(sobre todo «Use MDHoriZon for your own tutorial site» y «Where to edit the site's own text and
links») y el modelo de contenido en `src/core/content/` que necesites. Respeta las reglas de
`AGENTS.md`: no añadas dependencias, no debilites la seguridad ni los tests, y deja `format:check`,
`lint`, `typecheck`, los tests y el build en verde.

## Material de partida

- **Origen**: `/home/wachin/AndroidD1/MDHoriZon/8vo/facilitarelsoftwarelibre/`. Son 638 carpetas, todas
  con un `README.md` en español (sin frontmatter) y una carpeta `images/` con imágenes ya en WebP. La
  primera línea de cada `README.md` es el título (`# ...`). La carpeta `8vo/` está ignorada por git:
  no la muevas, no la añadas a git y no borres nada de ella.
- **Destino**: `content/ES/` para las entradas en español (todas lo son) y, después, `content/EN/`
  para sus traducciones al inglés.
- La biblioteca actual del sitio está en `content/ES/` y `content/EN/` (132 y 131 artículos, incluida
  la historia de la página). No la modifiques salvo lo indicado: no borres, no renombres y no
  reescribas las entradas que ya están.

## Lo que hay que hacer

### Fase 0 — inventario y plan

1. Haz una lista de las 638 entradas de origen (carpeta → título).
2. Detecta las **repetidas** frente a lo que ya existe en `content/ES/`:
   - compara el título normalizado (minúsculas, sin tildes, sin signos) y también el contenido (primer
     párrafo, imágenes, nombre de carpeta/fecha) cuando el título no coincida exactamente;
   - hay al menos 33 títulos idénticos a los de `content/ES`; puede haber más repetidas con tildes o
     texto ligeramente distinto, o repetidas dentro de `8vo/`;
   - cuando tengas duda, considera repetida la que ya está en `content/ES` y **no la copies**;
   - guarda la lista de las saltadas (carpeta y título) para el informe final.
3. Guarda un registro de progreso en `.cache/migracion-8vo/progreso.md` (`.cache/` está ignorado por
   git) con una línea por carpeta de origen y su estado (`pendiente`, `duplicada`, `copiada`,
   `traducida`, `con-problemas`). Así el trabajo se puede retomar si se interrumpe.
4. Trabaja en lotes (por ejemplo 10–20 entradas) y no pierdas el hilo si te interrumpen.

### Fase 1 — copiar al español (`content/ES/`)

Para cada entrada NO duplicada, crea su carpeta en `content/ES/` así:

    content/ES/<Programa>/<carpeta-de-origen>/
        <archivo>.md
        images/...

- `<Programa>`: el programa o tema principal de la entrada, deducido del título y del contenido (por
  ejemplo `Gimp`, `LibreOffice`, `Kdenlive`, `Firefox`, `Fluxbox`, `Python`...). Reutiliza los nombres
  de carpeta de programa que ya existen en `content/ES/` cuando encajen (mira la lista: `ls
content/ES`); si no existe, usa un nombre claro en el mismo estilo. Una carpeta por tema.
- `<carpeta-de-origen>`: conserva el nombre original de la carpeta de `8vo/...` (ya empieza por
  `YYYYMMDD-...`, que es la fecha que el motor usa); si lo acortas, conserva los ocho primeros dígitos
  de la fecha y no cambies la fecha.
- El archivo `README.md`: renómbralo a un nombre de archivo corto en minúsculas, sin tildes y con
  guiones, sacado del título (por ejemplo `convertir-videos-av-a-mp4.md`); no lo dejes como
  `README.md`. Copia la carpeta `images/` completa al lado del `.md`, con sus nombres originales. Las
  rutas de las imágenes dentro del Markdown tienen que ser relativas (`images/...`); si alguna
  referencia viene con otra forma, arréglala para que apunte al archivo que existe.
- Añade el frontmatter al principio del `.md`, encima del `# Título`, **sin cambiar el título ni el
  texto** salvo lo que se indica abajo:

      ---
      description: "..."
      tags:
        - ...
        - ...
      ---

  - `description`: una sola línea, en español, sacada del propio contenido (el primer párrafo o la
    idea principal), de unos 150 caracteres como mucho, sin Markdown. Si contiene `:` o `#`, ponla
    entre comillas dobles (como en el ejemplo). No inventes información de otro sitio.
  - `tags`: de 1 a 5 etiquetas concretas, en minúsculas, sacadas del título y del contenido: el
    programa o tema y los términos importantes (pueden ser de varias palabras, por ejemplo `diseño
gráfico`, `línea de comandos`, `kde`). Sigue el estilo de las etiquetas que ya hay en
    `content/ES/` (revisa algunas): evita etiquetas genéricas como `apt`, `token` o `linux` si no
    aportan, y no pongas la misma etiqueta dos veces. No uses `tag:` (singular) ni `category:`.
  - No pongas `date` ni `title` en el frontmatter (la fecha sale de la carpeta y el título del `#`).
    Tampoco pongas `draft` salvo que la entrada esté realmente a medias; si dudas, no la copies y
    apúntala en el informe.
  - Cuando exista la traducción inglesa (fase 2), añade `alternate` en los dos archivos, con el id del
    otro: su ruta dentro de `content/` sin `.md` ni `content/`, por ejemplo
    `EN/Gimp/20160101-fondo-transparente/fondo-transparente`.

- El texto de la entrada se conserva tal cual, con su línea `**Fuente:**` y su enlace al blog. Solo se
  permiten arreglos de formato para que el Markdown se vea bien: los archivos que contienen HTML crudo
  (busca `<img`, `<div`, `<table`, `<br`...) hay que convertirlos a Markdown equivalente; el HTML crudo
  no se renderiza en el sitio. Si algo no se puede convertir sin cambiar el sentido, déjalo apuntado
  en `con-problemas` y no lo fuerces. Comprueba que las imágenes referenciadas existan en `images/`;
  si falta alguna, apúntala para el informe (no borres la referencia).

### Fase 2 — traducir al inglés (`content/EN/`)

Cuando una entrada ya esté copiada y con sus metadatos en `content/ES/`:

1. Créale su carpeta equivalente en `content/EN/`:

       content/EN/<MismoPrograma>/<carpeta-de-origen>/
           <archivo-en-ingles>.md
           images/...

   Usa el **mismo** nombre de `<Programa>` que en español (así son la mayoría de los pares que ya
   existen; si un programa ya tiene una traducción de carpeta en `content/EN/`, usa esa). Conserva el
   nombre de la carpeta de origen (con su fecha) y copia también `images/` a esa carpeta (como hacen
   los pares ES/EN actuales). El archivo `.md` será un nombre en inglés a partir del título traducido.

2. Traduce **todo** el contenido al inglés: título, párrafos, listas, tablas, notas; conserva el
   formato Markdown, los enlaces, las rutas de imágenes, el código y los comandos sin traducir, y los
   nombres propios. La línea de fuente se traduce como `**Source:**` con el mismo enlace.
3. Metadatos del inglés:
   - `description`: una línea en inglés, de unos 150 caracteres, la traducción de la descripción
     española.
   - `tags`: las equivalentes en inglés de las etiquetas españolas (por ejemplo `diseño gráfico` →
     `graphic design`, `fuentes tipográficas` → `fonts`); mismas ideas, mismo número.
   - `alternate`: el id del artículo español (`ES/<Programa>/<carpeta>/<archivo>`).
   - En el artículo español añade el `alternate` hacia el inglés.
4. La traducción debe ser completa y fiel, sin resumir ni quitar secciones. Si una entrada tiene
   código, conserva exactamente el código.

### Fase 3 — comprobar y cerrar

- Pasa `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`. Si
  algo falla por el contenido nuevo, arréglalo en el contenido (nunca en el motor ni debilitando
  tests); si el fallo es del motor o del contenido anterior, no lo toques y explícalo.
- `tests/content-library.test.ts` revisa toda la biblioteca: no debe haber errores (sí puede haber
  avisos de contenido, que se reportan).
- Si puedes, comprueba con `npm run preview` una página de una entrada nueva en `/es/` y en `/en/`,
  que las imágenes carguen y que el selector ES | EN lleve a la pareja.
- No toques el código del motor ni `AGENTS.md`, `ROADMAP.md`, `README.md` ni los tests. No hagas
  commit de `8vo/` (está ignorado), no hagas push y no cambies ajustes del repositorio. Puedes hacer
  commits locales si quieres, pero déjalos en una rama local; no publiques nada.
- Al terminar, entrega un informe breve con:
  - cuántas carpetas de origen había, cuántas se copiaron y cuántas se saltaron (con la lista de
    duplicadas);
  - cuántos artículos en `content/ES` y cuántos en `content/EN` hay ahora y cuántos pares quedaron
    enlazados con `alternate`;
  - las entradas que tengan problemas (HTML que no se pudo convertir, imágenes que faltan, etc.);
  - el resultado de `format:check`, `lint`, `typecheck`, `test` y `build`.

Si el trabajo es demasiado largo para una sola sesión, no te apures: deja el progreso en
`.cache/migracion-8vo/progreso.md` y termina el lote actual como mínimo; en la siguiente sesión
continúa desde donde quedaste sin repetir lo hecho.
