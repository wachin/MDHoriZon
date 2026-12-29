---
description: "Guía para hibernar, suspender o apagar un ordenador en Linux con gestores de ventanas como Fluxbox, IceWM, Openbox o JWM, usando pm-utils y uswsusp."
tags:
  - hibernación
  - suspensión
  - gestores de ventanas
  - pm-utils
  - uswsusp
alternate: EN/Miscellaneous/20200528-hibernar-suspender-apagar-linux/hibernate-suspend-shutdown-linux-window-managers
---
# Hibernar / Suspender / Apagar un ordenador en Linux usando Gestor de Ventanas: Fluxbox, IceWM, Openbox, JWM, (x11 WM) etc

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/11/como-hibernar-en-mxlinux-en-icewm.html

---

El siguiente tutorial es para un sistema operativo en que no esté pre-configurado Fluxbox, IceWM, Openbox, JWM, etc pues si algun desarrollador los pre-configura debería haberle puesto algún botón para hibernarlo o suspenderlo desde allí. 

Este tutorial es para alguien que esté usando uno de estos Gestores de Ventanas (Window Manager) minimalistas y que no tenga ningún botón para hacer esto  

Las siguientes son explicaciones con traducciones mías y añadidos. Además les cuento que cuando suspendo y aplasto el botón de poder para que se despierte mi laptop el Wi-Fi ya no quiere conectarse automáticamente por lo que uso el cable de Red (no se si les pase lo mismo, y no se si les convenga)  

## 1ra. opción: pm-utils

En su Sistema Operativo debería estar instalado por defecto el paquete pero sino está instálelo así:  

    sudo apt install pm-utils

también lo podría instalar desde synaptic (o buscar en synaptic a ver si está instalado)  

Disponibilidad del paquete

En Ubuntu está disponible desde Ubuntu 18.04 Bionic en adelante  

<https://packages.ubuntu.com/pm-utils>  

En Debian está disponible sólo hasta Debian 9 Stretch en adelante  

<https://packages.debian.org/pm-utils>

**pm-suspend.-** Para suspender su ordenador ponga en la terminal:  

    sudo pm-suspend

ponga su contraseña y de ENTER; Al poner este comando la mayoría de los dispositivos se apagan y el estado del sistema se guarda en la RAM. El sistema todavía requiere energía en este estado. La mayoría de los sistemas modernos requieren de 3 a 5 segundos para entrar y salir de suspensión, y la mayoría de las computadoras portátiles pueden permanecer en modo de suspensión durante 1 a 3 días antes de agotar su batería.  
**Nota:** Personalmente sólo uso este.  

**pm-hibernar.-** Para hibernar su ordenador ponga en la terminal:  

    sudo pm-hibernar

durante la hibernación el sistema se apaga por completo y el estado del sistema se guarda en el disco. El sistema no requiere energía y puede permanecer en modo de hibernación indefinidamente. La mayoría de los sistemas modernos requieren de 15 a 45 segundos para entrar y salir de hibernación, y entrar y dejar hibernar tarda más cuando tienes más memoria.  

**pm-suspend-hybrid.-** Para usar la suspensión híbrida en su ordenador ponga en la terminal:  

    sudo pm-suspend-hybrid

La suspensión híbrida es el proceso en el que el sistema hace todo lo que necesita hacer para hibernar, pero se suspende en lugar de apagarse. Esto significa que su computadora puede activarse más rápido que la hibernación normal si no se queda sin energía, y puede reanudar incluso si te quedas sin energía (si tiene baterías)  

**CONSULTA:**  

**Ubuntu Manpage: pm-action - Suspend or Hibernate your computer**  
**<http://manpages.ubuntu.com/manpages/bionic/man8/pm-action.8.html>**  

2da opción: s2ram

Se necesita el programa llamado uswsusp, instálelo así:  

    sudo apt install uswsusp

o busquelo desde synaptic y allí instalelo, además allí se puede ver los ejecutables que son: s2ram, s2disk, s2both  

**Disponibilidad del paquete**

En Ubuntu está disponible sólo hasta Ubuntu 18.04 y 20.04  

<https://packages.ubuntu.com/uswsusp>

En Debian está disponible sólo hasta Debian 10 Buster   

<https://packages.debian.org/uswsusp>
**Nota:** Al parecer será descontinuado.  

**s2ram.-** Para Suspender su ordenador a RAM ponga en una terminal:  

    sudo s2ram

aquí les pongo una imagen:

![](images/image_001.webp)

s2ram es un programa que suspenderá su sistema a la memoria ram (en modo S3). Lo que significa que el sistema está en un modo de menor consumo de energía, así que se despertará rápidamente. Sin embargo, si el sistema se queda sin energía por completo, perderá los datos. Es por eso que se recomienda usar s2both

**s2disk.-** Para Hibernar su ordenador al Disco poner en la terminal:

    sudo s2disk

s2disk es un programa que guardará el estado de todo el sistema en el disco y se apagará sistema. Después de reiniciar su sistema, se volverá a poner en el estado exacto del sistema donde lo dejaste (esto a veces se llama hibernación).  

**s2both.-** Para Hibernar su ordenador al Disco con s2both poner en la terminal :

    sudo s2both

s2both hará exactamente lo mismo que s2disk excepto que no apagará el sistema, pero lo suspenderá a ram (pondrá el sistema en modo S3). Esto tiene la ventaja de que se reanuda más rápido, con la desventaja de que todavía usa energía de las baterías. Si las baterías se han agotado, todavía tiene el estado del sistema guardado en el disco y puede reanudar sin pérdida de datos  

El comando s2both también hereda todos los argumentos de la línea de comandos de s2ram. Necesitará configurar un initramfs que llame al programa de reanudación para que esto funcione. Si usa un paquete distribuido con su distribución de Linux, el paquete del kernel que fue hecho con la opción --initrd y usa mkinitramfs-tools, este paquete debe incluir las partes necesarias en su initramfs. El sistema uswsusp admite el cifrado de la imagen escrita en el disco y presenta un toque consulte [uswsusp.conf](http://manpages.ubuntu.com/manpages/bionic/man5/uswsusp.conf.5.html) para obtener más información.  

Dios les bendiga  

## CONSULTAS:

**Manual documenta brevemente el comando s2ram**  
<http://manpages.ubuntu.com/manpages/bionic/man8/s2ram.8.html>

**Manual documenta brevemente los comandos s2disk**  
<http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html>

**Manual documenta brevemente los comandos s2both**
<http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html>  
[  
](http://manpages.ubuntu.com/manpages/bionic/man8/s2disk.8.html)**Linux Command: Put Laptop / Netbook In Hibernate / Suspend Mode - nixCraft**  
<https://www.cyberciti.biz/faq/linux-command-to-suspend-hibernate-laptop-netbook-pc/>  
