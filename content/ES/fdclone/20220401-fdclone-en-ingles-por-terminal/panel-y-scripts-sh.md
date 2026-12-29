---
description: "Poner fdclone (administrador de archivos para terminal) en inglés, usar un solo panel y ejecutar scripts .sh, y salir de nano en MX Linux 21."
tags:
  - fdclone
  - terminal
  - administrador de archivos
  - nano
  - mx linux
alternate: EN/fdclone/20220401-fdclone-en-ingles-por-terminal/fdclone-in-english-single-panel-and-shell-scripts
---
# Cómo poner en Inglés (está en japonés y no tiene español) a fdclone (administrador de archivos para Terminal) + poner en un panel + ejecutar scripts .sh

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/como-poner-en-ingles-a-fdclone.html

---

Yo necesitaba un administrador de archivos para consola para Linux y que tuviera un panel no dos como algunos que hay, y este si tiene cómo poner solo un panel, además de cómo ejecutar scripts   

Y según lo que he visto es que fdclone es para mi el mejor administrador de archivos para terminal

## INSTALACIÓN

    sudo apt install fdclone

**Nota:** El siguiente tutorial está hecho en MX Linux 21 de 32 bit y fdclone versión 3.01 

Para iniciar fdclone estándo en una terminal ponga:  

    fd

y se abrirá. También si usted está ubicado en la terminal en alguna ruta allí se abrirá   

## PONER EN INGLÉS   

Las opciones más importantes por defecto están en Japonés, y no hay español, sino solo en inglés disponible:

![](images/image_001.webp)

a esas opciones de la imágen de arriba se llega aplastando la tecla:

s

Les pongo esa imagen sólo para que vean que es un idioma oriental.  

y para poner en Inglés, aplaste en su teclado:

Shift +e

![](images/image_002.webp)

y con la flecha abajo diríjase hasta abajo hasta:

LANGUAGE

**Nota:** Se demorará un poco en llegar pues hay varias opciones   

y debe allí dar ENTER:  

![](images/image_003.webp)

por defecto estará en UTF-8

![](images/image_004.webp)

ahora con la flecha izquierda de su teclado vaya hasta 英語 (significa ese Kanji: "Inglés"):

![](images/image_005.webp)

al hacer esto las opciones ahora están en inglés:

![](images/image_006.webp)

Cierto, con las fechas derecha o izquierda se puede mover a las otras opciones:

![](images/image_007.webp)

para guardar los cambios, llegue hasta "Save" (también se puede llegar a cada opción aplastando en el teclado la tecla correspondiente en Mayúscula,):

![](images/image_008.webp)

allí con la flecha para abajo llegue hasta "Save" de de ENTER:

![](images/image_009.webp)

al dar ENTER dice lo siguiente:

![](images/image_010.webp)

el archivo se llamará:

~/.fd2rc

de ENTER otra vez y le preguntará:

_Select the item to save. (Cancel with Space)_

lo cual significa:

_Seleccione el item a guardar (Cancele con Barra Espaciadora)_  

![](images/image_011.webp)

y ya está grabado:  

![](images/image_012.webp)

lo pueden ver al mostrar los archivos ocultos en por ejemplo el administrador de archivos Thunar, en la siguiente imagen en la vista de lista en HOME:

![](images/image_013.webp)

## MODO DE USO  

Yo lo quería para usar con un solo panel y para ejecutar scripts .sh, para eso hay que aplastar en el teclado:  

1: Para poner un solo panel   
x: Para ejecutar un archivo binario o script (estando encima de él claro)

## CÓMO SALIR DEL MODO DE EDICIÓN DE NANO EN ARCHIVO DE TEXTO, SCRIPT, ETC  

Si usted se pone encima de un archivo de texto.txt, script.sh, markdown.md u otro archivo que se pueda ejemplo editar aparte con algún editor de texto, ese archivo también lo podrá abrir nano

Ejemplo en el siguiente script:

![](images/image_014.webp)

al darle ENTER se pondrá en modo de edición, puedo salir con: 

q

o si guiero editar con:

v  

![](images/image_015.webp)

y he borrado un texto de allí que no quería:

![](images/image_016.webp)

y para salir y guardar al mismo tiempo lo más rapido es poner:

Ctrl + X

y aparece así:

![](images/image_017.webp)

como me pregunta si quiero guardar le pongo que sí o sea aplasto la tecla:

s  

ahora aparece así (allí me avisa sobre el fichero en que va a ser escrito) y doy ENTER :

![](images/image_018.webp)

y me aparece así:

![](images/image_019.webp)

y como se explica en la imagen de arriba se sale con:

q  

Y eso es todo para salir y guardar, o si usted no quiere guardar le pone que no (en el paso anterior)  

**Nota:** Esto sucede con nano solo aquí porque está dentro de fdclone  

Dios les bendiga

## LECTURAS RECOMENDADAS  

FDclone exDebian  
<https://exdebian.org/wiki/fdclone>  

FDclone: Gestor de archivos ligero | Desde Linux  
<https://blog.desdelinux.net/fdclone-gestor-de-archivos-ligero/>

How to Save and Exit in Nano Editor? [A Beginner's Guide]  
<https://monovm.com/blog/how-to-save-and-exit-in-nano-editor/>

Comandos Nano: y otros atajos imprescindibles | Arsys  
<https://www.arsys.es/blog/comandos-nano>   
