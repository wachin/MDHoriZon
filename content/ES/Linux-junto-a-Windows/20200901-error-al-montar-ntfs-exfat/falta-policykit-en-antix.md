---
description: "Solución para montar particiones NTFS o exFAT en antiX, Ubuntu y Debian sin PolicyKit: instalar policykit-1-gnome y añadirlo al inicio."
tags:
  - policykit
  - ntfs
  - exfat
  - antix
  - gestor de ventanas
alternate: EN/Linux-next-to-Windows/20200901-error-al-montar-ntfs-exfat/cannot-mount-ntfs-exfat-partition-policykit
---
# No se puede montar partición NTFS o exFAT de Windows en antiX, o si usa iceWM, fluxbox, openbox y otros x11 window manager en Ubuntu, basados en este y Debian y basados en ese, porque no está instalado PolicyKit

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/09/no-se-puede-montar-particion-exfat-o-ntfs-en-ubuntu-debian-o-bsados.html

---

En mi ordenador uso Dual Boot y tengo instalado Linux y Windows. Como primero se instala generalmente Windows para luego instalar Linux en Windows 7 creé una partición de gran tamaño para allí poner videos, audios, instaladores, ejecutables y otros archivos pesados, a esta partición le puse el nombre de: "**Contenedor** " y la creé con el formato exFAT **

**Consejo.-** En mis pruebas me funciona mejor una partición tipo **exFAT** que una NFTS porque no me da error con ningún tipo de archivo al acceder a ella desde Linux o desde Windows (pues mi objetivo es ese). Pero en este tutorial da igual si sea formato exFAT o NTFS

## ¿A quién va dirigido este tutorial?

A Sistemas Operativos Linux donde ustedes hayan instalado alguno de los siguientes Gestores de ventanas:  

  * fluxbox
  * openbox
  * icewm
  * jwm
  * etc  

allí si ustedes mismos han instalado alguno de esos Gestores de Ventana lo más probable es que no funcione el poder montar una particion NTFS o exFAT (exepto que use un Sistema Operativo Linux donde va venga bien configurado alguno de esos Gestores de Ventana)  

## Mensajes de error 

La siguiente imagen es de antiX 19.3 de 64 bits (usando iceWM) en un ordenador de escritorio emachines:

![](images/image_001.webp)

el sistema operativo viene por defecto con el administrador de archivos spacefm, yo no lo uso pero esa es la captura de pantalla tratando de acceder a la partición

En este tutorial estoy usando Dolphin, si quieren instalarlo en antiX o MX Linux vean esta [entrada](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html). 

La imagen siguiente se muestra la partición a la que no puedo acceder:

![](images/image_002.webp)

y al darle clic:

![](images/image_003.webp)

**Nota:** En los administradores de archivo:

- Nemo  
- Caja  
- Thunar

no aparece el nombre de la partición, por eso les pongo a Dolphin pues si aparece.

## SOLUCIÓN: Instalar policykit-1-gnome

