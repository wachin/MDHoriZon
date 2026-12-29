---
description: "Gpick, un capturador de color avanzado para Linux: cómo capturar un color del escritorio, ver sus valores RGB y alfa y usarlo en Inkscape."
tags:
  - gpick
  - capturador de color
  - color
  - inkscape
  - linux
alternate: EN/Gpick/20200128-gpick-capturador-color/gpick-advanced-color-picker-for-linux
---
# Gpick un capturador de color avanzado para Linux (Mint, Ubuntu, Debian, Fedora, Deepin, etc)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/gpick-capturador-avanzado-de-color.html

---

Gpick sirve para capturar los colores de alguna parte del escritorio, ejemplo una foto que estemos editando en Gimp, una interfaz de alguna aplicación, o una parte de algo que veamos en un navegador web y queramos saber cuál es su valor para ingresarlo a por ejemplo: Inkscape, Gimp, WPS Office, LibreOffice, etc  
![](images/image_001.webp)  

Gpick - an advanced color picker  
<http://www.gpick.org/>  

**INSTALACIÓN:**  
Poner en una termina:   

    sudo apt-get install gpick

**MODO DE USO**  
En el siguiente ejemplo tengo una foto que la he abierto en Gimp:  

![](images/image_002.webp)  

y quiero saber qué color tiene el tronco de un arbol, para saberlo allí en la imagen de arriba les pongo una flecha :  

![](images/image_003.webp)  

y así habrá capturado el color de la imagen (para salir del modo captura aplaste ESC o aplaste el botón otra vez)  

![](images/image_004.webp)  

ahora le doy clic derecho para que me muestre las opciones en las que me dará los valores:  

![](images/image_005.webp)  

y esto es lo que me dá:  

#704D31  

de estos números usted debe de saber que los primeros dos son **Red**, los dos de en medio **Green**, y los dos últimos **Blue**, así:  

70 = **Red**  
4D = **Green**  
31 = **Blue**  

esto lo puedo poner en Inkscape. En la siguiente imagen daré doble clic en esa opción:  

![](images/image_006.webp)  

allí ustedes ven que hay al final dos valores más, esos son los de Alfa (transparencia), así:  

![](images/image_007.webp)  

y ahora pegando el valor:  

![](images/image_008.webp)  

y verán que automáticamente al final se agregan dos ff:  

![](images/image_009.webp)  

es decir si lo sacamos de allí será:  

#704D31ff  

estos dos números hexadecimales puede que sean o no necesarios en algún programa así que los podrán omitir de ser así  

Dios les bendiga  
