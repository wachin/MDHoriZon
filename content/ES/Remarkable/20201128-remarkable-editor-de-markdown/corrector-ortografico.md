---
description: "Instalar Remarkable 1.87, editor de Markdown, en antiX y MX Linux con Debian 10 Buster, con sus dependencias, corrector ortográfico y menú contextual."
tags:
  - remarkable
  - markdown
  - debian 10
  - corrector ortográfico
  - antix
alternate: EN/Remarkable/20201128-remarkable-editor-de-markdown/install-remarkable-1-87-markdown-editor-on-debian-10-buster
---
# Instalar Remarkable 1.87 editor de markdown en Sistemas Linux basados en Debian 10 Buster (antiX, MX Linux)  + Corrector ortográfico

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-instalar-remarkable-en-debian-10.html

---

Este tutorial es para Remarkable 1.87 (A esta fecha 2020-10-04 esta es la solución, luego cuando la actualicen es posible ya no sea necesario hacer esto) en antiX y MX Linux basados en Debian 10 Buster por lo cual debería funcionar en otros Linux basados en este

**VIDEO:**  

[Ver video en YouTube](https://www.youtube.com/watch?v=gJ8JLK1pFDM)

**DESCARGAR:**  
<https://remarkableapp.github.io/linux/download.html>

![](images/image_001.webp)

**Nota:** Instale con gdebi, si no sabe como vea este [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html).   

## **INSTALAR DEPENDENCIAS**

Son algunas las dependencias, entre en la siguiente dirección:

[https://packages.debian.org](https://packages.debian.org/)  

en "Palabra clave" escriba:

gir1.2-webkit-3.0   

en la Distrubución cualquiera cualquiera:

![](images/image_002.webp)  

y luego clic en "Buscar" y de clic en "stretch (oldstable)"  

![](images/image_003.webp)  

allí escoger según la arquitectura que necesiten:  

![](images/image_004.webp)  

en mi caso yo escogí la de 32 bits que es la i386  

![](images/image_005.webp)  

Por todo aquí están las 5 dependencias necesarias:

<https://packages.debian.org/stretch/libicu57>  

<https://packages.debian.org/stretch/libjavascriptcoregtk-3.0-0>  

<https://packages.debian.org/stretch/gir1.2-javascriptcoregtk-3.0>  

<https://packages.debian.org/stretch/libwebkitgtk-3.0-0>  

<https://packages.debian.org/stretch/gir1.2-webkit-3.0>

ese es el orden de instalación, deben usar [gdebi](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html) para instalar cada una  

y luego si al final instalar el deb de Remarkable:  

![](images/image_006.webp)   

**CORRECTOR ORTOGRÁFICO, VARIOS IDIOMAS**   
Para instalar el corrector ortográfico instalen:  

    sudo apt install python3-gtkspellcheck

cierren el programa si lo tenían abierto y luego vuélvanlo a abrir, y si escriben mal una palabra les aparecerá la opción para corregir:  

![](images/image_007.webp)  

si quieren elegir otro idioma de corrección ortográfica:   

![](images/image_008.webp)  

**Cómo hacer que Remarkable aparezca con clic derecho**  
En la versión 1.87 de Remarkable al darle clic derecho a un archivo .md no aparece el icono para abrir, eso es por que le faltan dos líneas a un archivo. Vamos a usar Gedit  

Si no tiene instalado Gedit ponga en la terminal:  

    sudo apt install gedit 

ahora ponga:  

    sudo gedit /usr/share/applications/remarkable.desktop

le aparecerá lo siguiente:  

![](images/image_009.webp)  

ahora copie las siguientes dos líneas:  

MimeType=text/markdown;text/x-rst;  
Keywords=Text;Editor;Markdown;reStructuredText;  

y péguelas allí:  

![](images/image_010.webp)  

y guardar y cerrar:  

![](images/image_011.webp)  

ahora cierre el administrador de archivos que usted usa, yo en mi caso uso Dolphin y a lo que le doy clic derecho a un archivo .md ahora si aparece:  

![](images/image_012.webp)  

Dios le bendiga 
