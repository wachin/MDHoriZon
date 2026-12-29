---
description: "Copy folders and files between rooted Android and Linux over WiFi with adb and the Wifi ADB app, installing adb and enabling USB debugging."
tags:
  - adb
  - android
  - wifi
  - file transfer
  - command line
alternate: ES/Android/20220401-copiar-archivos-android-a-linux/adb-por-wifi
---
# Copy folders/files from rooted Android to Linux and from Linux to Android with adb over WiFi using the "adb WiFi" app

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/copiar-carpetaarchivos-desde.html

---

![](images/image_001.webp)

## **Requirements**

**1.- Have a Linux Operating System installed**

**2.- Have a phone with rooted Android**

**3.-** **On your phone, make sure USB debugging is enabled**

For this you have to enable developer options; this is quite a process and it differs on each model or Android version, so I leave you this compilation of queries:  

[How to enable Android USB debugging - iMobie Inc.](https://www.imobie.com/es/trucos-android/habilitar-usb-android.htm)  
[How to enable USB debugging on an Android device](https://www.fonedog.com/es/android-data-recovery/enable-use-debugging-on-android.html)  
[[Solved] How to enable USB debugging on an Android mobile phone](https://www.apeaksoft.com/es/tips/enable-usb-debugging-for-android.html)  
[What is USB debugging? | AndroidPIT](https://www.androidpit.es/que-es-la-depuracion-usb)  
[How is USB debugging enabled? -](https://www.apowersoft.es/faq/usb-debugging.html)  
[How to configure developer options on the device](https://developer.android.com/studio/debug/dev-options?hl=es-419)  
[[Solved] Enable Android USB debugging with a broken screen](https://www.fonepaw.es/tutorial/activar-depuracion-usb-android-pantalla-rota.html)  
[How to enable USB debugging mode on Android](https://elandroidelibre.elespanol.com/2015/01/como-activar-el-modo-depuracion-usb-en-android.html)

## **Install adb on Linux**   

This program is present in all Linux distributions — Ubuntu, Debian, Linux Mint and those based on them, etc. adb should be installed like this:   

    sudo apt install adb 

**Note:** On other distributions you must find out how it is installed

## **Install "Wifi ADB - Debug Over Air" on Android**  

Search Google Play Store for "Wifi ADB"

[https://play.google.com/store/apps/details?id=com.ttxapps.wifiadb&hl=es](https://play.google.com/store/apps/details?id=com.ttxapps.wifiadb&hl=es)

![](images/image_002.webp)

open the app and turn it on:

![](images/image_003.webp)

now notice the message that appears. In the following image I have added an explanation:

![](images/image_004.webp)

only in my case it is the following (in yours some number should change):  

    adb connect 192.168.1.3:5555

## Copy files back and forth with adb  

To copy folders/files from Android (rooted) to Linux and from Linux to Android with adb over WiFi using "adb WiFi", everything will be done only from the Linux terminal, and I have made a tutorial for doing that, since going one way is the same as the other:

**Copy/Transfer folders/files from Android to Linux and from Linux to Android with adb over a USB cable**  
<ttps://facilitarelsoftwarelibre.blogspot.com/2020/05/como-copiar-carpetaarchivo-desde.html>  

God bless you  

**REFERENCES:**

Connect ADB to a device via WiFi  
<https://riptutorial.com/android/example/4061/connect-adb-to-a-device-via-wifi>

How to install and setup ADB tools on Linux  
<https://www.fosslinux.com/25170/how-to-install-and-setup-adb-tools-on-linux.htm>  
