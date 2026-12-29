---
description: "Instala Ksnip 1.10.1 en MX Linux 21 o Debian y configura el guardado de capturas en formato webp, además de las vistas previas en Thunar y Dolphin."
tags:
  - ksnip
  - webp
  - mx linux
  - thunar
  - dolphin
alternate: EN/Ksnip/20240501-habilitar-webp-con-ksnip/enable-webp-images-with-ksnip-1-10-1
---
# Habilitar el formato de imágenes webp de Google instalando Ksnip 1.10.1 en MX Linux 21, 23 o Debian

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/habilitar-el-formato-de-imagenes-webp-en-ksnip.html

---

Google ha desarrollado el formato [webp](https://es.wikipedia.org/wiki/WebP) que es un formato para compresión de imágenes mejor que jpg al cuál además le han añadido el soporte para transparencia como png y la imagen ocupa menos tamaño que esta ultima, pero en MX Linux 21 basado en Debian 11 al instalar Ksnip no se puede guardar las imagenes en webp. Estos son los pasos para habilitar el soporte

Instale la versión 1.10.1 desde el instalador de MX pues es la versión que tiene habilitado el usar .webp:

![](images/image_001.webp)  

y   

![](images/image_002.webp)  

Siga los pasos del siguiente tutorial:

**Cómo instalar ksnip 1.10.1 en MX Linux 21 desde Test Repo**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/01/como-instalar-ksnip-110-en-mx-linux-21.html>

luego abra Ksnip (si antes había instalado una versión anterior y la tenía abierta cierrela y vuelvala a abrir)

## Configurar Ksnip para guardar por defecto las imágenes en webp

Les cuento que yo he configurado Ksnip para que guarde las imagenes por defecto en otra carpeta, en "Imágenes" si le parece bien de clic en:

**Opciones > Configuración > Guardado**

y allí en examinar

![](images/image_003.webp)

allí buscar la carpeta en que queramos que se guarden las imágenes

además yo he borrado la parte que dice:

ksnip

porque me ocupa mucho espacio en el nombre del archivo, me queda así:

![](images/image_004.webp)

ahora, para que el programa nos guarde automáticamente en:

webp

sólo debemos borrar png y escribir allí webp

![](images/image_005.webp)

y aceptar

Con esto el programa cada captura que hagamos la guardará como webp, si queremos volver a dejar como estaba borramos webp y escribimos png, así mismo si usted quisiera que el programa use otro formato de imagen

### Vista previa de archivos de imagen webp en Thunar

Si ustedes desean que Thunar vea la vista previa de los archivos webp vean el siguiente tutorial:

**Cómo habilitar la vista previa para las imagenes en formato webp de Google para Thunar en MX Linux 21**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/05/como-habilitar-la-vista-previa-para-las-imagenes-webp.html>

### Vista previa de archivos de imagen webp en Dolphin

Dolphin en Debian 12 ya tiene activado por defecto el ver imagenes webp

![](images/image_006.webp)

Dios les bendiga

### CONSULTA

Which image-viewers in Linux support the `webp` image format?  
<https://askubuntu.com/questions/544254/which-image-viewers-in-linux-support-the-webp-image-format>
