---
description: "Instalar Solaar en Ubuntu, Linux Mint y otras distribuciones para configurar e invertir la tecla Fn de un teclado Logitech con receptor Unifying."
tags:
  - solaar
  - logitech
  - tecla fn
  - teclado
  - ubuntu
alternate: EN/Keyboard/20180728-tecla-fn-en-logitech/enable-or-disable-fn-key-with-solaar
---
# Activar o Desactivar (Invertir o Conmutar) la tecla Fn en teclados Logitech Unifying Receiver con Solaar en Ubuntu, Linux Mint, etc

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/06/activar-o-desactivar-invertir-o.html

---

Tengo un teclado externo Logitech k400 y estoy cansado de tener que aplastar la tecla Fn para que se activen las teclas F1 a F12  

![](images/image_001.webp)  

La SOLUCIÓN es instalar el programa solaar para configurar mi teclado según necesite, pues como tal vez sepa con un sólo de estos Unifying reveiver se pueden conectar hasta 6 ratones y teclados compatibles: <https://www.logitech.com/en-roeu/product/unifying-receiver-usb>  

Y si usted es usuario de windows se habrá dado cuenta que en la página de ellos están los [drivers para Windows y MAC](http://support.logitech.com/en_us/software/unifying) e incluso un [manual](http://support.logitech.com/en_roeu/article/Connect-your-Logitech-keyboard-with-the-Unifying-receiver) pero no están para Linux, pero si hay: [http://pwr.github.io/Solaar/ ](http://pwr.github.io/Solaar/)  

**INSTALACIÓN:**  
El programa está disponible en los [repositorios de Ubuntu 16.04, 18.04](https://packages.ubuntu.com/search?keywords=solaar&searchon=names&suite=all&section=all), ponga en la terminal:   

    sudo apt-get install solaar

**CONFIGURACIÓN:**  
1.- Necesitas poner el Logitech Unifying Receiver en el puesto USB de su ordenador  
![](images/image_002.webp)  
2.- Encienda su Teclado externo o dispositivo parecido  
3.- Encienda su ordenador  

**PROBLEMAS QUE PUEDE ENCONTRAR:**  
Si usted no sigue los pasos 1 a 2 y 3 **en orden** el programa solaar no detectará su dispositivo por o que deberá cerrar el programa y volverlo a abrir y allí si lo detectará.  

Ejemplo de que no lo detectó:  
![](images/image_003.webp)  

Dele clic en "Quit" para cerrarlo y vuelvalo a abrir (busquelo en el lanzador de tus aplicaciones o ponga en la terminal "solaar"). En la siguiente imágen está cuando ya está abierto:  

![](images/image_004.webp)  

1.- y como ve allí están las opciones, allí aparece el estado de la batería  
2.- Aquí se pueden añadir más dispositivos:  
![](images/image_005.webp)  
3.- Aquí es donde está la opción para invertir la tecla Fn:  
![](images/image_006.webp)  
Es decir cuando usted le da clic se desactiva y se invierte, ahora estarán primero las teclas F1 a F12 que las teclas multimedia  

**CONSULTAS:**  
Switch Fn key state  
<https://unix.stackexchange.com/questions/41647/switch-fn-key-state>  
Logitech Unifying   
<https://es.wikipedia.org/wiki/Logitech_Unifying>  
Para qué sirve y cómo se utiliza la tecla FN o Función:   
[http://www.abueloinformatico.es/verbasicos.php?id=119&titulo=la_tecla_fn_o_funcion](http://www.abueloinformatico.es/verbasicos.php?id=119&titulo=la_tecla_fn_o_funcion)   

Dios les bendiga 
