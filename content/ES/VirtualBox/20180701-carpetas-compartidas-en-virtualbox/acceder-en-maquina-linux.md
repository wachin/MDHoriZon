---
description: "Añadir el grupo vboxsf al usuario para acceder a las carpetas compartidas de VirtualBox desde una máquina virtual Linux, con Host y Guest."
tags:
  - virtualbox
  - carpetas compartidas
  - máquina virtual
  - linux
  - vboxsf
alternate: EN/VirtualBox/20180701-carpetas-compartidas-en-virtualbox/access-shared-folders-in-linux-vm-on-virtualbox
---
# Acceder a "Carpetas Compartidas" en Máquina Virtual con Linux en VirtualBox

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/07/acceder-carpetas-compartidas-en-maquina.html

---

Tiene usted instalado Linux dentro de VirtualBox y ha añadido una carpeta compartida y la ha configurado pero no puede acceder a ella? Ejemplo:  

![](images/image_001.webp)  
**Nota:** Esto se debe hacer con la máquina virtual apagada.  

- Video:  

[Ver video en YouTube](https://www.youtube.com/watch?v=hVHNsv389g4)

**NOCIONES IMPORTANTES EN EL USO DE VIRTUALBOX**  

**Host** = Anfitrión (Su PC física, marca Dell, HP, Toshiba, etc con Windows o Linux)

**Guest** = Invitado o huésped (El sistema operativo que usted haya o va a instalar en VirtualBox conWindows o Linux)

**Tres escenarios posibles**  
---  

**| **Host  

![](images/image_002.webp)* | Guest  

![](images/image_003.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | Linux  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | No se puede acceder desde  
la máquina virtual con Linux  
a las carpetas compartidas  

![](images/image_004.webp)  

**Software Usadoen este tutorial (situación en al que me encuentro):**

**Host** = Windows 7 de 32 bits

**Guest** = Lubuntu 16.04 de 32 bits  

**Aplicable en Guest a: Cualquier Linux instalado dentro de la Máquina Virtual: Ubuntu, Kubuntu, Gnome Ubuntu, Linux Mint, Deepin Linux, Fedora, Red Hat, Manjaro, etc.**  

**INSTRUCCIONES**

En la siguiente carpeta observe cuál es la carpeta que yo he añadido para compartirla, le he puesto el nombre "Compartido a Linux":  

![](images/image_005.webp)  

Así debo configurarlo:  

![](images/image_006.webp)  

**Nota:** Si no le aparece "Hacer permanente" no se preocupe(me apareció porque la tenía prendida al momento de hacer el tutorial. Es que esos pasos ya los había hecho y para ahorrar tiempo la tenía prendida, usted debe apagarla al momento de hacer esto).  

Ponga atención en cómo se llamará la carpeta en Linux: "Compartido_a_Linux"  

Ahora la trato de abrir en la máquina virtual y no puedo:  

![](images/image_007.webp)  

Permiso denegado:  

![](images/image_008.webp)  

la solución es añadir el grupo vboxsf a su usuario con el siguiente comando (_**este comando recuerde es para poner dentro de la máquina virtual**_):  

    sudo usermod -a -G vboxsf username

donde usted deberá cambiar "username" por su "nombre de usuario", en mi caso es así:  

![](images/image_009.webp)  

usted puede ver ¿cuál es su nombre de usuario en la terminal mirando lo que dice desde la arroba a la izquierda:  

![](images/image_010.webp)  

así:  

![](images/image_011.webp)  

por eso para mi es así, porque mi nombre de usuario es así:  

    sudo usermod -a -G vboxsf wachin

eso es todo, reinicie la máquina virtual y podrá acceder a las carpetas compartidas  

**Nota:** Este tutorial ha sido hecho en Windows 7 usando [ShareX ](https://getsharex.com/)para capturar la pantalla.  

Dios les bendiga  

**Info del diseño de la niña con la laptop explicando Host.-** Caracter orignal Salma por Emma Gunnarsson, usado con permiso:  
<https://www.facebook.com/emma.gunnarsson1/>  
