---
description: "Tutorial para instalar Ark en Linux que no es KDE y extraer o comprimir archivos, incluso con contraseña, desde Dolphin."
tags:
  - ark
  - dolphin
  - compresión de archivos
  - kde
alternate: EN/Ark/20210301-extraer-y-comprimir-con-ark/extract-and-compress-with-ark-in-dolphin-non-kde
---
# Extraer aquí y Comprimir con Ark en Dolphin en Sistemas Operativos Linux no KDE

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/extraer-aqui-con-ark-en-dolphin-en-OS-no-KDE.html

---

Este tutorial es para Sistemas Operativos Linux no KDE, esto pues en Kubuntu o KDE Neon u otros basados en KDE ya viene por defecto instalado.

**INSTALACIÓN DE ARK**  

Ponga en la terminal:

    sudo apt install ark p7zip-full rar unrar unzip zip

## USO

### Extraer aquí

La siguiente imagen es de Dolphin en Debian 12:

![](images/image_001.webp)

les aconsejo usar la opción:

**" Extraer archivo comprimido aquí, autodetectar subcarpeta"**

### Para comprimir carpeta con archivos dentro

(La siguiente imagen es en MX Linux 21) En el administrador de archivos Dolphin clic derecho en alguna carpeta:

![](images/image_002.webp)

Si usted desea puede comprimir como ZIP, pero les puse que le den clic en:

Comprimir en...

para que vean las demás opciones, aparecerá un menú

### Para comprimir a RAR, Zip, 7-zip y poner contraseña  

Si usted desea comprimir a RAR, Zip o 7z para poner contraseña, busque ese tipo así:

![](images/image_003.webp)

allí en el menú desplegable:

![](images/image_004.webp)

allí encontrará a:

7z  
RAR  
Zip

y allí siga los pasos para poner la contraseña, ejemplo para RAR:

![](images/image_005.webp)

## Configurar Ark

Tal vez algún día quiera configurarlo, para eso se lo puede buscar entre las aplicaciones instaladas, bueno eso depende de qué sistema operativo esté usando y qué gestor de ventanas, por el momento estoy usando OpenBox como gestor de ventanas y aquí les mostraré con xfce4-appfinder:

![](images/image_006.webp)

opciones de Ark:

![](images/image_007.webp)

y de clic en:

"Configurar Ark"

## DESINSTALAR

En caso que necesite desinstalar Ark ponga   

    sudo apt remove ark

Cierre Dolphin y vuélvalo a abrir   

Dios les bendiga  
