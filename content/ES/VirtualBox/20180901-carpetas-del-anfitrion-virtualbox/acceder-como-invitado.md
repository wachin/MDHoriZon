---
description: "Tutorial para crear accesos directos a las carpetas de HOME del anfitrión y acceder a ellas desde el sistema invitado en VirtualBox."
tags:
  - virtualbox
  - máquinas virtuales
  - carpetas compartidas
  - accesos directos
  - linux
alternate: EN/VirtualBox/20180901-carpetas-del-anfitrion-virtualbox/access-host-folders-from-guest-in-virtualbox
---
# Acceder a las carpetas Mis Documentos, Música, Descargas, Escritorio, Imágenes, del Anfitrión(Host) desde el Invitado(Guest) con Acceso Directo en VirtualBox

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/09/acceder-archivos-y-carpetas-home-del.html

---

**PRE-REQUISITO.-** Primero es necesario tener hecho esto:  

**Cómo acceder a "Carpetas Compartidas" en Máquina Virtual con Linux en VirtualBox**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/07/acceder-carpetas-compartidas-en-maquina.html>  

**NOCIONES IMPORTANTES EN EL USO DE VIRTUALBOX**  

**Host** = Anfitrión (Su PC física, marca Dell, HP, Toshiba, etc con Windows o Linux)  
**Guest** = Invitado o huésped (El sistema operativo que usted haya o va a instalar en VirtualBox con Windows o Linux)  

**Tres escenarios posibles**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
| |   
**1** | **Linux** | **Windows**  
2| Windows  | Windows  

| Debemos crear unos accesos  
directos de las carpetas más importantes  
y ponerlos en la carpeta compartida de  
VirtualBox:  

![](images/image_003.webp)  
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | así podremos acceder desde el   
sistema operativo virtualizado  
a esas carpetas:  

![](images/image_004.webp)  

En Linux para acceder a los archivos y carpetas de HOME desde VirtualBox necesitamos crear unos accesos directos hacia las carpetas ejemplo:  

Descargas  
Documentos  
Imágenes  
Música  
Vídeos  

**TUTORIAL APLICABLE A:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) y todos sus [sabores o derivados oficiales](https://www.ubuntu.com/about/about-ubuntu/flavours): [Kubuntu](https://www.kubuntu.org/), [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) y no oficiales como: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [KDE Neon](https://distrowatch.com/table.php?distribution=kdeneon), [Pop!_OS](https://distrowatch.com/table.php?distribution=popos), [Linux Lite](https://distrowatch.com/table.php?distribution=lite), [Trisquel](https://trisquel.info/), etc y Sistemas Operativos basados en [Debian](https://distrowatch.com/table.php?distribution=debian) como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)  
**y debería de funcionar en:**  
distribuciones que usan la administración de paquetes [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) como [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Otros Linux basados en [Arch Linux](https://distrowatch.com/table.php?distribution=arch) como: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- y otras distribuciones independientes de Linux como: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _Pero allí se usan otros comandos para instalar aplicaciones los cuales usted deberá de buscar_**  

_**Y Windows XP, 7,10  

**INSTRUCCIONES:** Para acceder a las carpetas de HOME recomiendo usar el administrador de archivos Caja:  

    sudo apt-get install caja

Ábralo y cree accesos directos de esas carpetas y las que usted quiera acceder dando clic derecho y crear un enlace:  

![](images/image_005.webp)  

**Nota:** Me falta en este tutorial imágenes creando accesos directos en Host Windows 7, o 10 (no pongo a XP porque creo que ya nadie lo usa instalado en ningún ordenador)  

una vez creados muevalos a la carpeta compartida de su sistema operativo en VirtualBox  

Ejemplo:  

![](images/image_006.webp)  

**VIDEO:**  

[Ver video en YouTube](https://www.youtube.com/watch?v=COsRUMZANEg)

**Nota**: En el video no se ve en la tabla a Linux como Host y MAC OS X como Guest porque los puse después.  

Que Dios les bendiga  

**Info del diseño de la niña con la laptop explicando Host.-** Caracter orignal Salma por Emma Gunnarsson, usado con permiso:  

<https://www.facebook.com/emma.gunnarsson1/>  
