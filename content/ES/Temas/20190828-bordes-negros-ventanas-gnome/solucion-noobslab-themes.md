---
description: "Soluciona los bordes negros en ventanas de aplicaciones GNOME como Nautilus y Gedit al usar gestores de ventanas x11 como Fluxbox u Openbox."
tags:
  - temas
  - gnome
  - noobslab
  - fluxbox
  - openbox
alternate: EN/Temas/20190828-bordes-negros-ventanas-gnome/black-borders-around-gnome-windows-noobslab-themes
---
# Bordes negros alrededor de ventanas de aplicaciones de GNOME como Nautilus y Gedit en Gestores de Ventanas x11 /(Fluxbox, JWM, Openbox, etc) SOLUCIÓN: noobslab themes

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/01/bordes-negros-alrededor-de-ventanas-de.html

---

En Ubuntu 18.04 si usted instala otros Gestores o Administradores de Ventanas (WM = Window Manager) como Fluxbox, iceWM, JWM y otros, en aplicaciones de GNOME como Gedit, Monitor del Sistema de GNOME, dconf-editor, Nautilus, etc, aparecerá un borde negro alrededor del programa  

**Ejemplo de mal funcionamiento,Borde Negro en Nautilus:**  

![](images/image_001.webp)  

**Borde negro en Gedit:**  

![](images/image_002.webp)  

la solución es lo que dicen [aquí](https://unix.stackexchange.com/questions/419969/some-gtk-apps-have-black-border-in-plasma). Dicen que esto es causado también por algunos temas, y lo que hay que hacer es ver que temas funcionan y que temas no funcionan.  

**INSTALAR TEMAS NOOBSLAB**  
Aquí hay muchos temas bonitos, la mayoría funciona bien, instalen así:  

    sudo apt-get install synaptic
    sudo add-apt-repository ppa:noobslab/themes
    sudo apt-get update

luego abra synaptic el cual estará instalado entre sus aplicaciones, ponga su contraseña y en "Origen" busque arriba el PPA de noobslab, así:  

![](images/image_003.webp)  

allí instale todos. Como verá en la imágen de arriba los dos de abajo no se me instalaron, salió un mensaje que no eran compatibles  

**CAMBIAR TEMAS EN X11 WM**  
Para cambiar de temas en x11 Windows Manager hay que tener instalado el paquete (o lo puede buscar allí en synaptic, pero si va a usar la terminal debe cerrar synaptic):  

    sudo apt-get install lxappearance

este una vez instalado lo puede lanzar desde la terminal así:  

    lxappearance

aunque también debería estar entre sus aplicaciones.  

Una vez lanzado en la pestaña "Control" están los temas, aquí vea los que causan problemas y los que no.   

Para mis de la lista de abajo los mejores son estos:  

05.3 Canta (SOLUCIÓN moderno)  
06 Flat-Remix-GTK-Darker (SOLUCIÓN moderno)  
10 Stylish (SOLUCIÓN)  
13 vimix (SOLUCIÓN)  

Búsquenlos en las siguientes imágenes:  
04.1 Telinkrin-Buttons-Left (PROBLEMA)  
![](images/image_004.webp)  

04.2 Thinlce (PROBLEMA)  
![](images/image_005.webp)  

04.3 Arrongin-Buttons (PROBLEMA)  
![](images/image_006.webp)  

**Nota:** Este es el de la primer foto  

05.1 Adwaita (no tiene contraste en los bordes)  
![](images/image_007.webp)  

05.2 Breeze (no tiene contraste en los bordes)  
![](images/image_008.webp)  

05.3 Canta (SOLUCIÓN moderno)  
![](images/image_009.webp)  

05.4 Clearlooks (no tiene contraste en los bordes)  
![](images/image_010.webp)  

06 Flat-Remix-GTK-Darker (SOLUCIÓN moderno)  
![](images/image_011.webp)  

07 Materia (no tiene contraste en los bordes)  
![](images/image_012.webp)  

08 Plane (no tiene contraste en los bordes)  
![](images/image_013.webp)  

09 Qogir (no tiene contraste en los bordes)  
![](images/image_014.webp)  

10 Stylish (SOLUCIÓN)  
![](images/image_015.webp)  

11 Seet-Ambar (no tiene contraste en los bordes)  
![](images/image_016.webp)  

12 Ultimate (no tiene contraste en los bordes)  
![](images/image_017.webp)  

13 vimix (SOLUCIÓN)  
![](images/image_018.webp)  

14 vimix-light (no tiene contraste en los bordes)  
![](images/image_019.webp)  

**OTRA SOLUCIÓN**  
Lea lo siguiente:**  

**Temas bonitos para IceWM, Fluxbox, Openbox, JWM y otros para aplicaciones de GNOME (GTK3) - SOLUCIÓN: gnome-look.org**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/05/temas-bonitos-para-x11-wm-en-gnome-apps.html>  

Dios les bendiga  
