---
description: "Este manual cubre de forma sistemática las herramientas, técnicas y flujos de trabajo de **Inkscape** y cómo resolverlos en **Adobe Illustrator** para la misma necesidad para así poderlas usar en VectorCraft."
tags:
  - inkscape
  - illustrator
  - vectorcraft
  - diseño gráfico
alternate: EN/Vectorcraft/20261215-Inkscape-to-Illustrator-Manual-To-Vectorcraft/Inkscape-to-Illustrator-Manual
---
# Manual maestro: De Inkscape a Adobe Illustrator (Básico, Intermedio y Avanzado) para aprender VectorCraft

Este manual cubre de forma sistemática las herramientas, técnicas y flujos de trabajo de **Inkscape** y cómo resolverlos en **Adobe Illustrator** para la misma necesidad para así poderlas usar en VectorCraft.

![](images/licensed-image.webp)
---

## 1. Mapa completo: Herramientas y funciones de Inkscape a Illustrator

| Necesidad / Función en Inkscape | En Inkscape | En Adobe Illustrator | Atajo / Ubicación en Illustrator |
| --- | --- | --- | --- |
| **Seleccionar y transformar** | Seleccionar (`F1` / `S`) | **Selección** | `V` |
| **Editar nodos y curvas** | Nodos (`F2` / `N`) | **Selección directa** / **Anclar punto de ancla** | `A` / `Shift + C` |
| **Añadir o borrar nodos** | Doble clic / `Supr` en Nodos | **Añadir punto de ancla** / **Eliminar punto de ancla** / **Pluma** | `+` / `-` / `P` |
| **Trazar curvas a mano alzada** | Lápiz a mano alzada (`F6` / `P`) | **Lápiz** | `N` |
| **Trazar curvas Bézier y rectas** | Pluma Bézier (`B` / `Shift + F6`) | **Pluma** / **Pluma de curvatura** | `P` / `Shift + ~` (o en barra de herramientas) |
| **Rectángulo / Cuadrado** | Rectángulo (`F4` / `R`) | **Rectángulo** | `M` |
| **Elipse / Círculo / Arco / Sector** | Círculos/Elipses (`F5` / `E`) | **Elipse** + tiradores de radio y ángulo | `L` |
| **Polígono / Estrella** | Estrellas y polígonos (`*`) | **Polígono** / **Estrella** | Menú de formas geométricas |
| **Espiral** | Espiral (`F9` / `I`) | **Espiral** | Menú de formas geométricas |
| **Cuadrícula / Retícula** | *Renderizar > Cuadrícula* / Guías | **Herramienta Cuadrícula rectangular** / **Cuadrícula polar** | Menú de herramientas de línea/cuadrícula |
| **Texto libre, de párrafo y en trayecto** | Texto (`F8` / `T`) + *Poner en trayecto* | **Texto**, **Texto de área**, **Texto en trazado** | `T` |
| **Conector de diagramas** | Conectar diagramas (`o`) | Líneas/flechas + **Alinear** / **Guías inteligentes** (`Ctrl + U`) | `Ctrl + U` |
| **Relleno acotado / Cubeta** | Relleno acotado (`Shift + F7` / `U`) | **Creador de formas** / **Bote de pintura interactiva** | `Shift + M` / `K` |
| **Degradado** | Malla / Degradado (`Ctrl + F1` / `G`) | **Degradado** (lineal, radial, de forma libre) | `G` |
| **Malla de color / degradado** | Herramienta Malla | **Herramienta Malla** (*Mesh Tool*) | `U` |
| **Cuentagotas** | Cuentagotas (`F7` / `D`) | **Cuentagotas** | `I` |
| **Borrar trazos / formas** | Borrador (`Shift + E` / `E`) | **Borrador** / **Cuchilla** / **Tijeras** | `Shift + E` |
| **Clonar / Repetir objetos** | *Editar > Clonar* / *Mosaico de clones* | **Símbolos**, **Repetir** (*Objeto > Repetir*) y **Transformar** | *Objeto > Repetir* / `Shift + F3` |
| **Efectos de trayecto (LPE)** | *Trayecto > Efectos de trayecto* | **Efectos**, **Panel Apariencia** y **Objetos dinámicos** | Menú *Efecto* / `Shift + F6` |
| **Operaciones booleanas** | *Trayecto > Unión / Diferencia / etc.* | **Buscatrazos** y **Creador de formas** | *Ventana > Buscatrazos* / `Shift + M` |
| **Recorte y máscara** | *Objeto > Recorte* / *Máscara* | **Máscara de recorte** (`Ctrl + 7`) / **Panel Transparencia** | *Ventana > Transparencia* |
| **Páginas / Hojas** | Herramienta Páginas | **Mesas de trabajo** (*Artboards*) | `Shift + O` |
| **Capas y orden Z** | *Capas y objetos* / `PgUp` `PgDn` | **Panel Capas** / *Objeto > Organizar* | `F7` / `Ctrl + [` `Ctrl + ]` |

