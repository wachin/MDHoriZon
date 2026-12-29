---
description: "Tipos de título de las entradas de Blogger (encabezado principal, subtítulo, párrafo) y su equivalente en Markdown, con ejemplos de HTML."
tags:
  - blogger
  - markdown
  - html
  - encabezados
alternate: EN/Blogger/20240801-titulos-blogger-y-markdown/blogger-heading-types-and-markdown-equivalents
---
# Cuales son los tipos de títulos en las entradas de Blogger y su equivalencia con markdown

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/cuales-son-los-tipos-de-titulos-en-las.html

---

Son los siguientes:

![](images/image_001.webp)

Encabezado principal

Encabezado

Subtítulo

Subencabezado

Párrafo

Normal

Al aplicar estos formatos es así:

# Encabezado principal

## Encabezado

### Subtítulo

#### Subencabezado

Párrafo

Normal

Esto en el código HTML que usa Blogger es así:

<h1 style="text-align: left;">Encabezado principal</h1>

<h2 style="text-align: left;">Encabezado</h2>

<h3 style="text-align: left;">Subtítulo</h3>

<h4 style="text-align: left;">Subencabezado</h4>

<p style="text-align: left;">Párrafo</p>

<div style="text-align: left;">Normal</div>

En Markdown, el código HTML se puede representar de la siguiente manera:

# Encabezado principal

## Encabezado 

### Subtítulo 

#### Subencabezado 

Párrafo 

Normal

Donde:

  * En Markdown, los encabezados se crean usando el símbolo #. El número de # determina el nivel del encabezado.
  * Los párrafos en Markdown se crean simplemente escribiendo texto en una línea nueva, sin necesidad de etiquetas especiales.
  * Markdown no tiene una manera directa de especificar alineación de texto como text-align: left;. Por defecto, el texto en Markdown se alinea a la izquierda, así que no es necesario especificarlo.
  * La etiqueta <div> en HTML no tiene un equivalente directo en Markdown. En este caso, como contiene texto normal, simplemente se convierte en una línea de texto.
  * Markdown no distingue entre <p> y texto normal dentro de un <div>. Ambos se representan como líneas de texto separadas.

#### REFERENCIAS

Gruber, J. (2004). Markdown: Syntax. Daring Fireball. <https://daringfireball.net/projects/markdown/syntax>

MacFarlane, J. (2019). CommonMark Spec. CommonMark. <https://spec.commonmark.org/>

Ovadia, S. (2014). Markdown for Librarians and Academics. Behavioral & Social Sciences Librarian, 33(2), 120-124. <https://doi.org/10.1080/01639269.2014.904696>

Xie, Y., Allaire, J. J., & Grolemund, G. (2018). R Markdown: The Definitive Guide. Chapman and Hall/CRC. <https://bookdown.org/yihui/rmarkdown/>

GitHub Docs. (n.d.). Basic writing and formatting syntax. Retrieved August 28, 2024, from <https://docs.github.com/en/github/writing-on-github/basic-writing-and-formatting-syntax>

Cone, M. (2016). Markdown Guide. Leanpub. <https://www.markdownguide.org/>

World Wide Web Consortium (W3C). (2017). HTML 5.2 Recommendation. <https://www.w3.org/TR/html52/>
