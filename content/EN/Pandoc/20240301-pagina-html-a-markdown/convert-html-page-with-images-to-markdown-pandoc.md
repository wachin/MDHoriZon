---
description: "Convert an HTML web page with images to local Markdown .md with pandoc on Linux, extracting the images from a docx using --extract-media."
tags:
  - pandoc
  - markdown
  - html
  - libreoffice
  - images
alternate: ES/Pandoc/20240301-pagina-html-a-markdown/pandoc-imagenes-locales
---
# Convert an HTML web page with images to Markdown .md including the images locally, with pandoc on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/convertir-texto-de-una-pagina-web-con-imagenes-a-markdown-reteniendolas.html

---

As a requirement we will use LibreOffice or WPS Office and we need to have pandoc installed, like this:

    sudo apt install pandoc

Now then, I have the text with images from the following Blogger post:

<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

![](images/image_001.webp)

first I must select all the text with the images and copy:

![](images/image_002.webp)

now paste it in LibreOffice:

![](images/image_003.webp)

and save the document as docx:

![](images/image_004.webp)

and open a terminal in the folder where you saved the file, which I named:

jack-audio-rt-y-avl.docx

![](images/image_005.webp)

and put the following command:

    pandoc --extract-media=. jack-audio-rt-y-avl.docx -o README.md

like this:

![](images/image_006.webp)

but by the way, you must use your file's name; mine has no spaces, but if your file's name had spaces, for example: 

mi nombre de archivo.docx

you must write it in the terminal like this:

"mi nombre de archivo.docx"

and the command would be like this:

pandoc --extract-media=. "mi nombre de archivo.docx" -o README.md

and for the output file, I named it README.md but you can give it another name, and if you want to give it several words with spaces between them, for example:

archivo de salida.md

you must write it like this:

"archivo de salida.md"

Now open the output file with, for example, [Typora Linux](https://facilitarelsoftwarelibre.blogspot.com/2024/01/descarga-typora-linux-portable-beta-gratis.html):

![](images/image_007.webp)

and as we see, the markdown file contains the images that were in the blog (html):

![](images/image_008.webp)

now, I knew that the created file and the folder can be put on github to create a README:

![](images/image_009.webp)

which is exactly what I have done:

![](images/image_010.webp)

my markdown file on github contains all the images that I had on blogger:

<https://github.com/wachin/Como-instalar-un-Kernel-en-Tiempo-Real-en-MX-Linux>

check it out and let me know

**Note**: I also have this tutorial on [github](https://github.com/wachin/Linux-WachiManuales/tree/main/html%20a%20markdown/Convertir%20texto%20de%20una%20p%C3%A1gina%20web%20con%20im%C3%A1genes%20a%20markdown%20reteniendolas).

The only flaw is that below the images are the image sizes:

![](images/image_011.webp)

### REFERENCES

**Pandoc convert docx to markdown with embedded images**

<https://stackoverflow.com/questions/39956497/pandoc-convert-docx-to-markdown-with-embedded-images>

<https://stackoverflow.com/a/52593892/10648253>
