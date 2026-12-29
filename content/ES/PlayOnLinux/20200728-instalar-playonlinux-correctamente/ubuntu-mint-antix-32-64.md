---
description: "Instala correctamente PlayOnLinux en Ubuntu, Linux Mint y antiX Linux de 32 y 64 bits con los comandos adecuados para cada distribución."
tags:
  - playonlinux
  - wine
  - ubuntu
  - linux mint
  - antix
alternate: EN/PlayOnLinux/20200728-instalar-playonlinux-correctamente/install-playonlinux-ubuntu-mint-antix-32-64
---
# Cómo instalar correctamente PlayOnLinux en Ubuntu, Linux Mint, antiX de 32 y 64 bits

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/04/como-instalar-correctamente-playonlinux.html

---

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

Nota: Si le gustó el diseño de mis cajitas, están disponibles publicamente en [mi usuario de Sólo Learn](https://www.sololearn.com/Profile/5585489), puede ver el código por separado en:  

Cómo instalar correctamente PlayOnLinux en Ubuntu  
<https://code.sololearn.com/WJd859ZLBetf>  

Cómo instalar correctamente PlayOnLinux en Linux Mint  
<https://code.sololearn.com/WEEyt1ND6FZS>  

Cómo instalar correctamente PlayOnLinux en antiX  
<https://code.sololearn.com/W8eHz0h5ZeHM>  
