---
description: "Tutorial para instalar las voces de Loquendo y Balabolka en Linux con PlayOnLinux y Wine 3.0.1, incluidos MSXML3 y Hunspell."
tags:
  - balabolka
  - loquendo
  - texto a voz
  - playonlinux
  - wine
alternate: EN/Balabolka/20200301-texto-a-voz-con-balabolka/text-to-speech-balabolka-loquendo-playonlinux
---
# Texto a Voz con Balabolka y Loquendo en PlayOnLinux (Wine 3.0.1)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/03/texto-voz-con-balabolka-y-voces.html

---

Cómo instalar las voces de Loquendo en Linux  

TUTORIAL APLICABLE A:

- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y no oficiales como: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc y Sistemas Operativos basados en [Debian](https://distrowatch.com/table.php?distribution=debian) como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)

y debería de funcionar en:

distribuciones que usan la administración de paquetes [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) como [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc

- Otros Linux basados en [Arch Linux](https://distrowatch.com/table.php?distribution=arch) como: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)
- y otras distribuciones independientes de Linux como: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc.  _Pero allí se usan otros comandos para instalar aplicaciones los cuales usted deberá de buscar._

_Para 64 bits_

Antes de seguir les dejo un vídeo tutorial para Linux Mint 19.3 de 64 bits que hice para Raul Cruz Icaza   

![](images/image_001.webp)  

pues el no lo podía instalar:  

[Ver contenido embebido](https://mega.nz/embed#!ilcH2KIB!rk_XVGsk-oqs1YxENyNTWnT4AnnAiqo7grtUZQgidiI)

**Nota:** En el video les instalo Loquendo Director, ese también se puede instalar en 32 y 64 bits (solo que la gente prefiere Balabolka pues el otro no tiene tantas opciones). Además al final del video me doy cuenta que antiX 19 no tiene instalado pulseaudio(no lo usa - pero la gran mayoría de Linux si lo usa-) el cual es necesario para la máquina virtual VirtualBox así que tuve que instalarlo para poder escuchar sonido dentro de ella.   

Pueden descargar el video tutorial de aquí:  
<https://mega.nz/#F!HwElDCpY!cPifuHZloqHpfQheXkVixQ>  

**Ahora si les dejo el _tutorial hecho en antiX 19 de 32 bits_**  

**1.- Descargas Necesarias (sirven para 32 y 64 bits):**

**DESCARGAR LOQUENDO 2019 - [ ESPAÑOL ] Habla lo que escribes | ( TODAS LAS VOCES ) - YouTube**  
<https://www.youtube.com/watch?v=-Kyli6r1ppw>  

![](images/image_002.webp)  

**Nota:** Cuando descargue instaladores .exe o .msi guardelos dentro de una o dos carpetas, no los guarde dentro de carpetas y otras carpetas dentro de otras carpetas pues después la ruta se va a hacer muy larga y es posible no lo pueda instalar.  

**Descargue Balabolka** desde:  

<http://www.cross-plus-a.com/es/balabolka.htm>  

![](images/image_003.webp)  

una vez descargado descomprima el zip  

![](images/image_004.webp)  

#### 2.- Instalar PlayOnLinux

#### Ponga en una terminal lo siguiente para:

    ****Ubuntu**
    Los siguientes comandos son únicamente para Ubuntu y sabores de Ubuntu,
    NO debe usarlos en otras distribuciones Linux.

    Para Ubuntu 14.04, 16.04, 18.04, 20.04 de 64 bits **
    sudo apt-get install playonlinux
    **Para Ubuntu 14.04, 16.04 de 32 bits**
    sudo apt-get install playonlinux
    **Nota: Se da cuenta que en Ubuntu para 64 y 32 bits se usa
    sólo un comando, si, eso es lo bueno de Ubuntu, está hecho para
    facilitar las cosas, si, como ninguna otra distribución Linux,
    lastima que ya no hagan la distribución de 32 bits**

**Descargas:**  
[Ubuntu](https://ubuntu.com/)  
[Sabores de Ubuntu](https://ubuntu.com/download/flavours)  

    ****Linux Mint**
    Los siguientes comandos son únicamente para Linux Mint, yo lo he probado en
    la versión "Linux Mint 19.3 Cinnamon de 64 bits" así que debería funcionar
    en las otras versiones de Linux Mint como son MATE y XFCE que están dentro
    de cada versión que tienen como "Package base" a Ubuntu.

    Los siguientes comandos para Linux Mint NO debe usarlos en otras 
    distribuciones Linux:

    Para Linux Mint de 64 bits **
    sudo apt-get install playonlinux winehq-stable wine32:i386
    **Para Linux Mint de 32 bits**
    sudo apt-get install playonlinux winehq-stable
    **Nota: Linux Mint tiene una version basada en Debian la cual se llama
    LMDE y en este momento van por la version 4 que tiene nombre Debbie, 
    los comandos puestos arriba lo más seguro es que no funcionen allí.

    Nota 2: Dejará de haber 32 bits en Linux Mint 20, pero es posible 
    que la versión de Linux Mint Debian siga teniendo 32 bits.**

**Descargas:**  
[Linux Mint 19.3 "Tricia" - Cinnamon (64-bit)](https://www.linuxmint.com/edition.php?id=274)  
[Linux Mint LMDE 4 Debbie](https://www.linuxmint.com/download_lmde.php)  
[Linux Mint Releases (dentro versiones XFCE, MATE)](https://www.linuxmint.com/download_all.php)  

    ****antiX Linux**
    Los siguientes comandos son únicamente para antiX Linux, los he probado
    en antiX 17 de 32 bits y antiX 19 de 64 y 32 bits y NO debe usarlos en 
    otras distribuciones Linux

    Para antiX 17 y 19 de 64 bits **
    sudo apt-get install playonlinux wine wine32:i386

    **Para antiX 17 y 19 de 32 bits**
    sudo apt-get install playonlinux wine

    **Nota: A esta fecha 8 de Abril del 2020 antiX 17 (que está basado en Debian 9 Stretch)
    ha sido archivado lo mismo que Debian 9 Stretch, pero aún así se lo puede conseguir, sólo
    que no tiene los programas más actuales y para mi mejor es la interfaz de antiX 19**

**Descargar** [antiX Linux:](https://antixlinux.com/download/)   
[antiX 19](https://sourceforge.net/projects/antix-linux/files/Final/antiX-19/)  
[antiX 17](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/)  
[Raíz de las descargas](https://sourceforge.net/projects/antix-linux/files/)  

**MENSAJE DURANTE LA INSTALACIÓN**  
Durante la instalación es posible que aparezca esto:  

![](images/image_005.webp)  

muévase con [teclas de dirección](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) y luego confirme con la [barra espaciadora](https://es.wikipedia.org/wiki/Barra_espaciadora) para que acepte la licencia y continúe:  

![](images/image_006.webp)  

estas son algunas fuentes tipográficas de Microsoft que es necesario instalar.  

**Nota:** El comando instalación arriba mencionado es para Ubuntu y derivados de Debian. Para otros Sistemas Operativos Linux consultar en Internet.  

#### **3.- INSTALAR UNA VERSION DE WINE 3 EN PLAYONLINUX**

**Nota Importante:**  

- Sistemas Operativos Linux después del 2018 sólo pueden ejecutar correctamente en PlayOnLinux versiones de Wine desde la 2.16  _(en las pruebas que yo he hecho)_ y con más exactitud la versión 3.0.1 en adelante (no usen la 3.0 pues esa no le pone icono a la aplicación)  
- Sistemas Operativos Linux anteriores al 2018 si pueden ejecutar versiones de Wine 1.7, 1.8, 1.9, 2.0 además de las nuevas versiones 3.0.1, 3.15, etc hasta donde estén disponibles  _(las versiones más nuevas no se podrán instalar en Sistemas Operativos Linux anteriores al 2018)_ en PlayOnLinux.  

Para este tutorial usaremos la versión **Wine 3.0.1** porque en esta versión funciona bien e-Sword en todas las pruebas que he hecho  _(_ en Linux antes del 2018 y después del 2018).  

En PlayOnLinux en la ventana principal vaya a:  

**Herramientas** /**Gestiona versiones de Wine**  

![](images/image_007.webp)  

Por cierto, si usan un **Sistema Operativo Linux de 64 bits** les aparecerá dos pestañas, **instalen allí como por defecto les aparece** (es decir en la x86):  

![](images/image_008.webp)  

En mi caso yo estoy usando un sistema operativo Linux de 32 bits y solo me aparece una pestaña, para instalarla:  

![](images/image_009.webp)  

en la imagen de arriba voy a instalar la versión **3.0.3** pues que tengo algunas instaladas y la 3.0.1 no la tengo disponible  

Le aparecerá una ventana y de clic en Siguiente, luego la siguiente ventana del progreso:  

![](images/image_010.webp)  

**Nota:** Le pido que instale esta versión pues el programa funciona bien aquí, pero asegurese de que no esté siendo usada esa versión por otro programa que usted haya instalado (pues cuando uno ha instalado algunos programas en PlayOnLinux las versiones que hemos usado no deben ser usadas otra vez):  

![](images/image_011.webp)  

**Nota:** El candado sólo aparece en versiones modernas de PlayOnLinux  

**4.- INSTALE BALABOLKA**  

En PlayOnLinux de clic en el + y clic en: "Instalar un programa no listado", **Siguiente, Siguiente, Siguiente** y en "**Instalar un programa en una nueva unidad virtual** " y pongale nombre ejemplo:  

**balabolka2wine3**  

elegir:  

**-Use otra versión de wine**  
**-Configurar wine**  

En version de wine escoja la 3.x.x que instaló  

en la ventana de "**Configuración de Wine** " de clic en la pestaña "**Graficos** " y ponga en "**Resolución 120** (o la mejor para su monitor), y clic en **Aplicar** y **Aceptar**  

de clic en el botón "**Expĺorar** " y busque el instalador **setup.exe** clic en "**Siguiente** " e instálelo y al final cierre la ventana de fin de instalación. **Cuando se acabe de instalar** desmarque la opcion para ejecutar después de instalar  

A lo que aparece la siguiente ventana, cree el atajo para:  

**balabolka.exe**  

Pongale nombre:  

**Balabolka (wine 3.0.3)**  

luego que aparece la ventana otra vez, dígale que ya  

**"No quiero crear otro atajo"**  

y **siguiente**  

[Ver contenido embebido](https://draft.blogger.com/video.g?token=AD6v5dysW3OMsEoeu6XjHhb_5wu3ECOXc5r8-tBem6Ld08BMtnnSUE5EikBLRI8q_I5Rw5nN6shUivD0WKNCjcxCPX6p_pNAftca3a5l1sTfxXBZ3WAFVi7XaLb4oOe3zKmC423xWGGd&origin=facilitarelsoftwarelibre.blogspot.com)

**5.- INSTALAR VOCES LOQUENDO**  

Para instalar el programa que hemos descargado, en PlayOnLinux clic en la tuerca y clic en la pestaña "**Miscelaneo** " y clic en "**Ejecutar un archivo .exe en esta unidad** " y busque el archivo y siga las instrucciones del siguiente video:  

[Ver contenido embebido](https://draft.blogger.com/video.g?token=AD6v5dx9zkGfoPcEd4JSu00PohoNkDhX1uFuz02SV2wwSvctB5_yZiiCJcFD4RwKAwLTOtINhbw4GMKW0fHpY79BCF0PZ7Id7xAsCjWGriWGq9eyjMkVoBTrF6vhIHfJPX33CZFXPrks&origin=facilitarelsoftwarelibre.blogspot.com)

Nota: En el video yo le pongo nombre "balabolka (Wine 3.0.3)", pero era de haberle puesto un nombre más bonito como por ejemplo:  

**Balabolka + Voces Loquendo (Wine 3.0.3)**  

**Pero si es posible cambiarle el nombre a la unidad virtual así:  

![](images/image_012.webp)  

y escribir el nombre que querramos:  

![](images/image_013.webp)  

y ahora sí:  

![](images/image_014.webp)  

**6.- INSTALAR EL COMPONENTES MSXML3**  

En la pestaña "Instalar Componentes" buscar msxml3 e instalarlo:  

[Ver contenido embebido](https://draft.blogger.com/video.g?token=AD6v5dw1NoTIEQ5WCdaNXAs6rSBG2F1Oa1XNU4mJAckrHgFc9Mlr25Si8q61jupgUGVZsuqOmar6kkLQWm8hp7DnbKjVq-PPj7lpFCnAOSDZSMyU1KOnnuU4p9quYOBdGEyxtGIeywPq&origin=facilitarelsoftwarelibre.blogspot.com)

**Nota de Agradecimiento:** Gracias indirectas al que respondió al mensaje de [error OLE 80004001 ](https://ubuntuforums.org/showthread.php?t=1727499)que aunque no era para Balabolka funcionó (allí dice que hay que instalar msxml3)  

**7.- INSTALE HUNSPELL**  

Búsque hunspell en:  

<http://www.cross-plus-a.com/es/balabolka.htm>  

Esto es necesario para poder corregir la ortografía, está al final de la página, allí debe buscar el idioma que necesita, ejemplo yo necesito español e inglés:  

![](images/image_015.webp)  

darle clic para que se pueda descargar el archivo .zip, luego descomprímalo para que pueda tener el ejecutable  

Instale allí mismo en "**Miscelaneo** ", en:  

"**Ejecutar un archivo .exe en esta unidad** "  

y busque el ejecutable que necesita e instálelo:  

[Ver contenido embebido](https://draft.blogger.com/video.g?token=AD6v5dyKqMD4fA4_S2ITm_ImI7owc9wDHlqoy4K6m09tRaSAltswWEcNEo6ag0S1jc2Xdy6_s9sKMc-GQ_5Dn5uyBTepX3iPYii5HF4RTAWrNAFG4bQKoetbhgj55vxvZs5bz5S0fYw&origin=facilitarelsoftwarelibre.blogspot.com)

**8.- INSTRUCCIONES DE USO**  

Abra Balabolka de esta manera:  

![](images/image_016.webp)  

espere hasta que se abra, y buque en la pestaña de SAPI 4 y allí están:  

![](images/image_017.webp)  

La mejor calidad son las de "44100L", y clic en el botón de "Leer en voz alta" (esto con algún texto que hayan escrito o pegado):  

![](images/image_018.webp)  

**9.- CÓMO RESALTAR PALABRAS CON ERRORES**  
Se puede configurar para que las palabras que escribimos mal se puedan distinguir, haga esto:  

![](images/image_019.webp)  

luego marque donde le indico en las flechas:  

![](images/image_020.webp)  

y después ya aparecerán así las palabras erroneas:  

![](images/image_021.webp)  

**Nota:** Cuando cierren Balabolka no se asusten si luego no aparece, estará guardado aquí:  

![](images/image_022.webp)  

y el siguiente video para que vean que me funciona a mi en antiX 19 de 32 bits (está basado en Debian 10 Buster):  

[Ver contenido embebido](https://draft.blogger.com/video.g?token=AD6v5dyvhkZ33l_D1DE5AG8UUy8xWNoySHHOhha2b8VKjzUG-SFzxiB8Jl9Z0WHGLA9p8eX7Hq_KfbpA4NNuwdnXP_6CqW_d8rYWfQLec_tFFE9rpFpww5rApCNmN30dT6tonTrjyXM_&origin=facilitarelsoftwarelibre.blogspot.com)

Y para cerrar el programa hagan así:  

![](images/image_023.webp)  

Porque sino se les queda escondido iconizado.  

**PARA CONVERTIR EL TEXTO A MP3**  
Den clic en este icono:  

![](images/image_024.webp)  

Me comentan cualquier pregunta  

Dios les bendiga
