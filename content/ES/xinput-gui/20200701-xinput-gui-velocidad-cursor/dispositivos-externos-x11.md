---
description: "xinput-gui permite regular la velocidad del cursor del ratón y del touchpad en Linux, también con dispositivos externos y gestores de ventanas x11."
tags:
  - xinput-gui
  - velocidad del cursor
  - ratón
  - touchpad
  - x11
alternate: EN/xinput-gui/20200701-xinput-gui-velocidad-cursor/xinput-gui-cursor-speed-external-devices-x11
---
# xinput-gui para configurar la velocidad del cursor para dispositivos externos o para Gestores de Ventanas  x11 en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html

---

Es posible que alguna vez suceda que usted instale algún Linux ejemplo: Ubuntu, OpenSUSE, Linux Mint, Debian, etc y no le funcione el poder regular la velocidad del cursor del ratón o touchpad, o algún dispositivo semejante que le haya conectado

### Posibles causas que no funcione la velocidad del cursor

1.- Le enviaron una actualización de [Kernel](https://facilitarelsoftwarelibre.blogspot.com/2018/04/teclado-logitech-k400-touchpad-para.html) y dejó de funcionar. En la siguiente imagen de un Kernel que una vez me enviaron, ese Kernel al instalarse al actualizar todo el sistema hizo que dejara de funcionar el Touchpad de mi Teclado Logitech K400r:

![](images/image_001.webp)

y además la memoria SD de mi laptop (y yo que tengo una filmadora que usa SD ¿eso es inconcebible?):

![](images/image_002.webp)  

2.- Tal vez usted instaló y usó algún gestor de ventanas para x11 como: fluxbox, icewm, jwm, openbox, [etc](https://draft.blogger.com/#)  

3.- Conectó un ratón externo o un touchpad externo u otro dispositivo semejante externo y no puede elegir la velocidad del cursor:

![](images/image_003.webp)

La siguiente imagen es de un Teclado externo con touchpad Logitech k400r pero no funciona el cambio de velocidad en MX Linux 21 usando el Gestor de ventanas Fluxbox (se busca entre las aplicaciones a: "Ratón y panel táctil"):  

![](images/image_004.webp)

### ¿En qué me afecta el que no pueda elegir la velocidad del cursor?

Podría llegar a dolerle mucho el o los dedos si usa touchpad  

### Instalación rápida de xinput-gui en Linux

Actualice los repositorios e instale las actualizaciones:

    sudo apt update && sudo apt upgrade  

luego instalar:

    sudo apt install xinput python3-setuptools  

y para instalar el programa copiar de una sola vez las siguientes cinco líneas:

    wget -c https://github.com/IvanFon/xinput-gui/archive/refs/tags/0.3.1.tar.gz  
    tar xf 0.3.1.tar.gz  
    cd xinput-gui-0.3.1  
    sudo python3 setup.py install  
    echo "Dios les bendiga"

le pedirá poner su contraseña, pongala

Listo, ya está instalado, pero quedan los residuos de la instalación, si los desea borrar, para borrar el archivo .tar.gz y carpeta extraída:

![](images/image_005.webp)

poner:

    sudo rm -fr ~/xinput-gui-0.3.1 ~/0.3.1.tar.gz

**Nota:** Si desea, antes de hacer eso puede entrar a ver qué es lo que hay allí pues es el código fuente.

Eso es todo, para lanzarlo ponga en la terminal:

    xinput-gui

![](images/image_006.webp)

## Añadir xinput-gui al inicio

Le sugiero que lo ponga al inicio de su sistema operativo para que se abra, debe investigar en Google cómo hacerlo para su Gestor de Ventanas específico

Para Fluxbox es en el archivo se lo puede añadir en el archivo: /.fluxbox/startup

Si deseara poner la ruta completa, será así:

/usr/local/bin/xinput-gui

**Nota:** A xinput-gui le hace falta un icono de la aplicación y un lanzador .desktop para que aparezca entre las aplicaciones, yo le escribí a uno de los desarrolladores preguntando cómo ponerle un icono, pero en inglés, ver la carta aquí:

<https://docs.google.com/document/d/1EHjFYIPr8QqfMdZV-5Dw7D5etp3X7riVnxzMfrH5izs/edit?usp=sharing>

El allí al final me envia un enlace para aprender python, pero no se si algún día pueda. Si alguno de ustedes sabe como, pongale un icono y me avisa si.

## En qué uso yo este tutorial

Yo uso [Fluxbox](https://facilitarelsoftwarelibre.blogspot.com/2018/10/proyecto-risenpc-fluxbox.html) y lo uso para configurar el touchad de mi laptop Dell Inspiron 1750:

![](images/image_007.webp)

además con frecuencia uso mi Teclado externo Logitech K400r:

![](images/image_008.webp)

y allí lo configuro

debe ver el siguiente tutorial para que lo aprenda a usar:

## Cuando cambien un periférico actualicen el dispositivo en xinput-gui

Estaba yo usando un mouse inalambrico vertical cuando se le acabó la batería, así que lo puse a recagar y puse un teclado que tiene incluido un touchpad, el logitech k400r, pero al hacer esto no aparecía la configuració en xinput-gui, la solución es actualizar:

![](images/image_009.webp)

y debe parecer el dispositivo en:

Virtual Core Pointer

![](images/image_010.webp)

**Basado en:**  

xinput-gui: Simple Graphical Tool To Configure X Input Devices | UbuntuHandbook  
<http://ubuntuhandbook.org/index.php/2019/07/xinput-gui-graphical-tool-configure-x-input-devices/>  
