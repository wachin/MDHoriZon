---
description: "Cuando abrimos un archivo SVG en Vectorcraft y observamos que muchas palabras aparecen resaltadas con un fondo rosado:"
tags:
  - ubuntu
  - linux
  - macos
alternate: EN/Vectorcraft/20261211-Pink-Highlight-When-Opening-SVG-Vectorcraft-Missing-Fonts/Vectorcraft-Missing-Fonts
---
# Cómo solucionar el resaltado rosado del texto al abrir archivos SVG en Vectorcraft por falta de fuentes tipográficas

Cuando abrimos un archivo SVG en Vectorcraft y observamos que muchas palabras aparecen resaltadas con un fondo rosado:

![](images/01-Texto-resaltado-en-colo-rosado-en-vector-k-no-tiene-sus-fuentes-originales.webp)

puede parecer que el documento tiene algún problema de diseño, que los textos tienen un color de fondo aplicado o que el archivo SVG está dañado.

Sin embargo, este comportamiento tiene una explicación mucho más sencilla: **Vectorcraft está indicando que algunas fuentes tipográficas utilizadas en el documento no están instaladas en nuestro sistema operativo.**

En este artículo explicaremos por qué sucede esto, cómo desactivar el resaltado rosado, cómo identificar los nombres de las fuentes que faltan y cómo instalar las fuentes originales para recuperar la apariencia del documento.

## 1. ¿Por qué aparece el resaltado rosado?

Los archivos SVG pueden contener textos editables que utilizan diferentes familias tipográficas. Por ejemplo, un documento puede utilizar:

- Arial
- Roboto
- Montserrat
- Open Sans
- Lato
- Ubuntu

Cuando una persona crea un archivo SVG en un ordenador, utiliza las fuentes que tiene instaladas en ese sistema operativo. Posteriormente, si comparte el archivo con otra persona, esta última podría no tener instaladas esas mismas fuentes.

Al abrir el documento, Vectorcraft detecta que no encuentra alguna de las fuentes originales y utiliza una fuente alternativa para poder mostrar el texto.

Para informar de esta situación, Vectorcraft incorpora una característica llamada **Highlight Substituted Fonts** (Resaltar fuentes sustituidas).

Esta característica coloca un fondo rosado detrás de los textos que están siendo representados con una fuente sustituta.

Es importante comprender que este resaltado es solamente una indicación visual de Vectorcraft. No modifica el contenido del archivo SVG, no cambia el color original del texto y tampoco aparece al exportar el documento a PNG.

## 2. ¿Cómo quitar el resaltado rosado?

Si solamente queremos dejar de ver el resaltado rosado mientras trabajamos con nuestros documentos, podemos desactivar esta característica.

Los pasos son los siguientes:

1. Abrir Vectorcraft.
2. Entrar en **Edición → Preferencias** (Edit → Preferences).
3. Buscar la sección **Type** (Texto).
4. Localizar la opción **Highlight Substituted Fonts**.
5. Desactivar esta opción.

![](images/02-vetorcraft-Preferencias_Texto_Resaltar-fuentes-sustitutivas.webp)

Una vez desactivada, desaparecerá el fondo rosado de los textos que utilizan fuentes sustitutas.

Hay que tener presente que esto no soluciona la ausencia de las fuentes originales. Simplemente oculta el indicador visual. Los textos continuarán utilizando fuentes alternativas y, por tanto, podrían verse diferentes al diseño original.

## 3. ¿Cómo conocer los nombres de las fuentes que faltan?

Este es probablemente el paso más importante, porque para recuperar la apariencia original del documento necesitamos saber qué fuentes debemos buscar e instalar.

Vectorcraft dispone de una herramienta específica para ello:

**Type → Find Font** (Texto → Buscar fuente)



Esta herramienta permite consultar las fuentes utilizadas en el documento e identificar aquellas que no están disponibles en el sistema.

Podemos utilizarla de la siguiente manera:

- Abrir el archivo SVG en Vectorcraft.
- Entrar en el menú **Texto**.
- Seleccionar **Buscar Fuente**

![](vectorcraft-falta-de-fuentes-orig_assets/03-Texto-Buscar-fuente.png)

- Examinar la lista de fuentes utilizadas en el documento:

![](images/04-la-herramienta-señala-las-fuentes-faltantes.webp)

- Identificar las fuentes que aparecen como faltantes o sustituidas.

Vectorcraft distingue entre diferentes situaciones:

- **Exact:** la familia tipográfica y el estilo están disponibles.
- **Substitute:** la familia existe, pero falta el estilo solicitado; por ejemplo, se necesita Bold y solamente está instalada la variante Regular.
- **Missing:** la familia tipográfica no está instalada y se utiliza otra como sustituta.

De esta manera podemos conocer los nombres exactos de las familias tipográficas que necesitamos recuperar.

La herramienta también permite localizar los textos que utilizan una determinada fuente y reemplazar una fuente por otra cuando sea necesario.

## 4. ¿Dónde buscar y descargar las fuentes originales?

Una vez que conocemos los nombres de las fuentes faltantes, podemos buscarlas en Internet.

Es recomendable utilizar sitios reconocidos y, siempre que sea posible, descargar las fuentes desde sus páginas oficiales o desde los sitios de sus respectivos creadores.

