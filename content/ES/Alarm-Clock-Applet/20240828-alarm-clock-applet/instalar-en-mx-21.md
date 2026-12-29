---
description: "Compila, instala y usa el reloj temporizador alarm-clock-applet en MX Linux 21 (32 o 64 bits), con dependencias, el paquete deb y consejos."
tags:
  - alarm-clock-applet
  - mx linux
  - alarma
  - reloj despertador
  - debian
alternate: EN/Alarm-Clock-Applet/20240828-alarm-clock-applet/install-alarm-clock-applet-in-mx-linux-21
---
# Cómo instalar  el reloj temporizador alarm-clock-applet en MX Linux 21 (32 o 64 bit), y cómo usarlo

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/instalar-alarm-clock-applet-en-mx-linux-21.html

---

**Actualización 2024-08-12** Este programa ya está al fin en los repositorios de Debian 12

Yo necesito una buena alarma con sonido y esta es la mejor. Por el momento la forma de instalarla es compilarla desde el código fuente, y no se demora mucho

**Instalar las dependencias**

Todas las dependencias de un sistema Debian se pueden instalar con:

    sudo apt install build-essential cmake libgconf2-dev libxml2-dev libgtk-3-dev libgstreamer1.0-dev libnotify-dev libayatana-appindicator3-dev gettext gnome-icon-theme perl gzip

**Construyendo e instalando**

Le recomiendo que cree una carpeta para que dentro de ella pueda hacer esto, ejemplo:

mkdir Dev

cd Dev

y dentro escargue y extraiga el código fuente con:

`

    wget --content-disposition https://github.com/alarm-clock-applet/alarm-clock/archive/refs/tags/0.4.1.tar.gz
    tar zxvf alarm-clock-0.4.1.tar.gz
    cd alarm-clock-0.4.1

`  
`

`y compile e instale:`

`  
`

`

    mkdir build && cd build
    cmake .. -DCMAKE_BUILD_TYPE=Release
    make
    sudo make install

`

`  
`

`

`y ahora búsquela entre sus aplicaciones:`

`  
`

`Reloj despertador`

![](images/image_001.webp)

`

### `Creación del paquete deb`

`Si usted desea crear el deb, instale:`

`  
`

`

`

    sudo apt install devscripts libdistro-info-perl

**Nota:** Yo le instalé el paquete libdistro-info-perl pero parece que no es necesario, pero en caso de que sea lo pongo aquí.

`

`

`ahora ubíquese en la raíz del código fuente, pues como estabamos en la carpeta build debemos ubicarnos atrás:`

`  
`

`

    cd ..

`

`  
`

`como sea con tal que quede en la raíz, y allí ponga:`

`  
`

`

    debuild

`

`  
`

y de Enter:

`  
`

![](images/image_002.webp)

`espere a que se compile`

`  
`

`El paquete de creará en la carpeta anterior de donde está en el código fuente:`

`  
`

![](images/image_003.webp)

## Verificar el paquete sound-theme-freedesktop 

Debería estar instalado por defecto el paquete:

sound-theme-freedesktop 

en MX Linux 21 está instalado, ver en Synaptic instalado por defecto y el sonido que alarm-clock-applet cargará por defecto (el primer sonido que está en la carpeta stereo):

`  
`

`[![](images/image_004.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdQ8g0iKEmN66loQ0-PpZWk9yMlBQ9Zy1VEWLOaguDUN5LIVQi5PXhw44h3gtJ3T5IXqmG3gqKEli6JlrfRN-PGD4biy0wwFzMBvgP5m-6eBib6SPPKGi_j1zMzaQ4gwUV7MXxuTTJxFLbsGoTwG_dBGYuS0SGlpjiXoGRYhDUUQc3R6LQQP16G69C19Y/s629/20240308-195416%20alarm-clock-elapsed.oga.png)`

**Nota:** En caso que no esté instalado en su sistema operativo Linux instálelo

## `Cómo usar arlarm-clock-applet para añadir un Reloj Temporizador`

`Primero debemos añadir un temporizador, `clic en el más para añadir una alarma

![](images/image_005.webp)

la alarma aparece por defecto en Reloj despertador

![](images/image_006.webp)

clic en Temporizador:

`  
`

![](images/image_007.webp)

`  
`

ahora sólo hay que configurar la hora, minuto, segundos

y si desea probar la alarma de clic en:

**Reproducir**

y cerrar la ventana:

![](images/image_008.webp)

al cerrar la ventana solita se hechará a andar la alarma:

![](images/image_009.webp)

cuando suene se habilitará el botón "Detener" para que la pueda detener

**Nota:** Para usarla como reloj despertador habría que usar la otra opción y dejar el ordenador encendido para que al siguiente día suene.

### La página del desarrollador

Puede usted ver las instruciones que ha dejado el desarrollador también en:

<https://github.com/alarm-clock-applet/alarm-clock>

las liberaciones:

<https://github.com/alarm-clock-applet/alarm-clock/releases>

### Consejos

Asegúrese que su ordenador está reproduciendo audio, es decir ejemplo imagínese que usted tenga un parlante apagado y no se escuche la alarma y después se le quema algo, esto no debe pasar. Pruebe el sonido del ordenador con algun mp3 con algún reproductor de sonido

`  
`

`

Dios les bendiga

`

`  
`

`  
`

`**CONSULTAS:**`

`  
`

`**Alarm Clock - Build from source**`

`<https://alarm-clock-applet.github.io/#build-from-source>`

`  
`

`
