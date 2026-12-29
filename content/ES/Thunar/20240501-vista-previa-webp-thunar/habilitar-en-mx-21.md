---
description: "Habilitar la vista previa de imágenes webp en Thunar de MX Linux 21 con el thumbnailer de webp, libwebp6, tumbler y Gedit."
tags:
  - thunar
  - webp
  - vista previa
  - mx linux 21
  - tumbler
alternate: EN/Thunar/20240501-vista-previa-webp-thunar/enable-webp-image-previews-in-thunar-mx-linux-21
---
# Cómo habilitar la vista previa para las imagenes en formato webp de Google para Thunar en MX Linux 21

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/como-habilitar-la-vista-previa-para-las-imagenes-webp.html

---

Google ha desarrollado el formato [webp](https://es.wikipedia.org/wiki/WebP) que es un formato para compresión de imágenes mejor que jpg al cuál además le han añadido el soporte para transparencia como png y la imagen ocupa menos tamaño que esta ultima, pero en MX Linux 21 basado en Debian 11 no se ve la vista previa de estas imágenes en Thunar; estos son los pasos para añadir ese soporte. No se si sirva para otro Linux o si en el futuro añadan por defecto la vista previa de imágenes webp a Thunar en las nuevas versiones de MX Linux

![](images/image_001.webp)

### Dependencias

En MX Linux 21 ya vienen instaladas las siguientes dependencias, pero si en su Linux no está, instalar:

    sudo apt install libwebp6 tumbler gedit

`  
`

**Nota:** Si no está en su Sistema Operativo Linux vea si está un paquete solo con el nombre libwebp. Y he añadido a la instalación al editor de textos Gedit para abrir los archivos de texto con el, pero ustedes pueden reemplazarlo con otro

Para integrarlo a Thunar

Ponga en una terminal:

    sudo gedit /usr/share/thumbnailers/webp.thumbnailer

`  
al abrirse el archivo en Gedit añada lo siguiente:`

`  
`

`

    [Thumbnailer Entry]
    Version=1.0
    Encoding=UTF-8
    Type=X-Thumbnailer
    Name=webp Thumbnailer
    MimeType=image/webp;
    Exec=/usr/bin/convert -thumbnail %s %i %o

Guarde y cierre

`

`  
`

Reinicie

#### BASADO EN

WebP Thumbnail Images in Thunar  
<https://spacebums.co.uk/thunar-webp-thumbnails/>