Este paquete viene por defecto instalado en [Ubuntu](https://ubuntu.com/) y sus [sabores oficiales](https://ubuntu.com/download/flavours), dar clic en el siguiente enlace:

<https://packages.ubuntu.com/policykit-1-gnome>

usted debe instarlo si usa Ubuntu o algún sabor o basado en este o algún Sistema Operativo Debian  

Para instalarlo desde la terminal así:

    sudo apt install policykit-1-gnome

o para instalarlo desde synaptic búsquelo así:

![](images/image_004.webp)

una vez instalado podemos ver en la descripción:

![](images/image_005.webp)

estas palabras:

> PolicyKit-gnome provides a D-Bus session bus service that is used to  
> bring up authentication dialogs used for obtaining privileges.

cuya traducción es:

> PolicyKit-gnome proporciona un servicio de bus de sesión D-Bus que se utiliza para abrir los cuadros de diálogo de autenticación utilizados para obtener privilegios.

por eso para poder abrir la partición de Windows necesitamos que este servicio se esté ejecutando en segundo plano, para eso necesitamos ejecutar una linea de allí:

![](images/image_006.webp)

la línea es esta:  

    /usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1

otro ejemplo de uso:

el nombre de esta lista es invariable desde Xenial hasta la fecha de hacer este tutorial y están desarrollando Hirsute  

### Para Debian

Pueden revisar en la página web de los paquetes de Debian:

<https://packages.debian.org/policykit-1-gnome>

allí den clic en el paquete de alguna liberación de Debian y luego clic en:

![](images/image_007.webp)

En Synaptic en los archivos instalados también encontrarán la línea:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1  

lo mismo que en Ubuntu, así que todos los Sistemas Operativos basados en Debian también lo podrán ejecutar si es que lo necesitaren como en este caso.

## Activando el diálogo de autenticación

Ponga en la terminal esa línea:

![](images/image_008.webp)

ahora si al tratar de acceder otra vez:

![](images/image_009.webp)

y pongo mi contraseña

en antiX es la contraseña de usuario normal

en MX Linux me pide la contraseña Root

en basados en Ubuntu debería pedirle la contraseña normal

![](images/image_010.webp)

### Además de policykit-1-gnome hay otros

Para otros Entornos de escritorio como KDE, LXQT han desarrollado:

![](images/image_011.webp)

## Instalar Discos

Gnome Discos después de poner la línea anteriormente explicada funcionará, se podrán montar las particiones con Discos (este programa sirve para administrar las particiones, yo a veces lo uso)  

se instala con:

    sudo apt install gnome-disk-utility

esta aplicación está en los repositorios de Ubuntu:

<https://packages.ubuntu.com/gnome-disk-utility>

y en Debian desde:

<https://packages.debian.org/gnome-disk-utility>   

Se puede instalar también en synaptic buscando la palabra

gnome disks

![](images/image_012.webp)

en las propiedades, el ejecutable se llama así:

![](images/image_013.webp)

una vez instalado,para abrirlo en antiX búsquelo en los programas instalados:

![](images/image_014.webp)

también se puede buscar en el lanzador de aplicaciones:

![](images/image_015.webp)

con el nombre Discos:

![](images/image_016.webp)

en otros sistemas operativos búsquelo de manera semejante

También si desea lanzarlo desde la terminal lo puede lanzar así:

    gnome-disks

y de clic en su partición, en mi caso así:

![](images/image_017.webp)

y me muestra el diálogo de autenticación:

![](images/image_018.webp)

pongo mi contraseña y listo, la puedo ver en los administradores:

Thunar:

![](images/image_019.webp)

Nemo:

![](images/image_020.webp)

Caja:

![](images/image_021.webp)

etc.

## Añadiendo el lanzador del servicio de policykit-1-gnome al inicio de x11 wm  

Bueno aquí viene algo complicado, en los gestores de ventanas x11 (en inglés x11 window manager) como son [iceWM](http://www.icewm.org/) ([antiX](https://antixlinux.com/) lo usa por defecto), [fluxbox](http://fluxbox.org/) (viene pre-instalado y configurado en[ MX Linux](https://mxlinux.org/)),y otros como: 

[Sawfish](http://sawfish.wikia.com/), [wm2](http://www.all-day-breakfast.com/wm2), [StumpWM](http://www.nongnu.org/stumpwm/), [Waimea](http://www.freedesktop.org/Software/waimea), [xmonad](http://xmonad.org/), [Window Maker](http://www.windowmaker.info/), [9wm](http://unauthorised.org/dhog/9wm.html), [awesome](http://awesome.naquadah.org/), [AfterStep](http://www.afterstep.org/), [Scwm](http://scwm.sourceforge.net/), [Blackbox](http://blackboxwm.sourceforge.net/), [Fluxbox](http://fluxbox.org/), [dwm](http://www.suckless.org/wiki/dwm), [FVWM](http://fvwm.org/), [JWM](http://www.joewing.net/programs/jwm/), [wmii](http://www.suckless.org/wmii/), [Openbox](http://www.icculus.org/openbox/), [WindowLab](http://nickgravgaard.com/windowlab/)

y otros más ver en:

**Comparison of X window managers - Wikipedia**  
<https://en.wikipedia.org/wiki/Comparison_of_X_window_managers>

también hay una lectura interesante en (sólo que hay que registrarse para leerla toda, pero con la primer pagina basta):

**Gestor De Ventanas X11 - Informe de Libros - JoseHyuk**  
<https://www.clubensayos.com/Tecnolog%C3%ADa/Gestor-De-Ventanas-X11/371928.html>   

añadir un programa para que se cargue al inicio para no tener que cargarlo manualmente (poner el comando en una terminal y ejecutarlo) es algo complicado porque en cada uno de esos gestores de ventanas es distinto

### **Añadiendo policykit-1-gnome al inicio de iceWM**

 _**Nota:** El único Sistema Operativo que conozco hasta ahora donde venga pre-instalado es antiX donde ya viene configurado y en las configuraciones del sistema es fácil añadir programas al inicio._

Pero si usted no usa antiX y si usted desea instalarlo ponga en la terminal:

    sudo apt install icewm

una vez lo ha instalado vea si está creada la carpeta:

.icewm

para ver los archivos ocultos en los siguientes administrador de archivos aplastar los siguientes atajos de teclado:  

Thunar **Ctrl + H**

Nemo **Ctrl + H**

Caja **Ctrl + H**  

Nautilus **Ctrl + H**

PCmanFM**Ctrl + H** **

Dolphin **Alt + .**

Krusader **Alt + .**   

Double Commander **Ctrl + .**

Cualquiera de esos puede usar usted. En mi caso usando MX Linux 19.3 si aparece la carpeta:

![](images/image_022.webp)

eso porque yo tengo una especial con configuraciones que me gustan, pero si no está esa carpeta poner en la terminal [lo siguiente](https://wiki.archlinux.org/index.php/IceWM_(Espa%C3%B1ol)#Configuraci%C3%B3n):

    mkdir ~/.icewm/  
    cp -R /usr/share/icewm/* ~/.icewm/

![](images/image_023.webp)

Esos comandos copiarán los archivos de configuración de ejemplo y los pegarán en su Carpeta Persona (o también llamada HOME), y ahora si si entrar en la carpeta

.icewm   

**Archivo de autoarranque.-** Para crear este archivo ponga en la terminal:

    touch ~/.icewm/startup  
    chmod +x ~/.icewm/startup

![](images/image_024.webp)

como está en blanco lo más fácil es arrastrarlo a algún editor de texto, ejemplo a Gedit:

![](images/image_025.webp)

y una vez abierto allí colocar la línea y al final un signo [&](https://es.wikipedia.org/wiki/%26) así:

/usr/lib/policykit-1-gnome/polkit-gnome-authentication-agent-1 &  

y debe quedar así:

![](images/image_026.webp)  

y guardar

Ahora si la proxima vez que usted encienda su ordenador automaticamente se hechará a andar ese programa sin usted verlo. 

También puede añadir allí más programas, como a continuación en Fluxbox explico al final:   

### **Añadiendo policykit-1-gnome al inicio de fluxbox**

Es parecido a iceWM, bueno en MX Linux 19.3 ya viene configurado todo, sólo hay que entrar en:

![](images/image_027.webp)

allí abrir con clic derecho y un editor de texto el archivo startup:

![](images/image_028.webp)

aunque en MX Linux 19.3 ya viene incluido esa línea:

![](images/image_029.webp)

y bueno lo difícil es si alguien quiere configurarlo desde cero

## Usando Fluxbox desde cero, añadiendo polkit   

después de haber instalado fluxbox

sudo apt install fluxbox

reinicie el ordenador y entre en fluxbox (lastimosamente en los diferentes sistemas operativos es diferente como se entra) y una vez dentro cierre seción y vuelva a entrar, debería haber sido creado la carpeta

.fluxbox

en su HOME y allí dentro debería estar la carpeta startup, pero sino  

Me puse a revisar un tutorial de Arch Linux:

**Fluxbox (Español) - ArchWiki**  
<https://wiki.archlinux.org/index.php/Fluxbox_(Espa%C3%B1ol)>

![](images/image_030.webp)

allí dice que los archivos de configuración están en:

/usr/share/fluxbox

y revisando el paquete en Ubuntu:

<https://packages.ubuntu.com/fluxbox>

y viendo la lista de los archivos:

<https://packages.ubuntu.com/bionic/fluxbox>  

![](images/image_031.webp)

<https://packages.ubuntu.com/bionic/i386/fluxbox/filelist>

dice que están en:

/etc/X11/fluxbox/  

![](images/image_032.webp)

el que faltaría es:

.fluxbox/startup

pero se lo podría crear así como en iceWM o incluso manualmente con algún editor de texto.

**Nota:** Si usan MX Linux en esa ubicación no están los archivos sino en el paquete mx-fluxbox-data en /etc/skel/.fluxbox/  

Bueno configurar Fluxbox desde cero ha de ser dificil, prefiero usarlo en MX Linux

**Programas que he añadido al startup de Fluxbox.-** Por el momento he añadido estos: 

![](images/image_033.webp)

Y aquí les pongo la descripción:   

**ksnip.-** Capturador de pantalla  
**xfce4-notes.-** Para tomar notas, se instala con: sudo apt install xfce4-notes  
**numlockx.-** Es para activar el teclado numérico que trae incorporado mi laptop Dell Inspiron 1750, se instala con: sudo apt install numlockx  
**xinput-gui.-** Es para configurar diferentes mouses o touchpad conectados a mi ordenador, se instala con [este tutorial](https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html)  
**xfce4-terminal.-** Es la terminal de XFCE**,** se instala con: sudo apt install numlockx

**Nota:** Es posible que no puedan montar una particion porque el kernel no tenga soporte, vean la siguiente entrada:

**No se puede montar partición exFAT en algún tipo de Linux porque el Kernel no tiene soporte**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/02/no-se-puede-montar-particion-exfat-en-kernel-linux.html>

Dios les bendiga  
