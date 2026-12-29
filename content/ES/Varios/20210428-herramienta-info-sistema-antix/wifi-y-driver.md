---
description: "Cómo usar la herramienta de información del sistema de antiX 17 para ver los dispositivos de red y encontrar el driver Wi-Fi Broadcom."
tags:
  - antix
  - información del sistema
  - wifi
  - broadcom
  - controladores
alternate: EN/Miscellaneous/20210428-herramienta-info-sistema-antix/antix-17-system-information-tool-wifi-driver
---
# En antiX 17 hay una herramienta muy completa de información del sistema (ejemplo ver la del Wi-Fi y buscar el driver)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/en-antix-17-hay-una-herramienta-de-informacion-del-sistema.html

---

**Nota:** Este tutorial es sólo para antiX   

Tengo instalado antiX 17 en mi laptop Dell Inspiron 1750 

Ir   

en el "**Centro de Control** ":  

![](images/image_001.webp)  

y allí en "**Soporte físico** " e **"Información del Sistema"**  

![](images/image_002.webp)  

y ejemplo allí ver la información de la Red:  

![](images/image_003.webp)  

y dice así en mi caso:  

![](images/image_004.webp)  

se puede copiar esa información de texto, ejemplo aquíla pongo:  

>   
>  Network: **Device-1**: Marvell 88E8040 PCI-E Fast Ethernet driver: sky2   
>  IF: eth0 state: up speed: 100 Mbps duplex: full mac: <filter>   
>  **Device-2**: Broadcom Limited BCM4312 802.11b/g LP-PHY driver: wl   
>  IF: wlan0 state: down mac: <filter>

Allí en la Red (Network) hay dos dispositivos de tarjeta de red en esta laptop Dell Inspiron 1750 y están descritos como Device-1 y Device-2. Para entender que significa la información que dan es necesario saber lo siguiente  

[Ethernet](https://www.ionos.es/digitalguide/servidores/know-how/ethernet-ieee-8023/) = Internet con cable  
[Wlan](https://definicion.de/wlan/) = Internet inalambrico  

Si deseara saber cuál es el controlador de Wi-Fi es el segundo, en mi caso es el que dice Broadcom, así que si busco en synaptic la palabra:  

broadcom

me aparece:

![](images/image_005.webp)

ese paquete:  

b43-fwcutter  

que ya lo tengo instalado dice:  

![](images/image_006.webp)

> This package provides a tool for extracting BCM43xx wireless chip  
> firmware from Broadcom's proprietary driver files.  
>   
> It is used by the firmware-b43(legacy)-installer packages as part of  
> the automated process of downloading and installing firmware.

lo que significa:

> Este paquete proporciona una herramienta para extraer el chip inalámbrico BCM43xx firmware de los archivos del controlador propietario de Broadcom.  
>   
> Lo utilizan los paquetes de instalación de firmware-b43 (heredado) como parte de  
> el proceso automatizado de descarga e instalación de firmware.

y también el otro paquete:

broadcom-sta-dkms

dice:

![](images/image_007.webp)

> **dkms source for the Broadcom STA Wireless driver**  
>    
> Broadcom STA is a binary-only device driver to support the following IEEE  
> 802.11a/b/g/n wireless network cards: BCM4311-, BCM4312-, BCM4313-,  
> BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,  
> BCM4331-, BCM4360-, and BCM4352-based hardware.  
>   
> This package provides the source code for the wl kernel modules and makes use  
> of the DKMS build utility to install them for the running kernel. The  
> alternative package broadcom-sta-source can be used instead in case of build  
> problems.  
>   
> The wireless-tools package is also required in order to make use of these  
> modules. Kernel source or headers are required to compile these modules.

que traducido es:

> **fuente dkms para el controlador Broadcom STA Wireless**  
>    
> Broadcom STA es un controlador de dispositivo solo binario para admitir el siguiente IEEE  
> Tarjetas de red inalámbrica 802.11a / b / g / n: BCM4311-, BCM4312-, BCM4313-,  
> BCM4321-, BCM4322-, BCM43142-, BCM43224-, BCM43225-, BCM43227-, BCM43228-,  
> Hardware basado en BCM4331, BCM4360 y BCM4352.  
>   
> Este paquete proporciona el código fuente para los módulos del kernel wl y utiliza  
> de la utilidad de compilación DKMS para instalarlos para el kernel en ejecución. los  
> El paquete alternativo broadcom-sta-source se puede utilizar en su lugar en caso de compilación  
> problemas.  
>   
> El paquete de herramientas inalámbricas también es necesario para hacer uso de estos  
> módulos. Se requieren fuentes o encabezados del kernel para compilar estos módulos.

y como ven allí está el driver que necesito:

![](images/image_008.webp)
