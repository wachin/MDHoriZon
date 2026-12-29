---
description: "Detectar dispositivos desconocidos conectados a tu Wi-Fi en Ubuntu o Debian con iwconfig y netdiscover, identificando el router y los móviles."
tags:
  - wifi
  - netdiscover
  - iwconfig
  - seguridad
  - ubuntu
alternate: EN/Wifi/20191128-detectar-intrusos-en-wifi/how-to-detect-wifi-intruders-with-iwconfig-and-netdiscover
---
# Cómo saber si alguien extraño(para robar) se conecta a mi Wi-Fi en Ubuntu, Debian, con iwconfig y netdiscover

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/como-saber-si-alguien-extranopara-robar.html

---

Es necesario que en el ordenador esté conectado al Wi-Fi  

**INSTALAR:**  
Para instalar poner en la terminal:  

    sudo apt install netdiscover

luego poner en la terminal:  

    iwconfig

elegir el que pertenece al Wi-Fi  

en mi caso es:  

![](images/image_001.webp)  

wlan0  

ahora poner en la terminal:  

    sudo netdiscover -i wlan0

y aparecerán los dispositivos:  

![](images/image_002.webp)  

El que dice Samsung (abrir la imágen con clic derecho en una nueva pestaña) es mi celular. Si hubiera otro celular conectado allí aparecería**y sería alguien extraño.** El otro dispositivo es el router  

**Nota 1: La terminal la he maximizado para que al poner el comando pararezca todo**  

**Nota 2:** Si usted tiene un celular y está usando ese mismo Wi-Fi usted debe usarlo mirando Youtube o consultando algo en internet o usando uan app que use internet, esto porque si no lo hace no aparecerá en la lista de los dispositivos  

**Fuente:**  

**Finding IP addresses**  
<https://www.aircrack-ng.org/doku.php?id=find_ip>  
