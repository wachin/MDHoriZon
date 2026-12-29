---
description: "How to add the MX Linux repositories to Debian and Debian-based systems and use the MX Package Installer to install ksnip, yt-dlp and more."
tags:
  - mx linux
  - debian
  - repositories
  - package installer
  - yt-dlp
alternate: ES/deb/20231101-repositorio-mx-linux-en-debian/instalar-paquetes-mx
---
# Install the MX Linux repository on Debian and Debian-based Linux operating systems, and the MX Package Installer to install Ksnip, yt-dlp, and others

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html

---

This tutorial is for installing the MX Linux repositories on Debian and Debian-based operating systems that do not have them added, and for installing the MX Linux Package Installer, which is a Software Center with a collection of the best programs for Linux

## What programs can be installed from the MX Package Installer?

This program brings a Software Collection organized into **tabs or collections**, each one focused on a type of software or a specific need:

### 🖥️ Programs available in the MX Linux installer

    **Categoría**
    | **Nombre del Programa**
    | **Descripción**

    ---|---|---  

    **Acceso remoto**
    | ssh Conduit
    | Una forma sencilla de usar recursos remotos a través de una conexión
    cifrada SSH

    | TeamViewer
    | Acceso remoto TeamViewer

    | x11vnc
    | Servidor VNC para el entorno de ventanas X

    | GNOME Base
    | Instalación mínima de GNOME Shell

    | KDE5 Standard
    | Instala kde-standard,
    kde-plasma-desktop

    | LXDE
    | Instalación mínima de LXDE

    | MATE
    | Instalación mínima del escritorio MATE

    | Xfce
    | Xfce (MX Linux)

    | Asunder
    | Destripador y codificador gráfico de CD de audio

    | Audacious
    | Reproductor de audio ligero, estilo Winamp/XMMS

    | Audacity
    | Editor de audio multi-pistas

    | Clementine
    | Reproductor de música moderno y organizador de biblioteca

    | DeaDBeeF
    | Reproductor de audio sencillo

    | MOC
    | Reproductor de audio para consola de comandos, potente y fácil de
    usar

    | Pithos
    | Cliente de radio Pandora nativo

    | PulseEffects
    | Ecualizador de PulseAudio

    | Qmmp
    | Reproductor de audio tipo Winamp/XMMS muy completo, escrito en
    Qt

    | XMMS
    | Reproductor multimedia estilo Winamp

    **Centro multimedia**
    | Convertidor de media
    | Convierte entre formatos de audio y video

    | Plex
    | Servidor multimedia Plex (incluye cliente web; requiere
    reinicio)

    | HandBrake
    | Versátil herramienta para rippear DVD y transcodificar video (CLI y
    GUI)

    | WinFF
    | Conversor gráfico de formatos de audio y video

    **Desarrollo**
    | deb packaging tools
    | Herramientas para la creación de paquetes .deb

    | Geany
    | Editor de textos rápido y ligero (IDE)

    | GIT Tools
    | Herramientas de repositorio GIT

    | kdiff3
    | Herramienta gráfica de comparación de archivos (3 archivos)

    | kompare
    | Herramienta gráfica de comparación de archivos

    | Meld
    | Herramienta gráfica de comparación de archivos

    | QT5 Documentation
    | Documentación de Qt5 y del IDE QtCreator

    | QT5 Dev Environment
    | Entorno de desarrollo QT5

    **Docks**
    | Cairo Dock
    | Muelle compatible con plugins 3D

    | Plank
    | Dock simple y atractivo

    **Email**
    | Claws-Mail
    | Cliente de correo electrónico ligero

    | Evolution
    | Suite groupware con cliente de correo y organizador

    | KMail
    | Cliente de correo del entorno KDE

    | Thunderbird
    | Cliente de correo electrónico Thunderbird

    **FTP**
    | FileZilla
    | Cliente FTP con interfaz completa y fácil de usar

    | gFTP
    | Cliente FTP multiproceso

    **Gestores de archivos**
    | Dolphin
    | Gestor de archivos predeterminado de KDE Plasma

    | Nemo
    | Gestor de archivos predeterminado de Cinnamon

    | PCManFM
    | Gestor de archivos rápido y ligero

    | ROX Filer
    | Gestor gráfico de archivos rápido y potente

    | SpaceFM
    | Gestor de archivos multi-panel con pestañas y soporte de
    escritorio

    | Sunflower
    | Pequeño y altamente personalizable gestor de archivos de doble
    panel

    **Gestores de ventanas**
    | IceWM
    | Entorno de escritorio ligero

    | Fluxbox (con MX-flux settings)
    | Entorno ligero y minimalista

    **Gráficos**
    | Blender
    | Suite de animación 3D libre y de código abierto

    | digiKam
    | Gestión de fotos digitales (proyecto KDE)

    | font-manager
    | Aplicación de gestión de fuentes del escritorio GNOME

    | photocx
    | Gestiona y edita grandes colecciones de fotos

    | GIMP Basic
    | Editor de imágenes avanzado (solo GIMP)

    | GIMP Full
    | Editor de imágenes avanzado (GIMP + ayuda y plugins)

    | gscan2pdf
    | GUI para crear archivos PDF o DjVu a partir de documentos
    escaneados

    | gThumb
    | Navegador y visor de imágenes avanzado

    | ImageMagick
    | Software para crear, editar y componer imágenes de mapa de bits

    | Inkscape
    | Programa de dibujo vectorial

    | Krita
    | Aplicación creativa para imágenes ráster

    | LazPaint
    | Editor de imágenes con capas raster y vectoriales

    | Mirage
    | Visor de imágenes rápido y simple

    **Oficina**
    | AbiWord
    | Procesador de textos ligero

    | Calibre (latest)
    | Organizador de biblioteca de e-books (última versión)

    | Calibre
    | Organizador de biblioteca de e-books

    | Evince
    | Visor de documentos (PostScript, PDF) simple

    | Foliate
    | Visor de libros electrónicos simple y moderno

    | GnuCash
    | Software de contabilidad personal y para pequeñas empresas

    | Gnumeric
    | Hoja de cálculo ligera

    | Kapow
    | Reloj de tiempo de perforación (punch clock)

    | LibreOffice
    | Meta-paquete para LibreOffice

    | LibreOffice (backports)
    | Versión actualizada desde backports, pero a veces algún paquete da
    conflicto y no se puede instalar

    | Microsoft Fonts
    | Fuentes clásicas de Microsoft (Arial, Times, etc.)

    | Okular
    | Visor universal de documentos (ADVERTENCIA: instala componentes de
    KDE)

    | PDF Arranger
    | Combinar, dividir y reorganizar páginas de PDF

    **Papel tapiz (Wallpapers)**
    | MX 14 Wallpapers
    | Fondos de escritorio de MX 14

    | MX 15 Wallpapers
    | Fondos de escritorio de MX 15

    | MX 16 Wallpapers
    | Fondos de escritorio de MX 16

    | MX 17 Wallpapers
    | Fondos de escritorio de MX 17

    | MX 18 Wallpapers
    | Fondos de escritorio de MX 18

    | MX 19 Wallpapers
    | Fondos de escritorio de MX 19

    | MX 21 Wallpapers
    | Fondos de escritorio de MX 21

    | MX Fluxbox Wallpapers
    | Fondos con tema Fluxbox (basados en MX 19)

    **Temas**
    | Bluebird
    | Tema GTK+ azul del proyecto Shimmer

    | Breeze (GTK)
    | Tema GTK que coincide con KDE Breeze

    | darkblood
    | Tema GTK oscuro con acento rojo profundo

    | darkcold
    | Tema GTK oscuro con acento azul

    | darkfire
    | Tema GTK oscuro con acento rojo

    | darkiiniiL
    | Tema GTK oscuro con acento verde

    | grub-themes-mx
    | Temas para el menú de arranque GRUB

    | Materia (KDC)
    | Tema KDC que combina con Materia

    | Materia
    | Tema de diseño Material

    | Numix
    | Tema plano moderno del proyecto Numix

    | Obsidian-2 Gtk Theme
    | Tema GTK oscuro

    | Orchis
    | Tema de diseño Material

    | Yaru
    | Familia de temas de Ubuntu

    **Torrent**
    | Deluge
    | Cliente BitTorrent escrito en Python/PyGTK

    | qBittorrent
    | Cliente BitTorrent completo y ligero, similar a uTorrent

    | rTorrent
    | Cliente BitTorrent basado en ncurses

    **Utilidades**
    | Advert-Block-antiX
    | Bloquea servidores de anuncios mediante archivo hosts
    modificado

    | Clonezilla
    | Clona y restaura discos y particiones

    | Grub Customizer
    | Personaliza el menú de arranque GRUB

    | KeePassXC
    | Administrador de contraseñas de código abierto

    | Redshift
    | Ajusta la temperatura del color de la pantalla según la hora del
    día

    | Synapse
    | Lanzador semántico de archivos

    | Synaptic Package Manager
    | Administrador de paquetes gráfico

    | Variety
    | Cambiador de fondos de escritorio

    | VeraCrypt
    | Herramienta de cifrado de disco (fork de TrueCrypt)

    | Xfce4 Appfinder
    | Buscador de aplicaciones del proyecto Xfce

    **Capturas de pantalla**
    | ksnip
    | Herramienta de captura inspirada en Snipping Tool (basada en
    Qt)

    | shutter
    | Programa de captura de pantalla con muchas funciones

    | xfce4-screenshot
    | Herramienta de captura integrada en Xfce

    **Video**
    | Celluloid
    | Reproductor multimedia gráfico que usa mpv

    | Kdenlive
    | Editor de video no lineal de KDE

    | libdvdcss
    | Biblioteca para reproducir DVDs comerciales

    | MPlayer
    | Potente reproductor multimedia

    | OpenShot
    | Editor de video no lineal

    | SMPlayer
    | Interfaz gráfica temática para MPlayer con funciones
    adicionales

    | SMtube
    | Busca y descarga videos de YouTube

    | VLC
    | Reproductor multimedia y streamer

    **Juegos**
    | Lutris
    | Suite de instalación de juegos (wrapper)

    | PlayOnLinux
    | Herramienta para instalar juegos de Windows en Linux

    | Steam
    | Plataforma de juegos Steam

    | Steam Device Support
    | Soporte para dispositivos de entrada y realidad virtual de
    Steam

    | SuperTux
    | Juego de plataformas estilo Mario con Tux

    | SuperTuxKart
    | Juego de carreras estilo Mario Kart

    **Kernels**
    | antiX 4.19 pae 32 bit
    | Kernel antiX 4.19.276 (parches Meltdown/Spectre), PAE, 32 bits

    | antiX 4.9 32 bit no-pae
    | Kernel antiX 4.9.326, 32 bits, sin PAE

    | antiX 4.9 32 bit pae
    | Kernel antiX 4.9.326, 32 bits, con PAE

    | antiX 5.10 32 bit pae
    | Kernel antiX 5.10.234, 32 bits, con PAE

    | Debian 32 bit no-pae
    | Kernel predeterminado de Debian con paquete de actualizaciones
    automáticas

    | Debian 32 bit w/PAE
    | Kernel predeterminado de Debian con PAE y actualizaciones
    automáticas

    **Navegadores**
    | Chromium
    | Navegador Chromium con paquete de idioma

    | Falkon
    | Navegador ligero (antiguo QupZilla)

    | Firefox-ESR
    | Versión soportada a largo plazo de Firefox

    | Firefox
    | Última versión de Firefox

    | Opera
    | Navegador Opera

    | Palemoon
    | Navegador desde el repositorio de MX Linux

    **Niños / Educación**
    | Preschool
    | Incluye: Gamine, GCompris, TuxPaint

    | Primary
    | Incluye: GCompris, Laby, Ri-li, Stellarium, TuxMath, TuxPaint,
    TuxType, Marble

    | Secondary
    | Incluye: Alibre, Dia, Laby, Melting, Ri-li, Stellarium

    | Scratch
    | Entorno de programación gráfica del MIT
    (https://scratch.mit.edu/)

    **Mensajería**
    | Finch
    | Cliente de mensajería instantánea modular para terminal

    | Pidgin
    | Cliente de chat fácil de usar y gratuito

    **Misceláneos**
    | AppArmor
    | Componentes del espacio de usuario de AppArmor (seguridad)

    | Google Earth
    | Globo terráqueo de Google Earth

    | Java
    | Java 17 (instala openjdk-17)

    | Wine
    | 

    **Lectores de noticias**
    | Newsboat
    | Lector de fuentes RSS en modo texto con soporte para podcasts

    | Pan
    | Lector de noticias Usenet (GNOME)

    **Impresión**
    | HP Printing
    | HPLIP y complementos para impresoras HP

The following is a screenshot I took on Debian 12 Netinstall CD LXQT 64-bit (on 64-bit there are more programs):

![](images/image_001.webp)

and also to be able to install the latest versions of some programs from the test repositories tab or Debian backports

## About using this tutorial in minimalist window managers such as fluxbox, jwm, iceWM, Openbox, etc.

This tutorial is meant to be used on a Linux operating system that comes with its window manager by default, but if you want to install another one there, for example Openbox, Fluxbox, JWM, etc., you should check the following tutorial to enable PolicyKit:

**Enable the PolicyKit agent in Openbox and lightweight x11 window managers**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/05/activar-el-agente-de-policykit-en-openbox-y-gestores-de-ventanas-ligerosx11.html>

## What can be installed from this repository in Synaptic?

In the MX Linux repositories there is very important software, for example, that can be found in Synaptic:

**Extensions for Dolphin file manager:**

  * **kde-servicemenu-extract-and-compress**: Adds an Extract and Compress menu.
  * **kde-servicemenu-checkhash-installdebs**: Allows installing deb packages.
  * **kde-servicemenu-rootactions**: Allows performing actions with elevated permissions.
  * **kde-servicemenu-kim5**: Allows performing image operations.

**Tools**

  * **deb-installer**: Installer for deb packages
  * **ksnip**: Screenshot tool (updated version)
  * **avidemux**: video editor (On 2025-05-016 I could not install it because it says it depends on libfaac0, libfdk-aac2 and they cannot be installed)
  * **yt-dlp**: [Video downloader](https://facilitarelsoftwarelibre.blogspot.com/2025/04/como-instalar-yt-dlp-en-termux-para-descargar-vieos-audios-de-youtube-y-otros-sitios.html) (updated version)
  * **telegram-desktop** = Telegram (32 and 64 bit)
  * **formatusb**: To format a USB flash drive
  * **virtualBox**: The virtual machine
  * **mx-snapshot**: MX Snapshot is a tool used to create a live CD from the running system (Respins)
  * **Firmware**: [Drivers](https://facilitarelsoftwarelibre.blogspot.com/2021/11/firmware-instalado-en-mx-linux-21-de-32.html), for example Wi-Fi, others
  * others

**Note**: The latest versions can be installed, but it is not necessary if they have already been moved to the stable repo; below I explain in more detail.

### Warning about the MX test repo or Debian Backports

Some programs might fail; for example, on 2025-07-17 I installed Gimp 3.0.0 RC2 from the “MX Test Repo” and it would sometimes hang, so it was not useful to me. In the following image you can see where I had already uninstalled it and version 3.0.0 RC2 is available in the MX Test Repo:

![Gimp 3.0.0 RC2 from the MX Test Repo](images/image_002.webp) Gimp 3.0.0 RC2 from the MX Test Repo

To uninstall it I had to disable the MX Linux repositories from Synaptic (as I indicate below) and uninstall Gimp 3 and all the packages related to it and install the version from the Debian repositories.

## Adding the MX Linux repositories to Debian 12

The following is a generic explanation I give for Debian 12, and these explanations should work for doing this on Debian 11 and Debian 10 (below I leave the lines for them)

To add the MX Linux repository we must add it in:

`/etc/apt/sources.list.d/`

we can do it easily with gedit, which allows elevating permissions

Also, if desired, you can use a **terminal text editor** such as [nano](https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html) or [vim](https://facilitarelsoftwarelibre.blogspot.com/2025/04/como-instalar-y-usar-vim-editor-de-texto-de-terminal.html)

## Using Gedit to add the MX repo to sources.list.d

Entering in the terminal:

    sudo gedit /etc/apt/sources.list.d/mx.list

gedit will open; copy the following text for Debian 12:

    #MX Community Main and Test Repos
    deb http://mxrepo.com/mx/repo/ bookworm main non-free

    #deb http://mxrepo.com/mx/repo/ bookworm test

    #ahs hardware stack repo
    #deb http://mxrepo.com/mx/repo/ bookworm ahs

and paste it there, and save and close

### Installing the key

Now download the MX23 key from:

<https://mxrepo.com/mx/repo/pool/main/m/mx23-archive-keyring/>

at the date I write this tutorial, the file is:

<https://mxrepo.com/mx/repo/pool/main/m/mx23-archive-keyring/mx23-archive-keyring_2023.6.6_all.deb>

![mx23-archive-keyring_2023.6.6_all.deb](images/image_003.webp) mx23-archive-keyring_2023.6.6_all.deb

**Note:** Over time they may replace it with a newer one and the version name may change.

and install it; it can be done with dpkg from the terminal; for example, for this file it would be:

    sudo dpkg -i mx23-archive-keyring_*.*.deb

This command breaks down into several parts:

  1. **`sudo`**: Runs the command with superuser (root) privileges. This is necessary because installing packages on the system requires administrator permissions.
  2. **`dpkg -i`**: `dpkg` is the low-level package manager in Debian and its derivatives, such as Ubuntu. The `-i` (or `--install`) option indicates that you want to install a package.
  3. **`mx23-archive-keyring_*.*.deb`**: Specifies the package you want to install. In this case, it is a `.deb` file that contains the keyring for the MX Linux 23 repositories. The use of the `*.*` wildcard allows matching any version of the package, that is, it does not matter what the version number is, as long as it starts with `mx23-archive-keyring`.

Taken together, the command installs the `mx23-archive-keyring` package, which contains the public keys needed to verify the authenticity of the packages in the MX Linux 23 repository. These keys are important to ensure that the packages installed from the repositories have not been tampered with and come from a trusted source.

**Update the repository list**: after saving the file, run:

    sudo apt update

By following these steps, you will have added the repository and updated the package list on your system.

or they can also be updated from Synaptic

**Reload** the repositories; I recommend doing it from Synaptic:

![Reload repos in Synaptic](images/image_004.webp) Reload repos in Synaptic

and install the program you need

In the following image I show you how to see only those from the MX Linux repository in Synaptic:

![MX Linux repositories enabled in Debian 12](images/image_005.webp) MX Linux repositories enabled in Debian 12

## MX Package Installer

The following packages can be searched for in Synaptic and installed one by one, but we can also close Synaptic and install them all at once by entering in the terminal:

    sudo apt install mx-repo-list mx-repo-manager mx-packageinstaller deb-installer

and then search for it and open it:

![MX Package Installer](images/image_006.webp) MX Package Installer

**Note**: The image above is in xfce4-appfinder on MX Linux 21 using the Fluxbox window manager.

and when you right-click a deb package in the file manager, you can install it with **deb-installer**

## How to install an updated yt-dlp from the Test packages

The following program is an example of the programs that are now available to install. The yt-dlp program, which is used to download videos and audio from YouTube, Facebook, Instagram, TikTok, Twitter, and others from the terminal

As of May 18, 2025, a very current version from this same year is in the MX Linux stable repositories, so you can install it from Synaptic or from the terminal:

    sudo apt install yt-dlp

If you do not use MX Linux and use a Debian-based distribution, once you install the repositories, you will be able to install it this way.

**Updating in MX Linux and MX Linux-based distributions such as antiX, AV Linux MXe.-** It can be updated like this:

    **yt-dlp --update**

### The reason for the test repositories

The programs in the test repositories are programs whose purpose is that, after they are fixed by having gone through so many tests, they can move to the MX Linux stable repositories; for that reason, it is possible that after they have made some program stable, they move it from the test repositories to the stable repositories (that is, there will come a time when we may not see such and such a version in the test repositories but in the stable ones)

let's continue, click on the tab:

**MX Test Repo**

![test repo](images/image_007.webp) test repo

Before continuing, reload the list:

![Reload list](images/image_008.webp) Reload list

now then, let's continue, the previous image says:

> “Warning  
>  You are about to use the MX test repository,  
>  whose packages are provided for testing purposes  
>  only. They could damage your system, so it is  
>  suggested that you back up your system and install  
>  and/or update only one package at a time. Please  
>  send your comments to the Forum so that the packages  
>  can be evaluated before moving to the Main  
>  repository (Main)”

there search for:

**yt-dlp**

The following image is on Debian 11, where I had installed the MX repositories; there the latest version was only in the MX Linux test packages (**MX Test Repo**):

![searching for yt-dlp in mx test repo](images/image_009.webp) searching for yt-dlp in mx test repo

**Note:** You can click on “**Show details…** ” to see whether the program is going to install any dependency; as the message above says, the test repository contains software that could damage your system, but in this case only one package is installed from those repositories, and the others are packages from the system itself

![install yt-dlp](images/image_010.webp) install yt-dlp

Also, if you already had it installed from the Debian repositories, you can update it. The following image is on Debian 12, where I installed the MX Linux 23 repositories, and was taken around January 2025:

![updating yt-dlp](images/image_011.webp) updating yt-dlp

**yt-dlp from Debian Backports**

There is also a current version in Debian Backports; that version worked for me to install the most current version on 32-bit Debian 12, since it was the only place where it was:

![Debian Backports tab](images/image_012.webp) Debian Backports tab

next I include the message:

> “Warning You are going to use Debian Backports, which contains packages taken from the next version of Debian (called ‘testing”), adjusted and recompiled for use in Debian Stable. They cannot be tested as extensively as in the stable versions of Debian and MX Linux, and are provided ‘as is’, with the risk of incompatibilities with other components in Debian Stable. Use them with care!”

and installing it, since only this package is installed (in case it does not work later, I uninstall it and nothing happens, since I know which one was installed):

![yt-dlp in Debian Backports](images/image_013.webp) yt-dlp in Debian Backports

## Packages viewed online from a web browser (Optional)

I include this information for educational purposes; I clarify that I do not wish to confuse anyone.

The following image is the **yt-dlp** package on April 25, 2025, viewed online from a web browser in the MX Linux stable repositories; version 2025.03.27 is there

<http://mxrepo.com/mx/repo/pool/main/y/yt-dlp/>

![yt-dlp in stable repository](images/image_014.webp) yt-dlp in stable repository

that is why it can be found in Synaptic on MX Linux and if one installs the MX Linux repositories

The following image is of yt-dlp on April 25, viewed online from a web browser in the MX Linux test repositories; version 2024.12.23 is there, but before that version 2025.03.27 was there

![yt-dlp in test repository](images/image_015.webp) yt-dlp in test repository

## Installing ksnip from the MX Test Repositories or Debian Backports

Ksnip is used to take screenshots

The following image is of ksnip seen on 64-bit Debian 12 in the repositories in Synaptic, on April 25, 2025:

![ksnip in stable repository](images/image_016.webp) ksnip in stable repository

The latest ksnip 1.10.1 version is still in the test repository and they have not moved it to the stable repository, so the only way to have the latest version is from the **MX Linux test repository** or **Debian Backports**; the following image is on 64-bit MX Linux 23 KDE:

![ksnip in MX test repository](images/image_017.webp) ksnip in MX test repository

The following image is of the latest ksnip version in **Debian Backports**, seen on 32-bit Debian 12, since there I do not find it in the test repositories:

![ksnip in Debian Backports](images/image_018.webp) ksnip in Debian Backports

In summary, you should look for where the latest available version is.

Well, now I do leave the instructions for:

Debian 11 Debian 10

I repeat for the first one, but only the repository installation steps:

## For Debian 11 bullseye: MX Linux 21 Repo

Copy the following lines:

    #MX Community Main and Test Repos
    deb http://mxrepo.com/mx/repo/ bullseye main non-free

    #deb http://mxrepo.com/mx/repo/ bullseye test

    #ahs hardware stack repo
    #deb http://mxrepo.com/mx/repo/ bullseye ahs

in the mx.list file with any of the methods indicated above and save

now download the key from:

<https://mxrepo.com/mx/repo/pool/main/m/mx21-archive-keyring/>

at the date I write this tutorial, the file is:

<https://mxrepo.com/mx/repo/pool/main/m/mx21-archive-keyring/mx21-archive-keyring_2021.2.19_all.deb>

and install it; it can be done with dpkg from the terminal; for example, for this file it would be:

    sudo dpkg -i mx21-archive-keyring_*.*.deb

Reload the repositories and install the program you need

## For Debian 10 buster: MX Linux 19 Repo

Copy the following lines:

    #MX Community Main and Test Repos
    deb http://mxrepo.com/mx/repo/ buster main non-free

    #deb http://mxrepo.com/mx/repo/ buster test

    #ahs hardware stack repo
    #deb http://mxrepo.com/mx/repo/ buster ahs

in the mx.list file with any of the methods indicated above and save

now download the key from:

<https://mxrepo.com/mx/repo/pool/main/m/mx19-archive-keyring/>

at the date I write this tutorial, the file is:

<https://mxrepo.com/mx/repo/pool/main/m/mx19-archive-keyring/mx19-archive-keyring_2020.4.29_all.deb>

and install it; it can be done with dpkg from the terminal; for example, for this file it would be:

    sudo dpkg -i mx19-archive-keyring_*.*.deb

Reload the repositories and install the program you need

**Note:** On Debian 10 buster there are fewer programs at this point.

# Repository added on some operating systems

The following image is of the MX Linux 21 repository that I added on [Q4OS version 4](https://q4os.org/downloads3.html), seen in Synaptic:

![MX Linux 21 repository added](images/image_019.webp) MX Linux 21 repository added

## It is possible to download programs manually

In case you need to manually download a program, you can manually visit the following addresses

<https://mxrepo.com/mx/repo/pool/>

there I have searched in:

pool  
non-free

<https://mxrepo.com/mx/testrepo/pool/>

there I have searched in:

test

God bless you

## QUERIES

**https://github.com/MX-Linux/mx-packageinstaller**  
<https://github.com/MX-Linux/mx-packageinstaller>

**Repos — MX-23**  
<https://mxlinux.org/uncategorized/repos-mx-23/>

**MX Linux repository list**  
<https://github.com/MX-Linux/mx-repo-list/blob/master/repos.txt>
