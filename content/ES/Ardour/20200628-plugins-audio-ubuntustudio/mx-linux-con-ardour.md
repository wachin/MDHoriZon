---
description: "Instala los plugins de audio de UbuntuStudio en MX Linux, con la lista de paquetes y un ejemplo para usarlos con Ardour y JACK."
tags:
  - ubuntustudio
  - plugins de audio
  - mx linux
  - ardour
  - jack
alternate: EN/Ardour/20200628-plugins-audio-ubuntustudio/install-ubuntustudio-audio-plugins-mx-linux
---
# Instalar los plugins de audio de UbuntuStudio en MX Linux (ejemplo para usarlos con Ardour)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/10/plugins-de-autio-de-ubuntustudio-para-mx-linux.html

---

Editado 20250604: En UbuntuStudio están instalados por defecto muchos plugins, los cuales si se usara algún sabor de Ubuntu que no sea UbuntuStudio también se los podría instalar con el paquete:

**ubuntustudio-audio-plugins**  
<https://packages.ubuntu.com/bionic/ubuntustudio-audio-plugins>

pero al revistar esta entrada veo que ya no está disponible bionic, pero podemos buscar así:

<https://packages.ubuntu.com/ubuntustudio-audio-plugins>

allí veremos las distribuciones activas que contienen ese paquete, el cual lo podemos descargar y descomprimir con clic derecho:  

![](images/image_001.webp)

y dentro de este paquete está el archivo control que contiene la lista de todos los paquetes que instala:

ubuntustudio-audio-plugins_0.178_i386/DEBIAN/control

este archivo muestra todos los paquetes:

![](images/image_002.webp)

## Lista de instalación de los plugins de UbuntuStudio para MX Linux

Se podrían instalar todos los plugins pero no lo haga:

    sudo apt install abgate aeolus amb-plugins autotalent \  
         blepvco calf-plugins caps cmt csladspa drumkv1 \  
         dssi-host-jack dssi-utils eq10q fil-plugins \  
         fluidsynth-dssi foo-yc20 ghostess hexter \  
         invada-studio-plugins-ladspa invada-studio-plugins-lv2 \  
         ir.lv2 jconvolver lv2vocoder mcp-plugins mda-lv2 \  
         omins rev-plugins rubberband-ladspa samplv1 swh-lv2 \  
         swh-plugins synthv1 tap-plugins vco-plugins vocproc \  
         wah-plugins whysynth x42-plugins zita-at1 zita-lrx \  
         zita-mu1 zita-resampler zita-rev1  

**Nota:** Saco de esta lista a blop porque desinstala Audacity.  

Este tutorial lo hice para usar algunos de esos plugins con Ardour junto con JACK para el siguiente tutorial:

**Instalar Kernel Realtime en MX Linux para usar con Jack Audio Connection Kit (JACK)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>  

Revise allí buscando el título (en el navegador use Ctrl + F para buscar palabras):

Los plugins de audio de UbuntuStudio

pues no todos los plugins son amigables para el usuario, muchos de ellos no tienen una interfaz gráfica entendible y es mas que funcionene bien.

Dios les bendiga
