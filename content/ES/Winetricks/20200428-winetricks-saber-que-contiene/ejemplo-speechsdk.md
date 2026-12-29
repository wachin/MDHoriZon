---
description: "Cómo ver las instrucciones que contiene cada componente de winetricks, usando speechsdk como ejemplo: descargar el script y buscar el nombre."
tags:
  - winetricks
  - wine
  - speechsdk
  - línea de comandos
alternate: EN/Winetricks/20200428-winetricks-saber-que-contiene/winetricks-how-to-find-out-what-it-contains
---
# winetricks cómo saber qué tiene dentro, ejemplo speechsdk

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/winetricks-como-saber-que-tiene-dentro.html

---

Wine tiene un complemento que se llama winetricks el cual tiene como instalar muchos componentes de Windows para hacer que funcionen ciertas aplicaciones de Windows. En esta ocasión tengo curiosidad de saber cuáles son las instrucciones que tiene cada componente y para saberlo hay que hacer así:  

**Descargar winetricks**  
Ponga en la terminal:  

    wget  https://raw.githubusercontent.com/Winetricks/winetricks/master/src/winetricks

esto lo descargará en su HOME, abralo con clic derecho con algún editor de textos, ejemplo:  

![](images/image_001.webp)  

allí en mi caso he buscado el nombre del script el cual es:  

speechsdk  

así:  

![](images/image_002.webp)  

y como ven lo he encontrado   

**CONSULTAS:**  

<https://wiki.winehq.org/Winetricks>  

<https://forum.winehq.org/viewtopic.php?t=30711>  
