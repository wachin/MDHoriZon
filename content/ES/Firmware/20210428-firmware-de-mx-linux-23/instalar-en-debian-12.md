---
description: "Cómo instalar en Debian 12 el firmware que trae MX Linux 23 XFCE de 32 bits añadiendo el repositorio de MX Linux, cuando falta algún controlador."
tags:
  - firmware
  - mx linux
  - debian 12
  - controladores
  - synaptic
alternate: EN/Firmware/20210428-firmware-de-mx-linux-23/install-mx-linux-23-firmware-on-debian-12
---
# Instalar Firmware instalado en MX Linux 23 XFCE de 32 bits en Debian 12 en caso de que te falte algún controlador

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/firmware-instalado-en-mx-linux-21-de-32.html

---

**Actualización 2025-07-25:** Explico que esta entrada la hice antes de saber que en Debian 12 si le falta algún driver puede instalarlo desde los repositorios de MX Linux y no es necesario instalarlos todos, por favor comprenda esto al leerla, y abajo explico y les dejo una entrada para que vean lo que es lo mejor hacer.

Si usas Debian (este tutorial es sólo para usuarios de Debian) y te falta algún controlador por ser privativo, yo lo soluciono instalando los repositorios de MX Linux e instalando el Firmware que este usa y con eso se soluciona el problema. MX Linux incluye un conjunto de paquetes de firmware que cubren una amplia variedad de dispositivos, lo que puede ayudarte a solucionar problemas relacionados con hardware.  

## Firmware instalado por MX Linux 23 visto en Synaptic  

Una vez que hayas añadido el repositorio de MX Linux, puedes proceder a instalar los paquetes de firmware necesarios. Estos paquetes incluyen controladores para una amplia gama de dispositivos, como tarjetas gráficas, tarjetas de red inalámbrica, controladores de audio y más.

Los paquetes los encontré en Synaptic en MX Linux 23 XFCE buscando la palabra:

firmware

Captura de pantalla parte 1

![](images/image_001.webp)

Captura de pantalla parte 2

![](images/image_002.webp)

antes de poderlos instalar hay que añadir el repositorio de MX Linux, vea la siguiente entrada:

**Instalar el repositorio de MX Linux en Debian 12, 11, 10 y Sistemas Operativos Linux basados en el**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

una vez que tenga instalados los repositorios, le explico que he hecho una lista de instalación para los paquetes que están instalados en MX Linux 23, la cual es esta (pero no lo haga, más abajo explico porqué):

**Comando** de instalación:

    sudo apt install amd64-microcode atmel-firmware \
    	bluez-firmware firmware-amd-graphics firmware-ath9k-htc \
    	firmware-atheros firmware-bnx2 firmware-bnx2x \
    	firmware-brcm80211 firmware-intel-sound firmware-ipw2x00 \
    	firmware-iwlwifi firmware-libertas firmware-linux \
    	firmware-linux-free firmware-linux-nonfree \
    	firmware-misc-nonfree firmware-myricom firmware-netxen \
    	firmware-qlogic firmware-realtek firmware-sof-signed \
    	firmware-zd1211 intel-microcode

de estos los siguientess, los pongo a parte:

    sudo apt install firmware-b43-installer b43-fwcutter \  
        firmware-b43legacy-installer mx-debian-firmware

El comando instalará una colección completa de firmware que debería cubrir la mayoría de los dispositivos comunes.  

**Los paquetes en forma de lista**

  * amd64-microcode
  * atmel-firmware
  * bluez-firmware
  * firmware-amd-graphics
  * firmware-ath9k-htc
  * firmware-atheros
  * firmware-bnx2
  * firmware-bnx2x
  * firmware-brcm80211
  * firmware-intel-sound
  * firmware-ipw2x00
  * firmware-iwlwifi
  * firmware-libertas
  * firmware-linux
  * firmware-linux-free
  * firmware-linux-nonfree
  * firmware-misc-nonfree
  * firmware-myricom
  * firmware-netxen
  * firmware-qlogic
  * firmware-realtek
  * firmware-sof-signed
  * firmware-zd1211
  * intel-microcode
  * firmware-b43-installer
  * b43-fwcutter
  * firmware-b43legacy-installer
  * mx-debian-firmware

Como le explicaba no lo haga, pues me he dado cuenta de que se le puede preguntar a ChatGPT cual de estos firmware instalar para no tener que instalar todos y así el ordenador irá más rápido, vea la siguiente entrada:

**Speed Up Linux instalando Debian 12 Netinstal CD y explico a Mazthertutoriales porqué va más rápido el ordenador**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/carta-para-mazthertutoriales-que-ha-instalado-debian-netinstal-cd-y-xq-es-mas-rapido.html>

Además si deseas, después de instalar el Firmware de MX Linux o algún otro programa, puedes desactivar el repositorio desde Synaptic para que cuando actualices todos los paquetes de tu sistema operativo Linux no se actualicen paquetes del Sistema Operativo Debian, esto por un caso, digo debido he leído de que hay un remoto riesgo de que algo no funcione del todo bien debido a que no han sido hechos específicamente para Debian sino para MX Linux, estas instrucciones están en el tutorial de cómo instalar los repo de MX.
