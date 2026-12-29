---
description: "Cómo instalar Reaper 7 en MX Linux y Debian, traducir su interfaz al español y cargar un multitrack de audio en pistas separadas."
tags:
  - reaper
  - audio
  - daw
  - mx linux
  - debian
alternate: EN/Reaper/20240601-instalar-reaper-7/install-reaper-7-mx-linux-debian
---
# Cómo instalar Reaper 7 en MX Linux, Debian (y ejemplo de uso cargando un Multitrack)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/como-instalar-reaper-en-debian--mx-linux.html

---

Reaper (Rapid Environment for Audio Production, Engineering, and Recording) es una estación de trabajo de audio digital (DAW) desarrollada por [Cockos](https://www.cockos.com/). Es una herramienta poderosa y flexible utilizada para la grabación, edición, mezcla y masterización de audio. A continuación, se describen algunas de las características y funcionalidades principales de Reaper:

## Características Principales

  1. **Grabación y Edición de Audio**:

     * Admite grabación de audio multipista con calidad profesional.
     * Capacidad para grabar y editar MIDI.
     * Edición no destructiva y en tiempo real.
  2. **Compatibilidad y Flexibilidad**:

     * Compatible con una amplia variedad de formatos de archivo de audio y MIDI.
     * Soporte para plugins VST, VST3, AU, y DirectX.
     * Funciona en sistemas operativos Windows y macOS.
  3. **Interfaz Personalizable**:

     * La interfaz de usuario es altamente personalizable, permitiendo a los usuarios ajustar el entorno de trabajo a sus necesidades específicas.
     * Soporte para temas personalizados.
  4. **Eficiencia y Rendimiento**:

     * Optimizado para un rendimiento eficiente, permitiendo trabajar con múltiples pistas y efectos sin sobrecargar el sistema.
     * Soporte para procesamiento de audio en 64 bits y multi-procesador.
  5. **Automatización y Control**:

     * Capacidades avanzadas de automatización para control preciso de parámetros.
     * Compatible con superficies de control y controladores MIDI.
  6. **Mixing y Mastering**:

     * Herramientas de mezcla profesionales, incluyendo buses de mezcla y efectos de inserción.
     * Capacidades de enrutamiento flexibles para configuraciones de mezcla complejas.
  7. **Soporte y Comunidad**:

     * Amplia documentación y tutoriales disponibles.
     * Comunidad activa de usuarios que comparten recursos, scripts y extensiones.

## Uso de Reaper

Reaper se utiliza ampliamente en diferentes contextos, incluyendo estudios de grabación profesionales, producción musical casera, postproducción de audio para video, y más. Su versatilidad y accesibilidad hacen que sea una opción popular tanto para principiantes como para profesionales.

Reaper es multiplataforma (Windows, MAC OS, Linux)

### Requisitos para Linux

Recomiendo usar un Linux para Audio:

**Ubuntu Studio**  
<https://ubuntustudio.org/>

**AV Linux**  
<https://www.bandshed.net/>

**Nota:** AV Linux puede usar además Carla <https://kx.studio/Applications:Carla>

o puede configurar su Linux con JACK para usar QjackCtl. Vean el siguiente tutorial que he hecho para Debian 11 que no usa PipeWire:

**Cómo instalar y usar Jack Audio Connection Kit (JACK) + Ardour y sus plugins con un Kernel de Tiempo Real en MX Linux (basado en Debian)**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

### Descargarlo

desde:

<https://www.reaper.fm/download.php>

![](images/image_001.webp)

lo voy a instalar en Debian 12 de 32 bit, descomprimo el archivo con clic derecho Extraer Aquí:

![](images/image_002.webp)

y allí dentro de la carpeta descomprimida hay un archivo de texto:

![](images/image_003.webp)

y leo las instrucciones:

![](images/image_004.webp)

De estas instrucciones saco la siguiente lista que bien servirá para Debian 11, Debian 12 y para los MX Linux respectivos como son MX Linux 21, y MX Linux 23

    sudo apt install libc6 gcc libmp3lame0 ffmpeg vlc

Pulseaudio ya debe estar instalado, y también debería instalar instalada la librería libstdc++ solo que en Debian tiene un número:

En Debian 12 bookworm se llama:

    sudo apt install libstdc++6

En Debian 11 Bullseye luego reviso en synaptic el nombre.

Sobre la librería: libSwell que se menciona allí, bueno explico que allí viene una:

![](images/image_005.webp)

el programa puede ser lanzado sin instalarlo, yo despues de haber verificado que el ejecutable:

reaper

está marcado como ejecutable (ya viene marcado):

![](images/image_006.webp)

### Para lanzar Reaper Portable con JACK en Linux ejemplo con QjackCtl y luego REAPER

En Debian 11 y Sistemas Operativos basados en este como MX Linux 21 se usa QjackCtl para activar JACK, y yo lo uso de la siguiente manera, antes de lanzar Reaper deben haber iniciado JACK con QjackCtl -, lo abro y le doy Play, y luego si le doy doble clic al archivo “reaper” para que se ejecute, y se abre, así como se ve en la siguiente imagen:

![](images/image_007.webp)

**Nota:** En Debian 12 y Sistemas Operativos basados en este como MX Linux 23 se está usando PipeWire y ya no se usa QjackCtl sino qpwgraph el cual sirve para controlar PipeWire y además se usa de una manera diferente, deben averiguar bien eso (yo lo sigo usando con Pulseaudio y JACK)

### Cómo traducir al español

En el siguiente enlace está para esta versión 7:

<https://www.reaperespa.com/descargar-reaper-en-espanol/>

![](images/image_008.webp)

descargan de allí la traducción

**Nota:** Tienen que haber abierto al menos una vez a Reaper para que aparezcan los archivos en la carpeta oculta.

y la descomprimen:

![](images/image_009.webp)

(Imagen en Thunar)

y copian el archivo:

**es_ES.ReaperLangPack**

![](images/image_010.webp)

y en su administrador de archivos viendo los archivos ocultos con Ctrl + H hasta llegar a:

.config/REAPER/LangPack/

y allí lo pegan:

![](images/image_011.webp)

(Esta imagen es del administrador de archivos Dolphin)

![](images/image_012.webp)

(Imagen en Thunar)

luego abren a Reaper (si lo tenían abierto cerrarlo y volverlo a abrir) y eligen:

![](images/image_013.webp)

Y se puede elegir uno de los dos idiomas, pues ahora ya hay uno más:

![](images/image_014.webp)

saben, me parece que mejor es hacer así siempre, porque hay tutoriales en Internet que están en inglés y lo mejor para entenderlos bien es usar la interfaz en inglés

### Instalando Reaper en el sistema

Para instalarlo en el sistema abran una terminal dentro de la carpeta del programa descomprimido, y pongan así:

    ./install-reaper.sh

la siguiente imagen es de la versión de 32 bit, pero lo mismo es en la de 32 o 64 bit:

![](images/image_015.webp)

**Explicación, la Ruta Relativa:** “**./** ” indica que el script **install-reaper.sh** se encuentra en el directorio actual. En Linux, “**.** ” representa el directorio actual, y “**./** ” se usa para ejecutar un archivo que está en ese directorio. Esto es importante porque, por defecto, el shell _(Interfaz de Línea de Comandos: El shell proporciona un entorno donde los usuarios pueden escribir y ejecutar comandos directamente. Esto contrasta con una interfaz gráfica de usuario GUI, que usa íconos y menús.)_ de Linux no busca en el directorio actual para ejecutar comandos, a menos que se especifique explícitamente.

Y les pongo una captura de pantalla al dar Enter:

![](images/image_016.webp)

allí sobre la opción:

i

dice:

> 
>     [I]nstall REAPER (you will be prompted for various options)  
>        This install script can put the REAPER program into /opt  
>        or ~/opt, or a path of your choice, and optionally set  
>        up desktop integration (menu items, file associations).

cuya traducción es:

> 
>     [I]nstale REAPER (se le solicitarán varias opciones)  
>     
>     Este script de instalación puede poner el programa REAPER en /opt  
>     o ~/opt, o una ruta de su elección, y opcionalmente establezca  
>     Integración de escritorio (elementos de menú, asociaciones de archivos).

ponga:

i

y dar Enter:

y pregunta:

> 
>     Install REAPER  
>      [1] Install to /opt (in /opt/REAPER) [will require sudo password entry]  
>      [2] Install to /home/wachin/opt (in ~/opt/REAPER)  
>        
>      Or, enter a path starting with / or ~/ to install to that path  
>      (e.g. /foo to install into /foo/REAPER, or ~/foo to install into ~/foo/REAPER)  
>        
>      Path to install [1,2, or whatever]:

cuya traducción es:

> 
>     Instalar REAPER  
>     [1] Instalar en /opt (en /opt/REAPER) [requerirá la entrada de la contraseña de sudo]  
>     [2] Instalar en /home/wachin/opt (en ~/opt/REAPER)  
>     
>     O, introduce una ruta que comience con / o ~/ para instalar en esa ruta  
>     (por ejemplo, /foo para instalar en /foo/REAPER, o ~/foo para instalar en ~/foo/REAPER)  
>     
>     Ruta para instalar [1, 2, o /cualquier ruta]:

ponga uno:

1

eso instalará Reaper en /opt/ y de Enter

y pregunta algunas cosas, ponga

y

y pregunta:

> 
>     **Would you like to add desktop integration for this install [Y/N]?:**

que traducido es:

> 
>     **¿Le gustaría agregar integración de escritorio para esta instalación [Y/N]?:**

y pongale yes:

y

y de ENTER

luego pregunta:

> 
>     **Would you like to symlink /usr/local/bin/reaper to /opt/REAPER/reaper [Y/N]?:**

que traducido es:

> 
>     **¿Le gustaría crear un enlace simbólico /usr/local/bin/reaper a /opt/REAPER/reaper [Y/N]?:**

pongale que si: “y” porque si no no funciona

luego pregunta:

> 
>     Confirm:
>     Copy files to: /opt/REAPER
>     + Perform desktop integration for /opt/REAPER/reaper
>     + Symlink /usr/local/bin/reaper to /opt/REAPER/reaper
>     
>     Proceed with installation [Y/N]?:

cuya traducción es:

> 
>     Confirmar:
>      Copiar archivos a: /opt/REAPER
>      + Realizar integración de escritorio para /opt/REAPER/reaper
>      + Enlace simbólico /usr/local/bin/reaper a /opt/REAPER/reaper
>     
>     ¿Continuar con la instalación [Y/N]?:

pongale “y” y su contraseña y de Enter para integrar Reaper a su sistema Linux.

Y bueno tal vez se pongan a pensar porque el desarrollador no crea un deb o un AppImage, bien yo pienso que el desarrollador tal vez lo desarrolla en una MAC o en Windows y que desde allí lo porta a los otros sistemas operativos y gracias a Dios está en Linux, y lo que ha puesto es una forma de instalación básica para Linux

![](images/image_017.webp)

**Y para lanzarlo** pues ustedes ya saben que 1ro hay que abrir QJackCtl y darle Play y abrir luego Reaper

### Cargando un Multitrack

Voy a cargar el multitrack de la alabanza:

La Niña de tus ojos

En el siguiente ejemplo tengo seis tracks:

![](images/image_018.webp)

y le doy clic en:

Insertar - Archivo

![](images/image_019.webp)

allí buscar los archivos y seleccionar uno y tener aplastada la tecla “Shift” y luego con la flecha del teclado hacia abajo o arriba (depende de dónde los va a coger) seleccionar todos:

![](images/image_020.webp)

y dar clic en Open y yo las insertaré por separado:

![](images/image_021.webp)

y las importa:

![](images/image_022.webp)

y dar clic en Play

Yo lo que he hecho es que quería escuchar bien el bajo, para eso le bajé el sonido al resto.

Dios le bendiga

**Consultas**

**How to Import a Set of Multitracks into Reaper**  
<https://www.youtube.com/watch?v=4ITD76c331I>
