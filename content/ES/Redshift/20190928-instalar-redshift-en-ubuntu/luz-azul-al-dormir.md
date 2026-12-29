---
description: "Instalar RedShift en Ubuntu y Debian para ajustar la temperatura de color y evitar el cansancio ocular y la luz azul por la noche."
tags:
  - redshift
  - luz azul
  - cansancio ocular
  - ubuntu
  - debian
alternate: EN/Redshift/20190928-instalar-redshift-en-ubuntu/install-redshift-ubuntu-debian
---
# Cómo instalar RedShift para evitar el cansancio ocular y la luz azúl en la noche (para poder dormir bien), en Ubuntu, Debian

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/08/como-instalar-redshift-para-evitar-el.html

---

En la página de ellos:  

<http://jonls.dk/redshift/>  

dice en inglés:  

> ["Jon Lund Steffensen](http://jonls.dk/about/)  
>    
>  Redshift adjusts the color temperature of your screen according to your surroundings. This may help your eyes hurt less if you are working in front of the screen at night. This program is inspired by [f.lux](http://www.stereopsis.com/flux/) (please see [this post](http://jonls.dk/2009/12/flux-for-linux/) for the reason why I started this project).  
> 
> 
> ##  Project description
> 
> Redshift adjusts the [color temperature](http://en.wikipedia.org/wiki/Color_temperature) according to the position of the sun. A different color temperature is set during night and daytime. During twilight and early morning, the color temperature transitions smoothly from night to daytime temperature to allow your eyes to slowly adapt. At night the color temperature should be set to match the lamps in your room. This is typically a low temperature at around 3000K-4000K (default is 3700K). During the day, the color temperature should match the light from outside, typically around 5500K-6500K (default is 5500K). The light has a higher temperature on an overcast day."

y la traducción es:  

> "Jon Lund Steffensen  
>    
>  Redshift ajusta la temperatura de color de su pantalla de acuerdo con su entorno. Esto puede ayudar a que le duelan menos los ojos si está trabajando frente a la pantalla por la noche. Este programa está inspirado en f.lux (consulte esta publicación por la razón por la que comencé este proyecto).  
>    
> Descripción del Proyecto  
>    
>  Redshift ajusta la temperatura del color de acuerdo con la posición del sol. Se establece una temperatura de color diferente durante la noche y durante el día. Durante el crepúsculo y temprano en la mañana, la temperatura del color cambia suavemente de noche a temperatura diurna para permitir que sus ojos se adapten lentamente. Por la noche, la temperatura del color debe ajustarse para que coincida con las lámparas de su habitación. Esto suele ser una temperatura baja de alrededor de 3000K-4000K (el valor predeterminado es 3700K). Durante el día, la temperatura del color debe coincidir con la luz del exterior, generalmente alrededor de 5500K-6500K (el valor predeterminado es 5500K). La luz tiene una temperatura más alta en un día nublado ". 

**Nota:** Es "K" significa Kelvin.  

Este tutorial funciona para instalarlo en Ubuntu, Linux Mint y otros Linux como Debian y basados en este como [antiX](https://antixlinux.com/)  

**INSTALACIÓN**  
Poner en la terminal:  

    sudo apt-get install geoclue-2.0 redshift-gtk redshift

Luego de que lo ha instalado, para que Redshift se conecte al servicio Geoclue para que automáticamente envergue la hora, ponga en la terminal:  

    touch ~/.config/redshift.conf

y luego poner el siguiente comando:  

    redshift -p

en este paso debe esperar unos minutos hasta que aparezca en la terminal así:  

![](images/image_001.webp)  

al final debe decir: "Brillo", luego si lanzar al programa poniendo el siguiente comando en la terminal:  

    redshift-gtk &

Y la siguiente es una imagen donde explico esos dos ultimos pasos, para evitar que se equivoque:  

![](images/image_002.webp)  

y luego aparece correctamente:  

![](images/image_003.webp)  

y la pantalla cambió de color en la noche.  

**Para iniciarlo automáticamente en Ubuntu**  

Bueno ahorita no tengo a la mano Ubuntu, pero el programa crea en la ruta:  

.config/autostart/  

la siguiente entrada:  

![](images/image_004.webp)  

esto significa que cuando usted apague y vuelva a encender la PC se debería automáticamente activar el programa y funcionar.  

**Nota:** Si usted desea puede con clic derecho ese archivo en un editor de texto abierto y ver lo que dice allí dentro:  

![](images/image_005.webp)  
Ese comando que ve allí es para lanzarlo.   

**Para autoiniciarlo en antiX**  
antiX** es un sistema operativo basado en Debian, por defecto antiX (versión 17.4.1) usa iceWM por defecto. Y para añadirlo al inicio deberá abrir el panel de control:  

![](images/image_006.webp)  

y allí dar clic en los ajustes de iceWM:  

![](images/image_007.webp)  

y allí en la pestaña startup:  

![](images/image_008.webp)  

escribir:  

redshift-gtk &  

así debe quedar:  

![](images/image_009.webp)  

y guarde, reinicie la PC y verá como se activa.  

**Y si lo desea también se puede añadir al inicio de la sesión.-** En vez de como explico arriba se puede añadir al autoinicio de antiX desde la sesión, eso tiene la ventana de que si usa fluxbox u otro de los gestores de ventana que vienen instalados en antiX también se abrirá al inicio, para eso de clic aquí:  

![](images/image_010.webp)  

y siga el mismo procedimiento de arriba, así:  

![](images/image_011.webp)  

pero sólo use una de las dos formas, pues sino se le abrirán dos instancias del programa Redshift.  

**Nota:** Sobre f.lux ice una entrada de cómo instalarlo y configurarlo, además allí explico más cosas para leer, me gustaría que leyera esa entrada. Pero no se puede instalar para Debian y por ende tampoco en antiX pues está basado en Debian (por eso hago este tutorial de Redshift porque si se puede instalar allí)  

Lea:  

**Como instalar f.lux / fluxgui (el software que hace tu vida mejor) en Ubuntu y Debian 9,10 para evitar el cansancio ocular y la luz azúl**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/09/como-instalar-flux-fluxgui-para-evitar-luz-azul.html>  

**Consulta:**  

**How to Install and Use Redshift Ubuntu 16.04**  
https://itsfoss.com/install-redshift-linux-mint/  

**Lecturas Recomendadas:**  
Síntomas del Síndrome Visual Informático-Digital (SVI-D)  
[http://somosoptometristas.com/sintomas-del-sindrome-visual-informatico-digital-svi-d/](http://somosoptometristas.com/sintomas-del-sindrome-visual-informatico-digital-svi-d/)  
Síndrome Visual Informático (SVI) | Eyezen™  
[https://eyezen.es/sindrome-visual-informatico/](https://eyezen.es/sindrome-visual-informatico/)  
Síndrome visual informático - Wikipedia, la enciclopedia libre  
[https://es.wikipedia.org/wiki/S%C3%ADndrome_visual_inform%C3%A1tico](https://es.wikipedia.org/wiki/S%C3%ADndrome_visual_inform%C3%A1tico)  
Computer vision syndrome - Wikipedia  
[https://en.wikipedia.org/wiki/Computer_vision_syndrome](https://en.wikipedia.org/wiki/Computer_vision_syndrome)  
10 Tips for Computer Eye Strain Relief - AllAboutVision.com  
[http://www.allaboutvision.com/cvs/irritated.htm](http://www.allaboutvision.com/cvs/irritated.htm)  
