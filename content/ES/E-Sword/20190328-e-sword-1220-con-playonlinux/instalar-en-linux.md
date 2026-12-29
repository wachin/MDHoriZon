---
description: "Guía paso a paso para instalar e-Sword 12.2.0 en Linux con PlayOnLinux, Wine y sus componentes, módulos y fuentes."
tags:
  - e-sword
  - playonlinux
  - wine
  - software bíblico
  - linux
alternate: EN/E-Sword/20190328-e-sword-1220-con-playonlinux/install-e-sword-12-2-0-on-linux-with-playonlinux
---
# Instalar e-Sword 12.2.0 en Linux con PlayOnLinux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html

---

![](images/image_001.webp)

**REVISADO 2024/07/26** Hola, soy Washington Indacochea Delgado, soy usuario de un Sistema Operativo Linux, en mis viejos tiempos cuando usaba mucho Windows siempre tenía instalado el programa e-Sword el cual es una CompuBiblia y como me pasé a Linux, buscando, encontré la manera de poder instalar e-Sword en Linux y que funcione bien  

**TUTORIAL APLICABLE A:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y no oficiales como: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc y Sistemas Operativos basados en [Debian](https://distrowatch.com/table.php?distribution=debian) como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)  

**y debería de funcionar en:**  
distribuciones que usan la administración de paquetes [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) como [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Otros Linux basados en [Arch Linux](https://distrowatch.com/table.php?distribution=arch) como: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- y otras distribuciones independientes de Linux como: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _Pero allí se usan otros comandos para instalar aplicaciones los cuales usted deberá de buscar._**  

**Nota 1:** A esta fecha lunes 28 de junio 2021 ya ha salido desde hace algún tiempo la versión 13.0.0 en [e-Sword.net](http://e-Sword.net), y si se la puede instalar pero necesita la instalación de Windows Media Player y sólo lo he podido instalar con la versión 11 y haciendo que Wine imite la versión de Windows XP pero no reproduce los audios de las Biblias (lo cual es lo nuevo que trae la [versión 13](https://www.e-sword.net/changes.html) de e-Sword y sólo en algunas versiones de Biblias con audio) así que por esta razón lo mejor es usar e-Sword 12.2.0, por el momento hasta que salga alguna versión nueva que se pueda instalar y funcionar bien en Wine.  

**Nota 2:** No se salte los pasos, aquí el orden de los factores si afecta al producto. _Si se salta los pasos no sé si le funcionará bien e-Sword_.   

    **MICRO RESUMEN**
    Esto para alguien que ya entienda el funcionamiento de PlayOnLinux:  
    - Instalar PlayOnLinux y allí una versión de Wine:  
      Para Ubuntu 18.04 (trae wine 3) y sabores, y Debian 10 Buster  
    (trae wine 4) y derivados de éste la versión 3.0.1 de Wine   
    funciona bien  
      Para Ubuntu 20.04 (trae wine 5) y para Debian 11 Bullseye (trae  
    wine 5) la versión 5 funciona bien  
    Como regla general en su Sistema Linux está instalado un paquete  
    wine, Usted puede ver en Synaptic la versión e instalando esa en   
    PlayOnLinux debería funcionar bien e-Sword (y tambien puede que   
    funcionen versiones un poco anteriores y superiores, eso es  
    probando).  
    - Usar en PlayOnLinux el tipo de Unidad Virtual de 32 bits así   
    sea que tenga un S.O. de 64 bits.   
    - Instalar e-Sword en una Nueva Unidad Virtual. En la versión 
    a imitar de Windows elegir siempre Windows 7  
    - Copiar e-Sword Extraido en la carpeta de e-Sword en
      /home/Usuario/PlayOnLinux's virtual drives/esword1220winexx/drive_c/Program Files/e-Sword/
    - En la Unidad Virtual de e-Sword instalar los siguientes componentes:
      mfc42
      msls31   
      wsh57
    - Poner a riched20 y oleaut32 como "librería nativa y luego interna"  
    - Instalar módulos para e-Sword  
    - Opcional instalar el componente: FontsSmoothRGB si no se ven tan nítidas las letras (ejem Hebreo)

## 1.- Descargas necesarias

**a) e-Sword 12.2.0 ye-Sword 12.2.0 Extraido**

<https://mega.nz/folder/ukNR1RDb#otYZm4_Uzn-c0n9A66Z1aQ>

**Nota:** Este enlace contiene una colección de versiones anteriores por si las desea usar.

descargue el instalador .exe y el archivo .tar.gz el cual es una carpeta:

![](images/image_002.webp)  

extraiga con clic derecho el tar.gz

![](images/image_003.webp)

**Nota:** La imagen de arriba es con el Administrador de Archivos Dolpin y con Ark para extraer aquí.

Explico que la carpeta e-Sword Extraido .tar.gz es parte del contenido del ejecutable e-Sword .exe, extraido con [UniExtract](https://facilitarelsoftwarelibre.blogspot.com/2024/07/extrayendo-ejecutables-de-windows-exe-conuniextract-en-linux-en-playonlinux-o-wine.html) donde abrí el .exe de e-Sword y lo extraje y tuve que realizar tres extracciones pues pasa de una forma de archivo a otra (si lo extraen ustedes mismos se darán cuenta - Quité algunos archivos repetidos). Les cuento que es posible crear un instalador con esa carpeta para facilitar la instalación, así, si ustedes quisieran podrían crear uno, dejo las instrucciones [aquí](https://youtu.be/Xkoh8e0l4BQ) (para usuarios avanzados, opcional. Claro que también lo podrían crear con otro tipo de programa ).

**c) Modulos**  

Instale los que yo he recopilado para fines didácticos (contiene lo mínimo necesario para poder explicar las características más importante del programa):  

**Compilación de Módulos de Biblias, Comentarios, Diccionarios para e-Sword (WachoPack)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/02/biblias-para-e-sword-wachopack-2018.html>  

y el enlace es el mismo que el otro para descargar los módulos que he compilado, solo que descarguelos como Zip pues de lo contrario se descargarían muchísimos archivos:

![](images/image_004.webp)

o  

los suyos que usted tenga  

## 2.- Instalar PlayOnLinux

Ponga en una terminal lo siguiente para los Sistemas Operativos a continuación:  

### Ubuntu

Los siguientes comandos son únicamente para Ubuntu y sabores de Ubuntu,

NO debe usarlos en otras distribuciones Linux:

    sudo apt-get install playonlinux

`

`Descarga:`

`

[Ubuntu](https://ubuntu.com/)

[Sabores de Ubuntu](https://ubuntu.com/download/flavours)  

### Linux Mint

Los siguientes comandos son únicamente para Linux Mint, yo lo he probado en

la versión "Linux Mint 19.3 Cinnamon de 64 bits" así que debería funcionar

en las otras versiones de Linux Mint como son MATE y XFCE que están dentro

de cada versión que tienen como "Package base" a Ubuntu.

Los siguientes comandos para Linux Mint NO debe usarlos en otras 

distribuciones Linux:

Para Linux Mint de 64 bits:

    sudo apt-get install playonlinux winehq-stable wine32:i386

Para Linux Mint de 32 bits

    sudo apt-get install playonlinux winehq-stable

**Nota**: Linux Mint tiene una version basada en Debian la cual se llama

LMDE y en este momento van por la version 4 que tiene nombre Debbie, 

los comandos puestos arriba lo más seguro es que no funcionen allí, 

no lo he probado pero podría funcionar sólo con los comandos para

Ubuntu.

**Nota 2**: Dejará de haber 32 bits en Linux Mint 20, pero es posible 

que la versión de Linux Mint Debian siga teniendo 32 bits.

**Descargas:**  
[Linux Mint 19.3 "Tricia" - Cinnamon (64-bit)](https://www.linuxmint.com/edition.php?id=274)  
[Linux Mint LMDE 4 Debbie](https://www.linuxmint.com/download_lmde.php)  
[Linux Mint Releases (dentro versiones XFCE, MATE)](https://www.linuxmint.com/download_all.php)  
otras versiones en: <https://www.linuxmint.com/>  

### antiX

Los siguientes comandos son únicamente para antiX

Para antiX 19 de 64 bits 

    sudo apt-get install playonlinux wine wine32:i386

Para antiX 19 32 bits 

    sudo apt-get install playonlinux wine

**Descargar** [antiX Linux:](https://antixlinux.com/download/)

[antiX 19](https://sourceforge.net/projects/antix-linux/files/Final/antiX-19/)  
[antiX 17](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/)  
[Descargas antiX Sourceforge](https://sourceforge.net/projects/antix-linux/files/)

### MX Linux

Para Instalar PlayOnLinux en MX Linux primero instalar Wine, diríjase a:

MX Instalar paquetes

![](images/image_005.webp)

y en MX Instalar paquetes dar clic en Misc y Wine:

![](images/image_006.webp)

en la imagen de arriba yo lo tengo ya instalado, pero ustedes deben dar clic en el botón Instalar, y después poner en la terminal:

    sudo apt-get install playonlinux

Descargas:

[MX Linux]( https://mxlinux.org/ )

[Descargas MX Linux Sourceforge ](https://sourceforge.net/projects/mx-linux/files/)  

**Nota:** Los comandos para otros Sistemas Operativos Linux debe consultar en Google  

#### DURANTE LA INSTALACIÓN

#### Durante la instalación en Ubuntu es posible que aparezca esto:

![](images/image_007.webp)  

muévase con [teclas de dirección](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) y luego confirme con la [barra espaciadora](https://es.wikipedia.org/wiki/Barra_espaciadora) para que acepte la licencia y continúe:  

![](images/image_008.webp)  

esas son algunas fuentes tipográficas de Microsoft  

### Las fuentes tipográficas de microsoft

En Ubuntu y Debian este paquete tiene el mismo nombre, pero podría cambiar en otros Sistemas Operativos Linux 

Como vemos en Ubuntu se instala automáticamente el paquete:   

ttf-mscorefonts-installer  
<https://packages.ubuntu.com/ttf-mscorefonts-installer>  

![](images/image_009.webp)

pero en los derivados de Debian como antiX, MX Linux, Linux Mint Debian Edition etc es posible o no que se instale automáticamente, así como en la sig imagen en MX Linux 21:

![](images/image_010.webp)

pueden buscar el paquete allí en synaptic con ese nombre y si no está instalado deben instalarlo, o también desde una terminal (debe estar cerrado synaptic):  

    ttf-mscorefonts-installer

el paquete en la página de Debian está en:

<https://packages.debian.org/ttf-mscorefonts-installer>  

éste instala las fuentes:  

      Andale Mono
      Arial Black
      Arial (Bold, Italic, Bold Italic)
      Comic Sans MS (Bold)
      Courier New (Bold, Italic, Bold Italic)
      Georgia (Bold, Italic, Bold Italic)
      Impact
      Times New Roman (Bold, Italic, Bold Italic)
      Trebuchet (Bold, Italic, Bold Italic)
      Verdana (Bold, Italic, Bold Italic)
      Webdings

e-Sword tiene una opción para fuentes tipográficas, allí si uno quisiera usar otras de las que vienen en e-Sword podrémos usar también estas de esta lista.

## **3.- INSTALAR EN PLAYONLINUX UNA VERSIÓN DE WINE**

Es necesario instalar en PlayOnLinux una versión de Wine:  

Para Ubuntu 18.04 Bionic ([trae wine 3](https://packages.ubuntu.com/bionic/wine-stable)) y sabores, y Debian 10 Buster  
([trae wine 4](https://packages.debian.org/buster/wine)) y derivados de éste la versión 3.0.1 de Wine   
funciona bien

Para Ubuntu 20.04 Focal ([trae wine 5](https://packages.ubuntu.com/focal/wine)) y para Debian 11 Bullseye ([trae wine 5](https://packages.debian.org/bullseye/wine)) así que la versión 5 funciona bien  

Como regla general en su Sistema Linux está disponible para instalar un paquete  
wine, Usted puede ver en Synaptic la versión, ejemplo en MX Linux 21 (basado en Debian 11 Bullseye) trae wine 5, en la siguiente imagen ya instalado:  

![](images/image_011.webp)

así, instalando en PlayOnLinux una versión de wine que esté disponible para la instalación debería funcionar bien e-Sword

Tambien puede que funcionen versiones un poco anteriores, y superiores; eso es probando:

#### **Pruebas que he hecho con diferentes versiones de wine en diferentes Linux:**

- Sistemas Operativos Linux después del 2018 sólo pueden ejecutar correctamente en PlayOnLinux versiones de Wine desde la 2.16 _(en las pruebas que yo he hecho)_ y con más exactitud la versión 3.0.1 en adelante (no usen la 3.0 pues esa no le pone icono a la aplicación)  
- Sistemas Operativos Linux anteriores al 2018 si pueden ejecutar versiones de Wine 1.7, 1.8, 1.9, 2.0 además de las nuevas versiones 3.0.1, 3.15, etc hasta donde estén disponibles _(las versiones más nuevas de wine no se podrán instalar en Sistemas Operativos Linux anteriores al 2018)_ en PlayOnLinux

y también pueden, si lo desean hacer, hacer sus propias pruebas.

#### **Istrucciones para instalar wine en PlayOnLinux**  

Para este tutorial usaré la versión **Wine 3.0.1** porque lo hecho en MX Linux 19 de 32 bits basado en Debian 10 Buster (usted deberá elegir la que sea necesaria para su Sistema Operativo Linux según vimos antes)

**Nota:** Si ustedes quisiera podrían usar algúnas de las subversiones de esa versión, una de las razones de hacer eso es por si ustedes por la instalación de algún otro programa necesitaran una subversion de esa como puede ser **wine 3.1, 3.2, 3.3, etc**  

En PlayOnLinux en la ventana principal vaya a:  

**Herramientas** /**Gestiona versiones de Wine**  

![](images/image_012.webp)  

Por cierto, si usted tiene un **Sistema Operativo Linux de 64 bits** les aparecerán dos pestañas como en la siguiente imagen que les he conseguido:   

![](images/image_013.webp)

por defecto estará la pestaña:

Versiones de Wine (x86)   

Instalaré yo la versión de wine:

**3.0.1**

![](images/image_014.webp)  

haga usted lo mismo y aparecerá la siguiente ventana, clic en siguiente:  

![](images/image_015.webp)  

empezará la descarga:  

![](images/image_016.webp)  

debe quedar así:  

![](images/image_017.webp)  

cerrar esa ventana.  

## **4.- INSTALAR E-SWORD**

En PlayOnLinux de clic en el **+** y clic en: "**Instalar un programa no listado** ":  

![](images/image_018.webp)  

clic **Siguiente**, **Siguiente**, **Siguiente**:  

![](images/image_019.webp)  

y en "**Instalar un programa en una nueva unidad virtual** ":  

![](images/image_020.webp)  

y **Siguiente**, y póngale nombre sin espacios, ejemplo:  

eSword1220wine301  

![](images/image_021.webp)

**Nota:** Si usted usara otra versión de wine como ejemplo la versión de wine 3.0.2 eso deberá de escribir.  

elegir marcar las siguientes dos opciones:  

  * Use otra versión de wine
  * Configurar wine

![](images/image_022.webp)

De **Siguiente**  

En la siguiente ventana, en la versión de wine escoja a la que nos referimos:  

![](images/image_023.webp)  

**Nota:** Si usa un sistema operativo Linux de 64 bits le aparecerá así, deje allí tal como está por defecto en la de 32 bis:  

![](images/image_024.webp)  

dele **Siguiente**.  

**Ahora,** es posible que en este momento le aparezca un mensaje que dice en resumen que no se puede encontrar **wine-mono**:  

![](images/image_025.webp)  

de clic en el botón "Instalar":  

![](images/image_026.webp)  

Si luego aparece otra ventana que dice sobre que no se encuentra **wine-gecko** también instalen (_esto puede demorar algún tiempo_)

En la siguiente ventana de "**Configuración de Wine** " en la pestaña "**Gráficos** " ponga en "**Resolución 110"**:  

![](images/image_027.webp)

En la versión a imitar si usted lo instala en Debian 12 y basados en este como por ejemplo MX Linux 23 y otros como Ubuntu 24.04 LTS pongale en la versión a imitar Windows 7:

![](images/image_028.webp)  

Si desea puede probar ponerle Windows 8 o Windows 10, pero recordemos que e-Sword 12.2.0 es del 2020:

<https://www.e-sword.net/faq.html>

![](images/image_029.webp)  

La traducción de lo que dice allí es:

"Preguntas frecuentes  

¡Acabo de instalar e-Sword 14 y no arranca!  

e-Sword 14 requiere que el Reproductor de Windows Media esté instalado y habilitado. Las instrucciones para hacerlo están disponibles aquí: Obtener el Reproductor de Windows Media  

¡e-Sword 14 sigue sin iniciarse! ¿Y ahora qué?  

Si no puede instalar el Reproductor de Windows Media, puede descargar e-Sword 12.2 aquí:

e-Sword v12.2.0 - Instalación - 56.9 MB, actualizado el 28/08/2020**"**

**Aplicar y Aceptar  

Nota: Si más adelante cuando ya esté instalado y funcionando el programa e-Sword, no le gusta el tamaño de las letras, si se puede cambiar a otra resolución, ejemplo: 100, o 120; más abajo dejaré una explicación.  

Clic en **Aplicar** y **Aceptar**. Ahora de clic en el botón "**Expĺorar** ":  

![](images/image_030.webp)  

y busque el instalador, clic en "Open" y luego clic en "Siguiente":  

![](images/image_031.webp)

e instálelo:  

![](images/image_032.webp)

y al final cierre la ventana de fin de instalación (Finish).  

Y le aparecerá una nueva ventana, pero si no le aparece es posible que se haya quedado escondida abajo en la "[Barra de tareas](https://es.wikipedia.org/wiki/Barra_de_tareas)":  

![](images/image_033.webp)  

dele clic allí para que aparezca (tal vez se demore un poco en aparecer). 

Pero en caso que se haya colgado esa ventana cierrela y vuelvala a abrir en las configuraciones de PlayOnLinux en:

![](images/image_034.webp)

allí seleccionando la aplicación que hemos instalado clic en:

 _Crear un nuevo acceso directo de esta unidad virtual_

![](images/image_035.webp)

y volverá a aparecer  

Esa ventana sirve para crear un atajo de e-Sword en PlayOnLinux. Dele clic a:  

e-Sword.exe  

![](images/image_036.webp)

clic en Siguiente:  

![](images/image_037.webp)

y ponga nombre con la version de wine (_esto es para diferenciar por si instala más aplicaciones en PlayOnLinux_):  

e-Sword 12.2.0 (wine tu versión)  

![](images/image_038.webp)

Clic en **Siguiente**. Luego aparecerá otra vez la ventana y dele clic en "**No quiero crear otro atajo** " y **Siguiente:**  

![](images/image_039.webp)

#### 5.- INSTALAR E-SWORD EXTRAIDO

Este simplemente es el mismo e-Sword pero extraido su contenido con "Universal Extractor" (hubo que hacer tres pasos), y poniendo el contenido en una carpeta

Para instalar dar clic en la ventana principal de PlayOnLinux dar clic en el programa "**e-Sword** " que hemos instalado y de clic derecho y clic en:

**"Abre el directorio de la aplicación"**

![](images/image_040.webp)

pero si no se le abre el directorio con el administrador de archivos que usted use, vea la siguiente entrada:

**Cómo cambiar el Administrador de Archivos Predeterminado de Linux desde la terminal**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-cambiar-el-administrador-de-linux-desde-la-terminal.html>  

allí lea desde el título:

**"Comandos para cambiar a los siguientes administradores de archivos"**

y ponga en la terminal el comando para el Administrador de archivos que usted use

y copie el contenido de la carpeta:

![](images/image_041.webp)

y pegarlo allí en el directorio de la aplicación 

#### **6.- INSTALAR COMPONENTES DE PLAYONLINUX**

**Para instalar este tipo de módulos, dar clic en la ventana principal de PlayOnLinux dar clic en el programa "e-Sword** " que hemos instalado y de clic en la **tuerca(configurar)**:  

![](images/image_042.webp)  

clic en la pestaña "**Instalar componentes** ":  

![](images/image_043.webp)  

**Nota**: Si esta o alguna imagen no se ve con todo su detalle la puede abrir con clic derecho en una nueva pestaña y allí la podrá ver bien.  

**Lista de componentes a instalar**  
Busque e instale uno por uno estos componentes (_puede ayudarse seleccionando y escribiendo en el teclado_):  

mfc42  
msls31  
wsh57

En la siguiente imagen en la pestaña "**Instalar Componentes** " voy a buscar a **mfc42**  

![](images/image_044.webp)  

Cuando de clic en el botón "**Instalar** " y espere hasta que la ventana que ha aparecido se cierre solita:  

![](images/image_045.webp)  

una vez que se cerró ya se instaló.  

En la siguiente imagen voy a buscar a **msls31**:  

![](images/image_046.webp)  

y por ultimo voy a buscar a **wsh57**

![](images/image_047.webp)

#### 7.- AÑADIR Y CONFIGURAR OLEAUT32 Y RICHED20

Ahora hay que configurar **riched20** and **oleaut32** como "**nativa, y luego interna** "  

De clic en la ventana "**PlayOnLinux configuración** " en la pestaña "**Wine** ":  

![](images/image_048.webp)  

aparecerá una ventana que se llama "**Configuración de Wine** ", allí de clic en la pestaña "**Librerías** ":  

![](images/image_049.webp)  

y allí en "**Nueva sustitución de librería** " en la casilla escríba "**riched20** " (sin comillas) y añadala (clic en el botón "Add"):  

![](images/image_050.webp)  

en la imágen de arriba en la flecha 3 esa flechita hacia abajo si le dan clic es para que se cerciore de que la ha elegido correctamente. Luego haga lo mismo busque **oleaut32** y añadala y clic en "**Aplicar** " y "**Aceptar** ":  

![](images/image_051.webp)  

Al hacer esto se añadirán automáticamente como "**librería nativa y luego interna** " que es lo que se necesita  

#### 8.- INSTALAR MÓDULOS DE BIBLIAS, COMENTARIOS, Y OTROS EN EJECUTABLES .EXE

Para instalar este tipo de módulos en la ventana principal de PlayOnLinux dar clic en el programa "**e-Sword . . . . .** " que hemos instalado y de clic en la **tuerca(Configurar)**:  

![](images/image_052.webp)  

y clic en la pestaña "**Miscelanea** " y clic en "**Ejecutar un archivo .exe en esta unidad virtual** "  

![](images/image_053.webp)  

y busque el lugar donde tenga el ejecutable de su instalador de módulo o módulos, instálelo como lo haría en Windows  

**Nota**: En caso de que PlayOnLinux se cuelgue, cierre todas las ventanas y vuelvanlo a abrir. O reinicie el ordenador.  

#### 9.- INSTALAR MÓDULOS DE BIBLIAS, COMENTARIOS, Y OTROS EN CMTI, CMTX, DCTI, MAPX, REFX, ETC

Cuando usted vaya a querer instalar módulos de Biblias, comentarios, diccionarios u otros ejemplo desde:  

**EQUIPO BIBLIOTECA HISPANA INT**  
Sitio Nuevo:  
<https://www.bibliotecahispana.com/>  
Sitio viejo:  
<https://eswordbibliotecahispana.blogspot.com/>  

donde últimamente ya no vienen módulos ejecutables .exe sino vienen en formatos .rar (si tiene algún inconveniente en descomprimir un .rar busque la solución [aquí](https://facilitarelsoftwarelibre.blogspot.com/search/label/WinRar)) y al descomprimirlos aparecen así:  

02BE_Macarthur.cmti  
03BE_Macarthur.dcti  
04BE_Macarthur.mapx  
05BE_Macarthur.refx  

a estos archivos hay que copiarlos a la carpeta del programa, para hacerlo, en la ventana principal de PlayOnLinux (_cierre todas las demás_) hay que dar clic derecho encima del programa **e-Sword** que hemos instalado y clic en "**Abrir el directorio de la aplicación** ":  

![](images/image_054.webp)  

y se le abrirá el Administrardor de archivos que esté usando usted en esa ubicación:  

![](images/image_055.webp)  

y allí debe pegar esos modulos. Yo le aconsejo que aplaste el atajo "**Ctrl + T** " para que se abra una pestaña al lado:  

![](images/image_056.webp)  

esa pestaña será un clon de la otra, desde allí busque los archivos de sus modulos, yo los tengo un la siguiente ruta:  

/home/wachin/Ejecutables-Windows/e-Sword modulos/Biblioteca Hispana/  

![](images/image_057.webp)  

doy clic y allí dentro:  

![](images/image_058.webp)  

dentro de esas carpetas hay varias carpetas de módulos, entre una de ellas tengo esta:  

![](images/image_059.webp)  

todos esos módulos los selecciono y los copio con clic derecho copiar:  

![](images/image_060.webp)  

y doy clic en la pestaña anterior y allí los pego  

![](images/image_061.webp)  

Cierre e-Sword y vuélvalo a abrir, y después de reiniciado el programa ya se harán visibles en sus respectivas pestañas o boton (_depende del tipo de modulo que haya instalado_) los nuevos módulos.  

**Nota:** Si borra alguno de los módulos ya no estará disponible en la aplicación.  

### 9.1 CÓMO LANZAR LA APLICACIÓN

Siga las siguientes instrucciones:  

![](images/image_062.webp)

#### 9.2 COMO DESHABILITAR MÓDULOS DE LAS BIBLIAS, COMENTARIOS, DICCIONARIOS +  

Si no quiere que aparezca algún módulo de clic en:

![](images/image_063.webp)

y allí desmarque las que no quiera ver:

![](images/image_064.webp)

**Nota:** Allí también están las demás pestañas.  

#### 10. PONER EN ESPAÑOL A E-SWORD

Clic en:  

"**Options/Apps Language** "  

y allí abajo está el **Español**:  

![](images/image_065.webp)  

y ahora en español la interfaz:  

![](images/image_066.webp)  

#### **11.- CAMBIANDO EL TAMAÑO DE LAS FUENTES DE WINE**

Si no le gusta el tamaño de las fuentes, puede cambiarlas así.  

En la ventana principal de PlayOnLinux clic en el programa **e-Sword . . .** que hemos instalado y clic en la **tuerca (Configurar)**:  

![](images/image_067.webp)  

allí de clic en la pestaña "**Wine** " y clic en "**Configurar Wine** ":  

![](images/image_068.webp)  

allí en la pestaña "**Gráficos** " cambie la resolución:  

![](images/image_069.webp)  

y clic en "**Aplicar** " y "**Aceptar** ". Cierre e-Sword si lo tenía abierto y cuando lo abra otra vez al programa verá que las fuentes tienen otro tamaño.  

#### **12.- ¿QUÉ FUNCIONA?**  

**Video:**

[Ver video en YouTube](https://www.youtube.com/watch?v=32HqKPp7quI)

He probado las siguientes características importantes y funcionan:  

- **Clic en versículos no se salta**:  

![](images/image_070.webp)  

- **Busqueda de palabras**. Clic en el binocular y elegir la Biblia en el idioma que uno va a buscar una palabra y así mismo la versión, y clic en el binocular a la derecha funciona:  

![](images/image_071.webp)

- **Búsqueda extendida en Diccionarios**, clic en "Diccionario/Búsqueda Extendida":  

![](images/image_072.webp)  

al seleccionar todos los diccionarios:  

![](images/image_073.webp)  

y poner una palabra a buscar (ejemplos: pan, aceite, pescado) y dar clic en el binocular:

![](images/image_074.webp)

si aparecen todos los diccionarios que uno ha seleccionado (en este caso todos), como se ven en la imágen de arriba se ven los diccionarios PDT y Certeza (los demás están más abajo)

**- Busqueda en libros Hebreo y Griego.-** Elejir una Biblia que use números Strong como la LXX+ (Strong's Hebrew and Greek Dictionaries):

![](images/image_075.webp)

y clic en "Biblia/Búsqueda" 

![](images/image_076.webp)

al escribir por ejemplo G2316 y dar clic en el binocular funciona:

![](images/image_077.webp)

**- Búsqueda de palabras de las Biblias en los Diccionarios.- **Esto es dándole doble clic a alguna palabra importante en el visor de las Biblias y debe aparecer abajo en Diccionarios unas "i" de información, allí uno le da clic a la pestaña que tenga para ver que dice funciona:

![](images/image_078.webp)

**- Reference Library.-** Clic en "Herramientas/Reference Library..." funciona:

![](images/image_079.webp)

**- Devocionales Diarios.-** Clic en "Herramientas/Devocionales Diarios..." funciona:

![](images/image_080.webp)

**- Visor de Gráficas.-** Clic en "Herramientas/Visor de Gráficas"... funciona:

![](images/image_081.webp)

**- Descargar módulos de Biblias.-** Desde el mismo programa:  

![](images/image_082.webp)

#### **13.- ¿QUÉ NO FUNCIONA?**

No funciona el cambio de temas de la aplicación, por defecto está en Azúl (**Blue**):  

![](images/image_083.webp)  

Si usted intenta cambiar a **Silver** o **Black** para aplicación se cuelga.  

#### 14.- PREGUNTAS FRECUENTES

**¿Si uso Ubuntu 16.04 puedo instalar Wine 1.7 en PlayOnLinux e instalar e-Sword 12.1.0?**  
Teóricamente si se puede, pero no lo he testeado, pero si puede hágalo y nos avisa  

**¿Puedo instalar e-Sword en Wine sin necesidad de usar PlayOnLinux?**  
Si, si se puede y usar winetricks para instalar los componentes(librerías), el problema es que si después usted instala más programas es muy posible que el registro se mezcle y luego ya no le funcione e-Sword. Por tal motivo es que hicieron PlayOnLinux para evitar ese problema ya que uno puede instalar cada aplicación en una diferente unidad virtual e incluso con una versión de Wine específica así no se mezclan los registros y no se le dañará la aplicación  

**¿En el punto "5" puedo mejor instalar los componentes en el punto 4 ya que allí también está la opción para instalar componentes?**  
No puede hacer esto debido a que e-Sword registra sus propios componentes primero y si los componentes los instala antes que e-Sword registre sus componentes al luego instalar los componentes indicados aquí en este tutorial no le funcionará bien la e-Sword, mejor siga las instrucciones   

**¿Qué hago si ya tenía instalada una aplicación con Wine 3.0.1?**  
Desinstale esa aplicación e instale e-Sword pues la versión de Wine 3.0.1 es la mejor que he encontrado para que funcione. Pero si quiere experimentar puede hacerlo  

**¿e-Sword es Software Libre?**  
Si, si lo es. Si usted da clic en "**Ayuda/Acerca de e-Sword . . .** ":  

![](images/image_084.webp)  

allí dice:  

![](images/image_085.webp)  

### 15 Fuentes tipográficas para Hebreo

Si usted necesita leer Hebreo y las fuentes por alguna razón no se vean bien haga lo siguiente, instale:   

    sudo apt install fonts-sil-ezra

y selecciónela en:

**Opciones > Fuente**

![](images/image_086.webp)

y verá mejor la fuente. Vista en synaptic:

![](images/image_087.webp)

cuya traducción dice:

"Ezra SIL es la misma tipografía que SIL Ezra y está basada en las formas de letras cuadradas de la tipografía de la Biblia Hebraica Stuttgartensia (BHS), un hermoso volumen del Antiguo Testamento familiar para los estudiosos del hebreo bíblico. La fuente Ezra SIL es una fuente OpenType "inteligente".

En esta versión se incluyen dos fuentes de esta familia tipográfica:

  * Ezra SIL versión 2.51 (Contiene el conjunto básico de caracteres Unicode necesarios para textos en hebreo bíblico, siguiendo la tipografía y tradiciones de la Biblia Hebraica Stuttgartensia).
  * Ezra SIL SR versión 2.51 (Contiene el mismo conjunto de caracteres Unicode que la anterior, pero con un estilo diferente de cantilación).

Consulta el registro de cambios (FONTLOG) para obtener información sobre esta y versiones anteriores."

también puede usar otra fuente para Hebreo, ejemplo:

**SBL Hebrew Font**

[https://www.sbl-site.org/educational/biblicalfonts_sblhebrew.aspx](https://www.sbl-site.org/educational/biblicalfonts_sblhebrew.aspx)

de clic donde dice: 

**Font Download**

![](images/image_088.webp)

si no ha creado la carpeta:

.fonts

![](images/image_089.webp)

creela en su usuario, vea los archivos ocultos con Ctrl + H y peguela allí

![](images/image_090.webp)

se ve así:   

![](images/image_091.webp)

También puede usar la fuente

**Noto Sans Hebrew**

del paquete:

    sudo apt install fonts-noto-core

que debería estar ya instalado:

![](images/image_092.webp)

y visto en e-Sword:

![](images/image_093.webp)

también puede probar con otras como:

[Culmus](https://culmus.sourceforge.io/download.html) [Culmus-fancy](https://culmus.sourceforge.io/taamim/index.html) que se instalan así junto con otras:

    sudo apt install culmus culmus-fancy

el paquete culmus visto en Synaptic:   

![](images/image_094.webp)

cuya traducción es:

"Fuentes hebreas TrueType y Type1 para X11

14 familias de fuentes hebreas. Contienen glifos ASCII de varias fuentes.

Estas familias proporcionan un conjunto básico de fuentes con serifas (Frank Ruehl), sin serifas (Nachlieli) y monoespaciadas (Miriam Mono). También se incluyen Miriam, Drugulin, Aharoni, David, Hadasim, etc. El soporte para marcas de cantilación está disponible en Keter YG."

![](images/image_095.webp)

esas debe revisarlas en e-Sword:

![](images/image_096.webp)

le he puesto algunas flechas indicando, pero todas las que aprecen en las fuentes Hebreas se pueden usar solo que hay unas que son demasiado pequeñas, bueno allí usted puede ver alguna que le guste. Lo mismo para el paquete culmus-fancy.

### 16 Instalar FontsSmoothRGB si no se ven muy nitidas las letras 

Instale este paquete así:

![](images/image_097.webp)

reinicie e-Sword (ciérrelo y además cualquier instancia de PlayOnLinux) y vea como queda. Además puede aumentarle el tamaño de las letras allí en e-Sword o también como mencionado más arriba en las configuraciones de Wine.  

### 17.- Agradecimientos

A Dios por haberme guiado a aprender todas las cosas necesarias para poder hacerlo funcionar a e-Sword y también para poder enseñar a otras personas cómo instalarlo en Linux.  

Agradezco también a Arthur Goicochea Admin de Biblioteca Hispana Int. <https://www.bibliotecahispana.com/> o [https://eswordbibliotecahispana.blogspot.com](https://eswordbibliotecahispana.blogspot.com/)/ (donde soy colaborador) porque me ha motivado a tener al día el tutorial para Linux

### **18.- Consultas**

**e-Sword**  
[https://appdb.winehq.org/objectManager.php?sClass=version&iId=31351](https://appdb.winehq.org/objectManager.php?sClass=version&iId=31351)  

**Problems with e-Sword 13 and Wine on Ubuntu - Tutorials - Bible Support**  
<http://www.biblesupport.com/topic/11288-problems-with-e-sword-13-and-wine-on-ubuntu/>

### **19.- Construcción de instaladores**

Es posible crear instaladores para las carpetas de los módulos de e-Sword y que se instalen como esos instaladores que a veces hay personas que hacen, aquí dejo unas instrucciones con Install Creator Free:

**Creando el instalador para e-Sword Extraído.exe para hacer funcionar eSword en Linux con PlayOnLinux**

<https://youtu.be/UL_zRbr8Aio>

**Creando instalador de e Sword 11.2.2**

<https://youtu.be/J5ZuTw7yHms>

Claro que también se pueden crear con algún otro tipo de programa

Dios les bendiga   
