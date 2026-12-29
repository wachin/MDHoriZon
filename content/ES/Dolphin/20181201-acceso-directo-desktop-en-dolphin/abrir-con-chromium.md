---
description: "Cómo abrir un acceso directo .desktop de Internet en Dolphin4 y cómo elegir Chromium, Chrome u Opera como navegador predeterminado."
tags:
  - dolphin
  - kde
  - chromium
  - accesos directos
  - kdeglobals
alternate: EN/Dolphin/20181201-acceso-directo-desktop-en-dolphin/open-desktop-shortcut-with-chromium-in-dolphin4
---
# Cómo abrir un acceso directo de Internet de Linux ".desktop" (creado por "Save as Shortcut") con el Navegador Chromium o Google Chrome en Dolphin4

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/como-abrir-un-archivo-de-acceso-directo.html

---

Cuando hago una consulta y quiero guardarla en mi Biblioteca _(conformada por Carpetas en mi Ordenador)_ la guardo como un archivo de acceso directo de Internet de Linux el cual tiene la extensión ".desktop" _(hacer esto es para mi es mejor que guardar la consulta como un archivo HTML porque ocupa mucho espacio, en cambio un enlace pesa menos espacio, uff casi nada)_  

Estos archivos los creo con la extensión:  

**Save as Shortcut - Chrome Web Store**  
<https://chrome.google.com/webstore/detail/save-as-shortcut/flehofiklehmnnolpjcamplcnmhgcbkk>  

Esa extensión sirve tanto para los Navegadores Web Chromium o Google Chrome o Firefox y crea archivos de acceso directo de Internet para Windows, MAC y Linux. Pero en este post me limitaré a Linux  

**Navegador Web que abren por defecto archivos ".desktop" en los administradores de archivos Nautilus, Caja, Nemo**  
El navegador que usted tenga por defecto en su sistema operativo será el que al darle doble clic a un archivo .desktop lo abra en Nautilus, Caja o Nemo. Ejemplo, en la siguiente imagen tengo dos enlaces directos a páginas de internet vistos desde el administrador de archivos Nautilus:  

![](images/image_001.webp)  

al darle clic y ENTER a uno de ellos me abrirá en mi caso a Chromium pues yo lo tengo seleccionado en mi sistema operativo Linux como mi navegador Web Predeterminado. Vea las siguientes entradas:  

**Poner a Google Chrome o Chromium como Navegador Web Predeterminado (default)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/10/poner-google-chrome-o-chromium-como.html>  

**Cómo poner a Firefox como Navegador Web predeterminado (Default))**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/10/como-poner-firefox-como-predeterminado.html>  

**El problema**  
Sucede que yo no uso los sistemas operativos Kubuntu ni KDE Neon ni ningún sistema operativo basado en KDE por lo cual al configurar mi navegador Web predeterminado esta configuración no llega hasta Dolphin4 por no estar integrado al sistema operativo, y lo mismo ocurre con otros [derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), etc, por lo cual la única forma de configurar a Dolphin 4 para que abra por defecto al Navegador Web que yo quiero al momento de dar clic y ENTER (o doble clic) a un acceso directo de Internet ".desktop" es editando el archivo "kdeglobals". Para hacerlo ponga en la terminal (sino tiene instalado gedit instálelo) lo siguiente:  

    gedit ~/.kde/share/config/kdeglobals

allí añada esta línea para Chromium:  

    **[General]
    BrowserApplication[$e]=!chromium-browser**

o esta para que se abra Google Chrome:  

    **[General]
    BrowserApplication[$e]=!google-chrome-stable**

o esta para que se abra Opera:

    **[General]
    BrowserApplication[$e]=!opera**

**Ejemplo**  
aquí le pongo la siguiente imágen para Chromium, para que vea el antes:  
![](images/image_002.webp)  
y aquí el después:  

![](images/image_003.webp)  

No se olvide de guardar, luego cierre a Dolphin4 y vuelvalo a abrir y haga la prueba.  

**Nota:** Esta línea se puede añadir porque se supone que usted no está usando Kubuntu, ni KDE Neon, ni ha instalado el paquete "plasma-desktop".  

**Nota Final:** Si usted desea saber cuál es el archivo lanzador de su aplicación navegador Web, con su administrador de archivos diríjase a la siguiente ruta:  

/usr/bin  

si usa nautilus, Ubuntu 18.04 en los repositorios está la versión 3.26.4, en esta versión yo llego así:  
![](images/image_004.webp)  
luego:  
![](images/image_005.webp)  
luego:  
![](images/image_006.webp)  
allí aplaste "Ctrl + F" y escriba el nombre de su navegador y encontrará su lanzador  
![](images/image_007.webp)  
alguna pregunta me dicen  

Dios les bendiga  
