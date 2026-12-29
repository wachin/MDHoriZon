---
description: "Explicación de qué son los tipos MIME en Linux, los archivos que los definen y cómo consultarlos con file y asociarlos con xdg-mime."
tags:
  - tipos mime
  - mime.types
  - xdg-mime
  - asociaciones de archivos
alternate: EN/Miscellaneous/20240501-archivos-mime-type/what-are-mime-types-in-linux
---
# Qué son los archivos mime type en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/que-son-los-archivos-mime-type-en-linux.html

---

Los archivos MIME (Multipurpose Internet Mail Extensions) en Linux son un tipo de estándar utilizado para describir el contenido de varios tipos de archivos y para definir cómo se deben manejar estos archivos en diferentes aplicaciones. Los tipos MIME especifican la naturaleza y el formato de un archivo o contenido y son esenciales para la correcta interpretación y gestión de datos tanto en correos electrónicos como en transferencias de archivos a través de la web.

### Componentes de los Tipos MIME

Un tipo MIME se compone de dos partes principales:

  1. **Tipo principal**: Indica la categoría general del contenido (por ejemplo, `text`, `image`, `audio`, `video`, `application`).
  2. **Subtipo**: Define el formato específico dentro de la categoría (por ejemplo, `html`, `plain` para `text`; `jpeg`, `png` para `image`).

Un ejemplo de tipo MIME es `text/html`, que indica que el contenido es un documento HTML.

### Archivos MIME en Linux

En los sistemas Linux, los archivos MIME se utilizan principalmente para los siguientes propósitos:

  1. **Identificación de Tipo de Archivo**: Determinan el tipo de archivo y su contenido, lo que permite a las aplicaciones manejar adecuadamente diferentes tipos de archivos. Por ejemplo, un archivo con el tipo MIME `image/png` será reconocido como una imagen PNG.
  2. **Configuración de Aplicaciones Predeterminadas**: Facilitan la configuración de aplicaciones predeterminadas para abrir ciertos tipos de archivos. Esto significa que un archivo PDF (`application/pdf`) se abrirá automáticamente con un lector de PDF configurado.
  3. **Servidor Web y Transferencia de Archivos**: Los servidores web utilizan tipos MIME para indicar el tipo de contenido que están sirviendo a los navegadores. Esto es crucial para la correcta interpretación y visualización de los archivos por parte del navegador web.

### Archivos MIME Comunes en Linux

  1. **/etc/mime.types**: Este archivo contiene una lista de tipos MIME y sus extensiones de archivo asociadas. Es utilizado por diversas aplicaciones para identificar el tipo de contenido basado en la extensión del archivo.
  2. **~/.local/share/mime/packages/**: Similar a `/etc/mime.types`, pero específico para el usuario. Permite al usuario personalizar las asociaciones MIME para su cuenta.
  3. **/usr/share/mime/packages/**: Directorio que contiene descripciones detalladas de tipos MIME y es utilizado por el sistema de archivos para determinar el tipo de un archivo basándose en su contenido y no solo en su extensión.

### Ejemplo de Contenido de un Archivo mime.types

El contenido de un archivo mime.types podría ser algo como esto:

    # Tipo MIME     Extensiones de archivo
    text/html       html htm
    image/jpeg      jpeg jpg
    application/pdf pdf

Copy

### Uso Práctico

#### Verificación de Tipo MIME

Puedes usar el comando `file` con la opción `--mime-type` para verificar el tipo MIME de un archivo:

    file --mime-type archivo.txt

Copy

Creé un archivo con el nombre y extensión archivo.txt y dentro escribí algo, lo guardé y cerré, y abrí una terminal allí y puse el comando:

![](images/image_001.webp)

**Nota:** Imagen en MX Linux 21

retornó:

    archivo.txt: text/plain

Copy

#### Configuración de Aplicaciones Predeterminadas

Para esta explicación debemos tener un archivo y uno o algunos programas que lo puedan abrir, eligiré un PDF y tengo instalado Okular y Evince, además necesitamos instalar el siguiente paquete:

    sudo apt install libfile-mimeinfo-perl

lo pueden instalar también directamente en Synaptic, y allí se ve dos aplicaciones que tiene:

![](images/image_002.webp)

Utiliza el comando `xdg-mime` para asociar un tipo MIME con una aplicación predeterminada:

    xdg-mime default evince.desktop application/pdf

Copy

Esto configura `evince` como la aplicación predeterminada para abrir archivos PDF.

### Conclusión

Los archivos MIME en Linux son esenciales para la correcta identificación y gestión de archivos y su contenido. Facilitan la interoperabilidad entre diferentes aplicaciones y sistemas, asegurando que los archivos se abran con las aplicaciones apropiadas y se interpreten correctamente tanto en el escritorio como en el entorno web.

**REFERENCIAS**

**MIME type**  
<https://htmlcss.fandom.com/wiki/MIME_type>

**Tipos MIME**  
<https://help.dreamhost.com/hc/es/articles/216736088--Tipos-MIME>

**MIME**  
<https://wiki.debian.org/MIME>

**MimeTypesSupport**  
<https://wiki.debian.org/MimeTypesSupport>

**Lista completa de tipos MIME**  
<https://developer.mozilla.org/es/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types>
