---
description: "Cómo activar el acceso a dispositivos USB (cámara, webcam, impresora, escáner, celular) en VirtualBox con el Extension Pack y el grupo vboxusers."
tags:
  - virtualbox
  - usb
  - extension pack
  - vboxusers
alternate: EN/VirtualBox/20191201-activar-usb-en-virtualbox/enable-usb-devices-in-virtualbox
---
# Activar entrada de dispositivos USB(cámara,Webcam,Impresora,Escaner,celular) en VirtualBox + Extension Pack + añadiendo el grupo vboxusers

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/activar-entrada-de-dispositivos-usb.html

---

Si usted instala un sistema operativo Windows o Linux o MAC OS X en VirtualVox en un ordenador que tiene un sistema operativo Linux no podrá acceder a ningún dispositivo USB conectado con el cable USB al ordenador _(como puede ser una cámara, Webcam, Impresora, Escaner, celular/mobil, etc)_. Esto es debido a que Linux es más seguro que Windows y por defecto es dificil que los atacantes cibernéticos puedan acceder a el incluso desde VirtualBox y por eso hay que darle permisos especiales para poder hacerlo  

NOCIONES IMPORTANTES EN EL USO DE VIRTUALBOX

Host = Anfitrión (Su PC física, marca Dell, HP, Toshiba, etc con Windows o Linux o MAC OS X)

Guest = Invitado o huésped (El sistema operativo que usted haya o va a instalar en VirtualBox con Windows o Linux)

**Tres escenarios posibles**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
1 | Linux | Linux  
**2** | **Linux** | **Windows**  
**3** | **Linux** | **MAC OS X**  

|   
![](images/image_003.webp) | Activar el poder   
Conectar dispositivos  
USB como son Webcam,  
Impresora, Escaner,  
Celular, etc  

**PRE-REQUISITO:**  
Después de haber instalado VirtualBox debe instalar**Extension Pack**  

Si el Sistema Operativo es de 64 bits y ha instalado VirtualBox desde la página oficial el Extension Pack está allí mismo en la página de Oracle:  

<https://www.virtualbox.org/wiki/Downloads>  

![](images/image_004.webp)  

Si ha instalado VirtualBox desde los repositorios de su Distrubución debe allí también instalar el paquete del Extension Pack, ejemplo, para Ubuntu debe hacerlo siguiendo estas instrucciones:  

**Instalar VirtualBox desde los repositorios de Ubuntu 16.04, 18.04, 19.04, 19.10**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/06/como-instalar-virtualbox-de-los.html>  

**Nota:** Si ha instalado VirtualBox desde los repositorio de otra distribución de Linux que no sea Ubuntu no se los comandos de instalación, eso deberá buscar usted puesto que los nombres de los paquetes frecuentemente cambian y los comandos también.  

y por ultimo si ha instalado VirtualBox de **32 bits** desde mis tutoriales allí está cómo instalar el Extension Pack:  

**Instalar VirtualBox 5.2 de 32 bits en Linux Mint, Ubuntu 16.04, 18.04, Debian y derivados, etc, con ejecutable .run**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/03/instalar-virtualbox-52-de-32-bits-en.html>  

**Instalar VirtualBox 6.0.0 RC1 de 32 bits en Ubuntu 16.04, 18.04, Debian y derivados, etc, con ejecutable .run**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/03/instalar-virtualbox-600-rc1-de-32-bits.html>  

**INSTRUCCIONES**  
Hay que poner el siguiente comando en una terminal _**(esto recuerde es para después de haber instalado el Extension Pack)**_, además recuerde la tabla gráfica que hice arriba, **el siguiente comando es para ponerlo en el Sistema Operativo Host, en su PC física, donde usted está sentado** (no lo ponga dentro de la máquina virtual pues no funciona):  

    sudo usermod -a -G vboxusers usuario

donde "usuario" es donde debe poner el nombre del usuario suyo  

**¿Cómo saber el nombre de usuario?.-** Si tal vez usted no sabe vea esta imagen:  

![](images/image_005.webp)  

aquí le explico que:  

![](images/image_006.webp)  

entonces en mi caso yo debo poner así:  

    sudo usermod -a -G vboxusers wachin

lo cual se ve así:  

![](images/image_007.webp)  

y allí si ejecutarlo, ponga su contraseña.  

Ahora es necesario hacer dos cosas:  

**1.-Apagar la Máquina Virtual**  
**2.-Reiniciar el ordenador (PC o Laptop)**  

y cuando entre en la máquina virtual allí si ya podrá acceder a los dispositivos USB, aquí una imágen en VirtualBox corriendo Windows XP y he colocado un Pendrive al ordenador y como ven ya aparece:  

![](images/image_008.webp)  

Allí hay que darle clic al dispositivo USB que usted quiere que se monte, aquí ya le di clic:  

![](images/image_009.webp)  

y miren la siguiente imagen, ya se montó el pendrive y ya puedo acceder a él:  

![](images/image_010.webp)  

**Advertencia**.- Si usa Windows en la máquina virtual y accede al USB debe de instalar un antivirus porque si tiene virus allí se infectará.  

Ahora le pongo otra imágen, en VirtualBox he instalado Lubuntu 16.04 de 32 bits, y me aparece la impresora Canon MP250:  

![](images/image_011.webp)  

y la puedo añadir para configurarla a esa impresora:  

![](images/image_012.webp)  

y ya la añadí:  

![](images/image_013.webp)  

Incluso me aparece la Webcam:  

![](images/image_014.webp)  

y aquí me veo yo:  

![](images/image_015.webp)  

use el siguiente script para abrir la webcam desde la terminal:  

    mplayer tv:// -tv driver=v4l2:width=640:height=480:device=/dev/video0

Dios les bendiga  

**Info del diseño de la niña con la laptop explicando Host.-** Caracter orignal Salma por Emma Gunnarsson, usado con permiso:  
<https://www.facebook.com/emma.gunnarsson1/>  
