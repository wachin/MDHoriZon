---
description: "Conecta un teclado Yamaha PSR-E333 a Muse 2.2.1 y Qsynth en UbuntuStudio 16.04 usando QjackCtl y a2jmidid para grabar MIDI."
tags:
  - muse
  - qsynth
  - teclado yamaha
  - midi
  - ubuntustudio
alternate: EN/Muse/20171128-conectar-teclado-yamaha-y-qsynth/connect-yamaha-keyboard-and-qsynth-to-muse
---
# Conectar Teclado Yamaha PSR-E333 y Qsynth a Muse 2.2.1 en UbuntuStudio 16.04

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2017/11/conectar-teclado-yamaha-psr-e333-y.html

---

**RESUMEN:**  
Tengo un Teclado [Yamaha PSR-E333](http://es.yamaha.com/es/products/musical-instruments/keyboards/digitalkeyboards/portable_keyboards/psr-e333/)(1) y quiero grabar en MIDI algo que estoy tocando. Aquí está la solución usando [UbuntuStudio 16.04](http://ubuntustudio.org/download/)(2)  

**Instalar Muse 2.2.1 en UbuntuStudio 16.04 (3)**  
descargue e instale:  

32 bits:  
<https://launchpad.net/~kxstudio-debian/+archive/ubuntu/gcc5/+files/muse_2.2.1-2kxstudio2v5_i386.deb>  

o:  

64 bits:  
<https://launchpad.net/~kxstudio-debian/+archive/ubuntu/gcc5/+files/muse_2.2.1-2kxstudio2v5_amd64.deb>  

**Conectar el Teclado PSR-E333 a la laptop y a Muse**  

**- Active QjackCtl, dele clic en Play  

- Abra Qsynth y cargue una SoundFont  
- Con un cable USB de tipo Impresora conecte el Teclado a la laptop (o PC de escritorio):  
![](https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/USB_extender_cable.jpg/800px-USB_extender_cable.jpg)  
Imagen (4)  

- Lance a2jmidid (ya viene instalado en UbuntuStudio 16.04) desde el lanzador de aplicaciones aplastando "Alt + F2  

![](images/image_002.webp)  

- Abra Muse y añada una pista MIDI  

![](images/image_003.webp)  

**Nota:** En estas imágenes yo ha había añadido antes una pista de audio con una alabanza que se llama [Eres Todopoderoso](https://youtu.be/GoYjaFZYvzM) (lo que pasa es que la puse para escucharla e ir sacando una pista al mismo tiempo)  

Dele clic en el MIDI que añadió en "Puerto":  

![](images/image_004.webp)  

**Allí crear conección Jack  

![](images/image_005.webp)  

en la ruta de entrada ponga a2jmidid:  

![](images/image_006.webp)  
le quedará marcado con un visto bueno:  

![](images/image_007.webp)  

en la ruta de salida ponga FLUID synth  

![](images/image_008.webp)  

De clic en Aplicar, y saldrá una ventana ponga que si, y Aceptar:  

![](images/image_009.webp)  

luego en QjackCtl en la pestaña Conecciones en la pestaña "ALSA"debe usted conectar y quedar así:  

- ALSA Perto salida "**Midi Through Port-0** " a "**Synth input port** "  

![](images/image_010.webp)  

- ALSA Puerto de Entrada "**Midi Through Port-0** " a "**DigitalKBD MIDI** "  

![](images/image_011.webp)  

**Nota:** Observará que no he puesto algunos números, ejemplo allí dice "**0:Synth input port (2317:0)** " y yo no puse así sino que puse así: "**Synth input port** ", lo que pasa es que estos núemeros pueden variar de acuerdo a las computadoras, pero usted debe entender los principios los cuales no cambian  

**Referencias:**  

PSR-E333 - Portable Keyboards - Yamaha - España(1)  
<http://es.yamaha.com/es/products/musical-instruments/keyboards/digitalkeyboards/portable_keyboards/psr-e333/>  

Download Ubuntu Studio « Ubuntu Studio(2)  
<http://ubuntustudio.org/download/>  

muse won't run - LinuxMusicians (3)  
[https://linuxmusicians.com/viewtopic.php?f=47&t=14618&sid=14f5381d8a6e092dbcea7de8391433c3](https://linuxmusicians.com/viewtopic.php?f=47&t=14618&sid=14f5381d8a6e092dbcea7de8391433c3)  

Cable USB 2.0 Impresora (4)  
[http://tiendasenlinea.webcindario.com/cart/index.php?route=product/product&manufacturer_id=37&product_id=106](http://tiendasenlinea.webcindario.com/cart/index.php?route=product/product&manufacturer_id=37&product_id=106)  

¿Cuál es la Diferencia Entre un Conector USB Tipo A y un Conector Tipo B? - National Instruments (5)  
<http://digital.ni.com/public.nsf/allkb/5EC79A373FA6F19786257D9E0055D93F>  

File:USB extender cable.jpg - Wikimedia Commons  
<https://commons.wikimedia.org/wiki/File:USB_extender_cable.jpg>  
