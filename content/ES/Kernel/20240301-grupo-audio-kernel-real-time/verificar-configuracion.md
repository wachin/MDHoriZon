---
description: "Comprobación del grupo audio en el Kernel Real Time: comandos groups, adduser y el archivo limits.d/audio.conf con rtprio 95 y memlock."
tags:
  - kernel real time
  - grupo audio
  - rtprio
  - memlock
  - debian
alternate: EN/Kernel/20240301-grupo-audio-kernel-real-time/verifying-the-audio-group-in-the-real-time-kernel
---
# Verificando el grupo audio en el Kernel Real Time -opcional-

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/verificando-el-grupo-audio-en-el-kernel-real-time.html

---

Las siguientes son configuraciones que encontré en internet que había que hacer en kernels real time antiguos, pero en los nuevos Sistemas Operativos no veo la necesidad de hacer esto porque ya viene hecho, pero lo dejo como consulta

### **AÑADIR EL GRUPO AUDIO**

Bueno me he dado cuenta que ya viene configurado esto correctamente, esto en Sistemas Operativos basados en Debian 10 y 11, pero a modo de conocimiento ponga en la terminal:

    groups

así:  

![](images/image_001.webp)

como observan en la flecha, ya está añadido el grupo audio, está correcto. Lo que pasa es que este paso lo he leído en muchos tutoriales y parece que en Linux antiguos había que revisar esto pues:  

### En un caso que audio no aparezca en el grupo haga lo siguiente

Ponga en la terminal pero cambiando a su respectivo nombre de usuario:  

    **sudo adduser nombredeusuario audio**

donde "nombredeusuario" deberá ser nombre de usuario.  

**¿CÓMO SABER CUAL ES MI NOMBRE DE USUARIO?:**  
Es el nombre que está antes de la arroba en la terminal, ejemplo el mío es:  

![](images/image_002.webp)  

Es decir para mi debo poner así en la terminal:  

    sudo adduser wachin audio

sería así si hubiera que añadirlo:  

![](images/image_003.webp)  

### **Verificar el grupo audio**

Como habíamos reiniciado el ordenador es necesario verificar el grupo audio, para esto ponga en la terminal:  

    groups

A mi si me aparece en la lista el grupo audio:  

![](images/image_004.webp)  

a usted debe aparecerle también

**LIMITES, verificar 95**  
Poner en la terminal (para abrirlo con gedit):  

    sudo gedit /etc/security/limits.d/audio.conf

debe decir esto:  

@audio - rtprio 95  
@audio - memlock unlimited  

así:  

![](images/image_005.webp)

**Parte de esto significa:**  
rtprio = Real Time Prioridad 95  
memlock = Limite al uso de la memoria por los procesos de audio "ilimitado"

si es así, cerrar gedit.

**Nota**: Si usted es curioso este archivo que se creó arriba es el cual lo estamos revisando, lea por favor todo:  

![](images/image_006.webp)  