Algunas fuentes recomendables para buscar tipografías son:

- **Google Fonts:** https://fonts.google.com/
- **Font Squirrel:** https://www.fontsquirrel.com/
- **DaFont:** https://www.dafont.com/

También podemos buscar directamente en Google escribiendo el nombre de la fuente seguido de la palabra "font".

Por ejemplo:

`Montserrat font download`

o:

`Roboto font download`

Una recomendación importante: debemos comprobar que el nombre de la familia y el estilo descargados coincidan con los que utiliza el documento. No es suficiente con descargar una fuente que tenga un nombre parecido.

Además, conviene comprobar la licencia de uso de cada tipografía, especialmente si vamos a utilizarla en proyectos comerciales.

## 5. ¿Cómo instalar las fuentes descargadas?

Después de descargar las fuentes, debemos instalarlas en nuestro sistema operativo.

Los formatos más habituales son:

- `.ttf` (TrueType Font).
- `.otf` (OpenType Font).
- `.woff` y `.woff2` (formatos utilizados principalmente en la web; no todos los programas de escritorio los admiten como fuentes instalables).

Los procedimientos de instalación dependen del sistema operativo.

**En Linux:**

Podemos instalar fuentes para nuestro usuario creando la carpeta correspondiente, si todavía no existe:

```bash
mkdir -p ~/.local/share/fonts
```

Después copiamos los archivos `.ttf` y `.otf` descargados a esa carpeta.

Para actualizar la caché de fuentes:

```bash
fc-cache -f -v
```

También es posible instalar fuentes para todos los usuarios del sistema utilizando `/usr/local/share/fonts/`.

**En Windows:**

Podemos hacer clic derecho sobre el archivo `.ttf` o `.otf` y seleccionar la opción Instalar o Instalar para todos los usuarios.

También podemos abrir el archivo de fuente y pulsar el botón Instalar.

**En macOS:**

Podemos abrir el archivo de fuente con la aplicación Catálogo Tipográfico (Font Book) y seleccionar Instalar.

## 6. Cerrar y volver a abrir Vectorcraft

Una vez instaladas las fuentes, es importante cerrar completamente Vectorcraft y volver a abrirlo.

Esto permite que el programa vuelva a detectar las fuentes disponibles en el sistema operativo.

Después:

1. Abrimos nuevamente Vectorcraft.
2. Cargamos el archivo SVG.
3. Comprobamos si los textos ya se muestran con su tipografía original.
4. Si todavía aparece alguna fuente faltante, volvemos a consultar Type → Find Font.

Si hemos instalado correctamente todas las fuentes necesarias, los textos deberían recuperar su apariencia tipográfica original.

## 7. ¿Qué hacer si no encontramos la fuente original?

En ocasiones, una tipografía puede ser comercial, estar descontinuada o ser difícil de conseguir.

En ese caso tenemos algunas alternativas:

- Buscar una versión legítima de la misma familia tipográfica.
- Consultar al autor del documento para que nos facilite los archivos de las fuentes.
- Buscar una tipografía alternativa visualmente similar.
- Utilizar Type → Find Font para sustituir la fuente faltante por otra instalada.

Hay que tener en cuenta que una fuente alternativa puede cambiar el ancho de las palabras, el espaciado entre caracteres, los saltos de línea y la distribución general del diseño.

Por eso, si necesitamos conservar exactamente la apariencia del documento, lo mejor es conseguir e instalar la fuente original.

## 8. Recomendación para quienes comparten archivos SVG

Si vamos a compartir nuestros diseños SVG con otras personas, es conveniente tener presente que el archivo puede depender de las fuentes instaladas en nuestro ordenador.

Para evitar problemas, existen algunas buenas prácticas:

- Compartir también los nombres de las fuentes utilizadas.
- Facilitar los enlaces oficiales para descargar las tipografías, respetando sus licencias.
- Cuando sea necesario conservar exactamente la apariencia visual, convertir una copia de los textos a trazados o contornos.
- Conservar siempre una versión editable del documento antes de convertir los textos a trazados.

Convertir los textos a trazados permite que su apariencia no dependa de las fuentes instaladas en el ordenador de quien recibe el archivo. Sin embargo, se pierde la posibilidad de editar esos textos como texto convencional.

## Conclusión

El resaltado rosado que aparece al abrir determinados archivos SVG en Vectorcraft no significa que el documento esté dañado ni que los textos tengan un fondo de color aplicado.

Se trata de una característica de seguridad visual que permite identificar los textos que están utilizando fuentes tipográficas sustitutas porque las originales no están instaladas en el sistema operativo.

La solución más adecuada consiste en identificar las fuentes faltantes mediante **Type → Find Font**, buscarlas en Internet, descargarlas de fuentes confiables, instalarlas en nuestro sistema operativo y reiniciar Vectorcraft.

De esta manera podremos recuperar la apariencia tipográfica original del documento y trabajar con nuestros archivos SVG tal como fueron diseñados.

**¡Recuerda!** Desactivar Highlight Substituted Fonts elimina el resaltado rosado, pero instalar las fuentes originales es lo que realmente permite recuperar la apariencia del diseño.