---

## 2. Técnicas avanzadas: Cómo resolver lo complejo en Illustrator

### 2.1. Efectos de trayecto (LPE) de Inkscape vs. Apariencia + Efectos en Illustrator

En Inkscape usas **Efectos de trayecto** (*Path Effects*) para añadir esquinas redondeadas, patrones a lo largo de un trayecto, espejo o simetría, desplazamiento y deformaciones sobre un trazado vivo.

En Illustrator, el equivalente más potente es combinar el **Panel Apariencia (`Shift + F6`)** con el menú **Efecto**:

* **Esquinas redondeadas no destructivas:** Selecciona el objeto o puntos concretos y ve a *Efecto > Estilizar > Redondear vértices*. A diferencia de tirar del tirador de esquina directamente, puedes editar o quitar el efecto más adelante desde *Apariencia*.
* **Desplazar trazado (*Offset Path*) vivo:** En Inkscape usas *Trayecto > Desplazamiento dinámico / vinculado* o *LPE Desplazar*. En Illustrator puedes usar *Objeto > Trazado > Desplazamiento* (crea un trazado nuevo fijo) o *Efecto > Trazado > Desplazamiento* (lo mantiene editable en *Apariencia*).
* **Múltiples rellenos y trazos en un solo objeto:** En Inkscape a veces duplicas objetos o usas *Relleno y trazo* con limitaciones; en Illustrator abre **Apariencia**, haz clic en el icono de **Añadir nuevo relleno** o **Añadir nuevo trazo** en la parte inferior y arrastra cada capa de relleno/trazo por encima o por debajo de los efectos.
* **Transformación repetida en vivo:** Ve a *Efecto > Distorsionar y transformar > Transformar* para crear copias escaladas, rotadas o desplazadas de forma paramétrica y editable.

### 2.2. Simetría, patrones, repeticiones y clones

En Inkscape sueles usar *Clonar > Crear mosaico de clones* o *LPE Simetría*. En Illustrator tienes tres mecanismos complementarios según el objetivo:

1. **Repetir radial, en cuadrícula o en espejo (*Objeto > Repetir*):**
* **Repetir radial:** Ideal para mandalas, ruedas, flores o diales. Selecciona el objeto, ve a *Objeto > Repetir > Radial* y ajusta cantidad de instancias, ángulo y radio con los controles en pantalla.
* **Repetir en cuadrícula:** Crea matrices rápidas manteniendo la edición en tiempo real del elemento original.
* **Repetir en espejo:** Refleja el dibujo respecto a un eje ajustable en tiempo real.


2. **Símbolos (*Window > Symbols* / `Shift + F11`):**
* Funcionan de forma similar a los clones enlazados: guardas un gráfico como **Símbolo** y colocas múltiples instancias. Si editas la definición del símbolo, todas las instancias se actualizan; además puedes usar la **Herramienta Rociar símbolo (`Shift + S`)** y sus herramientas hermanas (desplazar, girar, escalar, teñir símbolo).


