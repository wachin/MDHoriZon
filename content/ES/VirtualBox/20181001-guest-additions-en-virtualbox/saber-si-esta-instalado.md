---
description: "Comprueba con lsmod y modinfo si VirtualBox Guest Additions está instalado en tu máquina virtual Linux (Ubuntu, Debian, Linux Mint, antiX)."
tags:
  - virtualbox
  - guest additions
  - máquina virtual
  - antix
  - linux
alternate: EN/VirtualBox/20181001-guest-additions-en-virtualbox/check-if-virtualbox-guest-additions-is-installed
---
# Cómo saber si VirtualBox Guest Additions está instaldo en una máquina virtual Linux (Ubuntu, Debian, Linux Mint, antiX, otros)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/10/como-saber-si-virtualbox-guest.html

---

Instalé en VirtualBox un sistema operativo Linux llamado antiX el cual está hecho en base a Debian y es muy ligero, e instalé los Guest Additions siguiendo este[ ](https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-virtualbox.html)tutorial:  

**Instalar Guest Addition en Máquina Virtual con Linux en VirtualBox para ver bien la pantalla**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-virtualbox.html>  

y quería saber si están funcionando.  

NOCIONES IMPORTANTES EN EL USO DE VIRTUALBOX

Host = Anfitrión (Su PC física, marca Dell, HP, Toshiba, etc con Windows o Linux o MAC OS X)

Guest = Invitado o huésped (El sistema operativo que usted haya o va a instalar en VirtualBox con Windows o Linux)

**Tres escenarios posibles**  
---  

**| **Host  

![](images/image_001.webp)* | Guest  

![](images/image_002.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | **Linux**  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | Quiero saber si está o   
no instalado Guest Additions  

![](images/image_003.webp)  

**INSTRUCCIONES:**  
Para saber si está instalado ponga en la terminal:  

    lsmod | grep -i vbox

**[Ayuda con el símbolo Pleca](https://facilitarelsoftwarelibre.blogspot.com/2018/01/como-insertar-caracteres-ascii.html) | .-** Este simbolo se lo pone con el atajo de teclado:

Ctrl + Shift + u + 7C

**ANTES**  
Antes de tener instalado Guest Additions en Ubuntu Studio 16.04 me devuelve tres líneas de información:  

![](images/image_004.webp)  

**DESPUÉS**  
Después de tener instalado Guest Additions  

![](images/image_005.webp)  

con esto se que si está instalada.  

También se puede poner el siguiente comando que da otra información:  

    modinfo vboxguest

allí dice la descripción:

![](images/image_006.webp)

Dios les bendiga  

**FUENTE:**  

**[SOLVED] how to check version of virtualbox guest additions currently installed in guest syste**  
<https://www.linuxquestions.org/questions/linux-virtualization-and-cloud-90/how-to-check-version-of-virtualbox-guest-additions-currently-installed-in-guest-syste-946053/>  

Dios les bendiga  

**Info del diseño de la niña con la laptop explicando Host.-** Caracter orignal Salma por Emma Gunnarsson, usado con permiso:  
<https://www.facebook.com/emma.gunnarsson1/>
