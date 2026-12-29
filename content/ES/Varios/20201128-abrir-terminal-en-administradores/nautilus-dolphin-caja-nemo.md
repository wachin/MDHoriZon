---
description: "Cómo añadir la opción Abrir terminal aquí en Nautilus, Dolphin, Caja, Nemo, Krusader, Double Commander, PCmanFM y Thunar con paquetes de Debian."
tags:
  - terminal
  - gestores de archivos
  - nautilus
  - dolphin
  - thunar
alternate: EN/Miscellaneous/20201128-abrir-terminal-en-administradores/open-terminal-here-file-managers
---
# Abrir terminal aquí con administradores de archivos: Nautilus, Dolphin, Caja,  Nemo, Krusader, Double Commander, PCmanFM, Thunar

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html

---

Para el facilitar el uso de la terminal en Linux los desarrolladores de los diferentes Administradores de Archivos han añadido la posibilidad de abrir terminal aquí  

**Abrir terminal aquí para Nautilus**  
Debemos de instalar el siguiente paquete:  

    sudo apt install nautilus nautilus-extension-gnome-terminal

y funciona dando clic derecho en un lugar vacio:  

![](images/image_001.webp)  

y se abre la terminal de Gnome:  

![](images/image_002.webp)  

Si no le gusta el color blanco de la terminal de Gnome (sería en Debian 10) usted en las preferencias puede cambiarle y dejarle el color negro de fondo y las letras blancas si así lo quisiera:  

![](images/image_003.webp)  

este paquete a esta fecha 20200209 está disponible desde [bionic](https://packages.ubuntu.com/nautilus-extension-gnome-terminal)(18.04) hasta focal. En Debian [Buster](https://packages.debian.org/nautilus-extension-gnome-terminal) también  

**Abrir terminal aquí para Dolphin**  
En Sistemas Operativos Linux hechos con KDE como son Kubuntu, KDE Neon, etc, no es necesario hacer nada puesto que allí ya viene instalado todo lo necesario, pero en Sistemas Operativos Linux que no están basados en KDE si es necesario hacerlo. Poner en la terminal:  

    sudo apt install dolphin konsole

configura Dolphin así:  

![](images/image_004.webp)  

allí añadir la terminal:  

![](images/image_005.webp)  

**Nota:** También lo puede ubicar a la izquierda o derecha, para eso se usan las flechas arriba y abajo   

y estando ubicados en el lugar donde uno necesita abrir la terminal dar clic en:  

![](images/image_006.webp)  

**Poner buen tamaño de letras a Konsole**  
Konsole por defecto a mi no me gusta como se ve, así que le personalizo el aspecto, puede ver cómo hacerlo [aquí](https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html).  

**Instalar todos los paquetes necesarios para Konsole**  
Además es necesario instalar varios paquetes [más](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html) para que todo funcione bien.  

**Abrir aquí para Caja**  
Poner en la terminal el siguiente comando:  

    sudo apt install caja caja-open-terminal mate-terminal

![](images/image_007.webp)  

y se abrirá el terminal de Mate:  

![](images/image_008.webp)  

a esta fecha 20200209 está disponible desde [xenial](https://packages.ubuntu.com/caja-open-terminal) (16.04) hasta focal. Y en Debian desde [jessie](https://packages.debian.org/caja-open-terminal) hasta el mas reciente.  

**Consulta:**  
caja-open-terminal extension not working · Issue #32 · mate-desktop/caja-extensions  
<https://github.com/mate-desktop/caja-extensions/issues/32>  

**Abrir terminal aquí en Nemo**  
Por defecto viene integrada esa opción, pero necesita gnome-terminal:  

    sudo apt install nemo gnome-terminal

y para abrir la terminal aquí entrar en algún directorio y dar clic derecho en un lugar vacío:  

![](images/image_009.webp)  

**Abrir terminal aquí para Krusader**  
Poner en la terminal  

    sudo apt install krusader konsole

y se usa así:  

![](images/image_010.webp)  

**Abrir terminal aquí para Double Commander**  
Poner en la terminal  

    sudo apt install doublecmd-gtk

y así abrir la terminal aquí:  

![](images/image_011.webp)  

y está integrada la opción, y a mi me abre la terminal Roxterm, pero yo estoy usando en este tutorial [antiX19](https://antixlinux.com/) y aquí está instalado por defecto ese emulador de terminal, lo cual me hace llegar a la conclusión que Double Commander abrirá la Terminal por defecto de su sistema operativo Linux  

**Abrir terminal aquí para PCmanFM**  
Poner en la terminal  

    sudo apt install pcmanfm

y así abrir la terminal aquí:  

![](images/image_012.webp)  

y a mi me abre la terminal Roxterm lo cual me hace llegar a la conclusión que PCmanFM así como el anterior abrirá la Terminal por defecto de su sistema operativo Linux  

**Abrir terminal aquí en Thunar**  

Poner en la terminal  

    sudo apt install thunar xfce4-terminal

y así se abre:  

![](images/image_013.webp)  

y a mi me abre la terminal Roxterm lo cual me hace llegar a la conclusión que PCmanFM así como el anterior abrirá la Terminal por defecto de su sistema operativo Linux, Pero les pongo que instalen la terminal de XFCE puesto que Thunar es de [XFCE](https://docs.xfce.org/xfce/thunar/the-file-manager-window)

que Dios les bendiga  