3. **Motivos / Patrones sin costuras (*Objeto > Motivo > Crear*):**
* En Inkscape creas mosaicos o patrones con clones/patrones. En Illustrator selecciona tu diseño, ve a *Objeto > Motivo > Crear* y se abrirá el **Editor de motivos**, donde ves la repetición en tiempo real, cambias el tipo de cuadrícula (*Cuadrícula*, *Por ladrillo*, *Por hexágono*) y ajustas el espacio antes de guardar la muestra en **Muestras** (*Swatches*).



### 2.3. Mallas de color, degradados avanzados y fusiones

* **Malla de degradado (`U`):** Similar a las mallas en Inkscape. Con la **Herramienta Malla** haz clic sobre una forma cerrada para crear filas y columnas de puntos de malla; luego selecciona puntos o intersecciones con **Selección directa (`A`)** o **Malla (`U`)** y asígnales colores distintos desde **Muestras** o el **Selector de color**.
* **Degradado de forma libre (*Freeform Gradient*):** En el panel **Degradado**, elige *Degradado de forma libre* para colocar puntos de color sueltos o líneas de color dentro de una forma y lograr transiciones suaves sin crear una cuadrícula rígida.
* **Herramienta Fusión (`W`):** Permite crear transiciones intermedias entre dos o más formas o trazados abiertos (por ejemplo, morphing de formas, líneas intermedias entre dos curvas o sombreados escalonados). Selecciona los objetos, ve a *Objeto > Fusión > Opciones de fusión* para elegir *Pasos especificados* o *Color suavizado*, y pulsa `Ctrl + Alt + B` (`Cmd + Option + B`) para crear la fusión.

### 2.4. Deformaciones, envolventes y corte de trazados

* **Deformación de envolvente (*Objeto > Distorsión de envolvente*):**
* **Crear con malla (`Ctrl + Alt + M`):** Genera una rejilla sobre textos o vectores para curvarlos orgánicamente.
* **Crear con objeto superior (`Ctrl + Alt + C`):** Coloca una forma cerrada encima de tu texto o grupo y haz que adopte su contorno.
* **Crear con deformar:** Aplica plantillas de arco, bandera, onda o ojo de pez editables.


* **Cortar y dividir trazados:**
* **Tijeras (`C`):** Corta un trazado en un punto específico o en una intersección para abrirlo.
* **Cuchilla:** Corta formas cerradas o grupos a mano alzada o en línea recta (manteniendo `Alt` para corte recto) y separa los trozos resultantes.
* **Buscatrazos > Dividir:** Muy útil para cortar ilustraciones siguiendo líneas o formas superpuestas y extraer piezas exactas.



### 2.5. Máscaras de recorte y máscaras de opacidad

* **Máscara de recorte (`Ctrl + 7`):** Recorta con la silueta opaca de un objeto superior (equivalente habitual a *Objeto > Recorte > Aplicar*). Para liberar: *Objeto > Máscara de recorte > Soltar* (`Ctrl + Alt + 7`).
* **Máscara de opacidad (Panel Transparencia):** Equivale en espíritu a usar una **Máscara** en Inkscape donde el blanco revela, el negro oculta y los tonos de gris dan transparencia gradual. Selecciona el objeto, abre **Ventana > Transparencia**, haz clic en **Crear máscara** y edita la máscara (no el arte) para pintar con blanco, negro o degradados.

---

## 3. Flujos de trabajo avanzados: Capas, tipografía, color y salida

### 3.1. Capas, selección inteligente y organización

