---
description: "Convierte una página web HTML con imágenes a Markdown local con pandoc en Linux, extrayendo las imágenes del docx con --extract-media."
tags:
  - pandoc
  - markdown
  - html
  - libreoffice
  - imágenes
alternate: EN/Pandoc/20240301-pagina-html-a-markdown/convert-html-page-with-images-to-markdown-pandoc
---
# Convertir página web HTML con imágenes a markdown .md incluidas las imágenes pero en local, con pandoc en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/convertir-texto-de-una-pagina-web-con-imagenes-a-markdown-reteniendolas.html

---

Como requerimiento usaremos LibreOffice o WPS Office y necesitamos tener instalado a pandoc, así:

    sudo apt install pandoc

Ahora bien, tengo el texto con imágenes de la siguiente entrada en Blogger:

<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

![](images/image_001.webp)

primero debo seleccionar todo el texto con las imágenes y copie:

![](images/image_002.webp)

ahora peguelo en LibreOffice:

![](images/image_003.webp)

y guarde el documento como docx:

![](images/image_004.webp)

y abra una terminal en la carpeta donde guardó el archivo, que yo le puse como nombre:

jack-audio-rt-y-avl.docx

![](images/image_005.webp)

y ponga el siguiente comando:

    pandoc --extract-media=. jack-audio-rt-y-avl.docx -o README.md

así:

![](images/image_006.webp)

pero por cierto, usted deberá usar el nombre de su archivo, el mío lo tengo sin espacios, pero si el nombre de su archivo tuviera espacios ejemplo: 

mi nombre de archivo.docx

usted deberá escribir en la terminal así:

"mi nombre de archivo.docx"

y el comando sería así:

pandoc --extract-media=. "mi nombre de archivo.docx" -o README.md

y con el archivo de salida, yo le puse de nombre README.md pero usted le puede poner otro, y si le quiere poner varias palabras y con espacios entre ellas ejemplo:

archivo de salida.md

usted deberá escribirlo así:

"archivo de salida.md"

Ahora abra el archivo de salida con ejemplo [Typora Linux](https://facilitarelsoftwarelibre.blogspot.com/2024/01/descarga-typora-linux-portable-beta-gratis.html):

![](images/image_007.webp)

y como vemos el archivo markdown contiene las imagenes que estaban en el blog (html):

![](images/image_008.webp)

ahora, sabía que el archivo creado y la carpeta se pueden poner en github para crear un README:

![](images/image_009.webp)

lo cual es justo lo que he hecho:

![](images/image_010.webp)

mi archivo markdown contiene en github todas las imagenes que tenía en blogger:

<https://github.com/wachin/Como-instalar-un-Kernel-en-Tiempo-Real-en-MX-Linux>

revisen y me dicen

**Nota**: este tutorial también lo tengo en [github](https://github.com/wachin/Linux-WachiManuales/tree/main/html%20a%20markdown/Convertir%20texto%20de%20una%20p%C3%A1gina%20web%20con%20im%C3%A1genes%20a%20markdown%20reteniendolas).

La unica falla es que debajo de las imagenes están los tamaños de la imagen:

![](images/image_011.webp)

### CONSULTAS

**Pandoc convert docx to markdown with embedded images**

<https://stackoverflow.com/questions/39956497/pandoc-convert-docx-to-markdown-with-embedded-images>

<https://stackoverflow.com/a/52593892/10648253>
