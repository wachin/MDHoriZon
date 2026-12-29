---
description: "Cómo instalar Dolphin, Konsole y Kate en Q4OS 4 basado en Debian 11 Bullseye, con Dolphin Folder Color y la solución a las letras pequeñas de Konsole."
tags:
  - dolphin
  - konsole
  - kate
  - q4os
  - dolphin folder color
alternate: EN/Dolphin/20231101-dolphin-konsole-kate-q4os/install-dolphin-konsole-kate-on-q4os-4
---
# Cómo instalar Dolphin, Konsole, Kate en Q4OS 4

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-instalar-dolphin-konsole-kate-en-q4os.html

---

He instalado Q4OS la versión 4 Gemini que tiene como base a Debian 11 Bullseye y este escritorio trae unos forks de Dolphin, Konsole, Kate pero no me sirven bien, 

Con Trinity Dolphin no me deja:

- ver vistas previas de los videos
- se me dificulta acceder a mis archivos

así que yo mejor voy a instalar los originales

Para Instalar todas las dependencias para que Dolphin funcione bien, poner:

    sudo apt install dolphin kde-baseapps konsole kde-cli-tools \  
         kio-extras kdegraphics-thumbnailers ffmpegthumbs engrampa \  
         kde-style-oxygen-qt5 kde-style-qtcurve-qt5 breeze \  
         papirus-icon-theme oxygen-icon-theme qt5-style-kvantum \  
         usb.ids mtp-tools qdbus-qt5 qt5ct kate

y la siguiente dependencia la pongo a parte pues he encontrado que mejor se instala así:

    sudo apt install libkf5kdelibs4support5-bin

## Instalación de Dolphin Folder Color para cambiar el color de las carpetas (opcional)

Copie todo el siguiente código (selecciónelo todo de una sola vez) y peguelo en una terminal:

    git clone https://github.com/wachin/dolphin-folder-color
    cd dolphin-folder-color
    sudo ./install.sh
    echo "Dios les bendiga" 

y es posible le aparezca una ventana pidiendo que confirme la instalación, Aceptar, o la ventana es semejante a esta:

![](images/image_001.webp)

Acepte  

**Reinicie Dolphin**

y vuelvalo a abrir (para que lo reinicie), ponga en Konsole:

    /usr/bin/dolphin

y al dar clic derecho en alguna carpeta le aparecerán las opciones para escoger los colores de carpetas que usted desee:

![](images/image_002.webp)

Para que se visualize rapido el cambio actualice las carpetas y archivos con:

F5

### **Konsole tiene letras muy pequeñas y no se pueden ver bien (en entornos No KDE)**

tomado de:  

<https://facilitarelsoftwarelibre.blogspot.com/2020/02/konsole-tiene-letras-muy-pequenas-y-no.html>

Así aparece Konsole cuando recién uno lo instala (esto para Sistemas Operativos no basados en KDE):  

![](images/image_003.webp)  

para que se vean mejor a mi me gusta configurarlo así:  

clic en "Preferencias/Configurar Konsole"  

![](images/image_004.webp)  

y luego:  

![](images/image_005.webp)  

y le pongo un nombre al perfil:  

![](images/image_006.webp)  

y por defecto está así:  

![](images/image_007.webp)  

generalmente a una consola se le ponen fuentes monospaciadas como:

**Ubuntu Mono**

del paquete: 

fonts-ubuntu-console  

**Liberation Mono**

del paquete:  

fonts-liberation

**Dejavu Sans Mono**

del paquete:  

fonts-dejavu

**IMB Plex Mono**  

del paquete  

fonts-ibm-plex

También hay una fuentes muy bonita que se llama Iosevka:

**Fuente Tipográfica Iosevka**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/08/fuente-tipografica-iosevka.html>  

**Nota:** Cuando usted instale alguna fuente, debe reiniciar Konsole (cierre todas las instancias y vuelvalo a abrir) para que aparezcan disponibles  

y otras fuentes

ejemplo le pongo así:  

![](images/image_008.webp)  

y aplico:  

![](images/image_009.webp)  

ahora doy clic en:  

![](images/image_010.webp)  

y clic en ok:  

![](images/image_011.webp)  

ahora debo cambiar de perfil en:  

![](images/image_012.webp)  

y listo:  

![](images/image_013.webp)  

y si no le gustó el tipo o tamaño de letra, puede editarlo:  

![](images/image_014.webp)  

y allí clic en la pestaña: "Aspecto"

#### Aún así no funciona

Reinicie el ordenador y configurelo otra vez, y si no funciona reinicie el ordenador y configurelo otra vez. Esto lo he hecho en:

**CONSULTAS**

**Cambiar colores en carpetas de Dolphin (Administrador de archivos) en MX Linux 21, antiX 21 basados en Debian 11 Bullseye, y Ubuntu 22.04 y otros con "Dolphin Folder Color"**  
<https://facilitarelsoftwarelibre.blogspot.com/2022/05/cambiar-colores-en-carpetas-de-dolphin-con-dolphin-folder-color-en-debian-11-ubuntu-22.04.html>