* **Panel Capas (`F7`):** A diferencia de Inkscape, donde un objeto puede estar en una capa y agruparse con otro, en Illustrator cada capa puede contener subcapas y objetos individuales. Arrastra el círculo derecho de una capa o subcapa para seleccionar todo su contenido de golpe.
* **Selección por atributos (*Seleccionar > Mismo*):** Si en Inkscape usas *Seleccionar mismo* (relleno, trazo, estilo de trazo), en Illustrator ve a *Seleccionar > Mismo > Apariencia / Color de relleno / Color de trazo / Grosor de trazo / Modo de fusión* para seleccionar al instante todos los elementos coincidentes en el documento.
* **Guías y cuadrículas:** Activa **Guías inteligentes (`Ctrl + U`)** para alinear al vuelo con centros, bordes e intersecciones, y **Cuadrícula (`Ctrl + "`)** o **Ajustar a cuadrícula (`Shift + Ctrl + "`)** cuando necesites precisión reticular.

### 3.2. Tipografía avanzada

* **Paneles Carácter (`Ctrl + T`) y Párrafo (`Ctrl + Alt + T`):** Controlan interletraje (*Kerning*), tracking, interlineado, escala horizontal/vertical, sangrías, separación silábica y alineación.
* **Glifos (*Ventana > Texto > Glifos*):** Accede a ligaduras, versalitas, fracciones, números antiguos y caracteres especiales de la tipografía activa.
* **Estilos de párrafo y de carácter:** Imprescindibles en documentos multi-mesa de trabajo o piezas editoriales para mantener coherencia tipográfica y actualizar estilos desde un solo lugar.

### 3.3. Gestión de color y recoloreado

* **Modos de color del documento:** *Archivo > Modo de color del documento > Color RGB* (pantallas, web, interfaces) o *Color CMYK* (imprenta).
* **Muestras globales (*Global Swatches*):** Al crear una muestra en el panel **Muestras**, marca **Global**. Si luego editas esa muestra global, todos los objetos que la usan se actualizan automáticamente (muy práctico para paletas de marca).
* **Volver a colorear ilustración (*Recolor Artwork*):** Selecciona una ilustración y abre el diálogo de recoloreado para probar armonías de color, limitar la cantidad de tintas o reasignar colores enteros sin perder la estructura del arte.

### 3.4. Exportación, empaquetado y entrega

* **Empaquetar (*Archivo > Empaquetar*):** Reúne en una carpeta el archivo `.ai`, las imágenes enlazadas y (cuando la licencia lo permite) las fuentes utilizadas para entregar un proyecto completo.
* **Exportar para pantallas (`Ctrl + Alt + E`):** Exporta múltiples mesas de trabajo o activos seleccionados en **PNG, JPG, SVG, PDF** y diferentes resoluciones (`1x`, `2x`, `3x`, `4x`) en un solo lote.
* **Guardar como PDF / EPS / SVG:** Usa **PDF** (con *Conservar capacidades de edición de Illustrator*) para revisiones e imprenta, y **SVG** cuando necesites interoperabilidad con herramientas web o volver a abrir en Inkscape (teniendo en cuenta que ciertos efectos avanzados de Illustrator pueden expandirse o rasterizarse al exportar a SVG).

---

## 4. Hábitos clave para no tropezar al alternar entre Inkscape y Illustrator

1. **Revisa siempre qué herramienta tienes activa:** En Inkscape la herramienta *Nodos* te deja hacer muchas cosas; en Illustrator **Selección (`V`)** transforma el conjunto y **Selección directa (`A`)** edita puntos y segmentos individuales.
2. **Distingue entre efecto vivo y geometría expandida:** Muchos efectos en Illustrator son no destructivos hasta que usas *Objeto > Expandir* o *Contornear trazado*. Mantén los efectos editables mientras diseñas y expande solo cuando el flujo o la exportación lo requieran.
3. **Usa el modo de aislamiento (`doble clic`) en lugar de desagrupar todo:** Entrar y salir de grupos o máscaras con doble clic y `Esc` mantiene limpia la jerarquía de objetos y capas.
4. **Apóyate en `Ctrl + U` (Guías inteligentes):** Sustituye buena parte del ajuste manual a ojo y acelera la construcción geométrica precisa.
