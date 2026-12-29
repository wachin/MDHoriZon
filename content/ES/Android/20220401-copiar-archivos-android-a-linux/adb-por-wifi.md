---
description: "Copiar carpetas y archivos entre Android rooteado y Linux por WiFi con adb y la app Wifi ADB, instalando adb y activando la depuración USB."
tags:
  - adb
  - android
  - wifi
  - transferencia de archivos
  - línea de comandos
alternate: EN/Android/20220401-copiar-archivos-android-a-linux/copy-files-between-rooted-android-and-linux-with-adb-over-wifi
---
# Copiar carpeta/archivos desde Android(rooteado) a Linux y de Linux a Android con adb por WiFi con "adb WiFi" App

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/copiar-carpetaarchivos-desde.html

---

![](images/image_001.webp)

## **Requisitos**

**1.- Tener Instalado un Sistema Operativo Linux**

**2.- Tener un celular con Android Rooteado**

**3.-** **En su celular asegúrese que está habilitada la depuración USB**

Para esto hay que habilitar las opciones de desarrollador, esto es todo un trámite y es diferente en cada modelo o versión de Android, así que les dejo esta compilación de consultas:  

[Cómo habilitar la depuración USB de Android - iMobie Inc.](https://www.imobie.com/es/trucos-android/habilitar-usb-android.htm)  
[Cómo habilitar la depuración de USB en un dispositivo Android](https://www.fonedog.com/es/android-data-recovery/enable-use-debugging-on-android.html)  
[[Resuelto] Cómo habilitar la depuración USB en un teléfono móvil con Android](https://www.apeaksoft.com/es/tips/enable-usb-debugging-for-android.html)  
[¿Qué es la depuración USB? | AndroidPIT](https://www.androidpit.es/que-es-la-depuracion-usb)  
[¿Cómo se habilita la depuración USB? -](https://www.apowersoft.es/faq/usb-debugging.html)  
[Cómo configurar las opciones para desarrolladores en el dispositivo](https://developer.android.com/studio/debug/dev-options?hl=es-419)  
[[Resuelto] Activar depuración USB Android con pantalla rota](https://www.fonepaw.es/tutorial/activar-depuracion-usb-android-pantalla-rota.html)  
[Cómo activar el modo Depuración USB en Android](https://elandroidelibre.elespanol.com/2015/01/como-activar-el-modo-depuracion-usb-en-android.html)

## **Instalar adb en Linux**   

Este programa está presente en todos los Linux, en Ubuntu, Debian, Linux Mint y basados en ellos, y etc. Se debe instalar adb así:   

    sudo apt install adb 

**Nota:** En otras distribuciones deben averiguar cómo se instala

## **Instalar "Wifi ADB - Debug Over Air" en Android**  

Búsque en Google Play Store "Wifi ADB"

[https://play.google.com/store/apps/details?id=com.ttxapps.wifiadb&hl=es](https://play.google.com/store/apps/details?id=com.ttxapps.wifiadb&hl=es)

![](images/image_002.webp)

abra el App y enciéndalo:

![](images/image_003.webp)

ahora dese cuenta del mensaje que aparece. En la siguiente imagen le he puesto una explicación:

![](images/image_004.webp)

sólo en mi caso es lo siguiente (en el suyo debería algo cambiar en algún número):  

    adb connect 192.168.1.3:5555

## Copiar archivos de aquí allá con adb  

Para copiar carpeta/archivos desde Android(rooteado) a Linux y de Linux a Android con adb por WiFi con "adb WiFi" se hará únicamente desde la terminal de Linux, y he hecho un tutorial para hacer eso, pues de aquí para allá es lo mismo:

**Copiar/Transferir carpeta/archivos desde Android a Linux y desde Linux a Android con adb por cable USBh**  
<ttps://facilitarelsoftwarelibre.blogspot.com/2020/05/como-copiar-carpetaarchivo-desde.html>  

Dios les bendiga  

**CONSULTAS:**

Connect ADB to a device via WiFi  
<https://riptutorial.com/android/example/4061/connect-adb-to-a-device-via-wifi>

How to install and setup ADB tools on Linux  
<https://www.fosslinux.com/25170/how-to-install-and-setup-adb-tools-on-linux.htm>  
