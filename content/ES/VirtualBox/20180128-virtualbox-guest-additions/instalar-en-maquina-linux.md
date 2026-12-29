---
description: "Instalar Guest Additions en una máquina virtual Linux en VirtualBox para que la pantalla ocupe todo el espacio y se vea bien."
tags:
  - virtualbox
  - guest additions
  - máquina virtual
  - linux
  - drivers gráficos
alternate: EN/VirtualBox/20180128-virtualbox-guest-additions/install-guest-additions-virtualbox-linux
---
# Instalar Guest Addition en Máquina Virtual con Linux en VirtualBox para ver bien la pantalla

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/06/instalar-guest-addition-en-maquina.html

---

Alguna vez has instalado en virtualbox un sistema operativo linux y se le ve la pantalla chiquita:  

![](images/image_001.webp)  

y no se pueden ver bien las letras y no hay manera de maximizar la pantalla para que ocupe todo el espacio, y casi te quedas ciego por tratar de ver letras tan pequeñas. Bueno pues eso es por no instalar los drivers graficos para virtualbox. 

A continuación he hecho una traducción de la página de [Virtuabox](https://www.virtualbox.org/manual/ch04.html#idm1873):  

"El CD de Guest Additions son adiciones que están diseñadas para instalarse dentro de una máquina virtual después de que se haya instalado el sistema operativo invitado. Consisten en controladores de dispositivo y aplicaciones de sistema que optimizan el sistema operativo invitado para un mejor rendimiento y usabilidad."  

Instalar eso es la solución, y aquí le pongo una imágen de cómo se ve después.  

![](images/image_002.webp)  

como ve, la máquina virtual allí si ya ocupa todo el espacio.  

- Video Tutorial de instalación en Ubuntu Studio 14.04:  

[Ver video en YouTube](https://www.youtube.com/watch?v=5MXreOesmGA)

Dedicado a mi Primo Paco

**NOCIONES IMPORTANTES EN EL USO DE VIRTUALBOX**

**Host** = Anfitrión (Su PC física, marca Dell, HP, Toshiba, etc con Windows, Linux o MAC OSX)

**Guest** = Invitado o huésped (El sistema operativo que usted haya o va a instalar en VirtualBox con  Windows o Linux)

**Tres escenarios posibles**  
---  

**| **Host  

![](images/image_003.webp)* | Guest  

![](images/image_004.webp)*  
1 | Windows | Linux  
**2** | **Linux** | **Linux**  
**3** | **MAC OS X** | **Linux**  

|   
[  
](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtAK7lrnINQlZHkNlHIVwcjtDm8xsd5F0P7JgVweIIl6TLtZzvvtWWOPnsKC8DJaYtoiMfqv0NZPIco_T3yzwuG4kY2A5PdtBuzFMvRgP_iXmblipHbQpWRYBUUvse1qGkRdMwIAiWfbs/s1600/terminal+poner+los+comandos+aqu%25C3%25AD.png) | No se puede maximizar el sistema operativo una vez  
instalado, y los elementos de los programas/Aplicaciones  
se ven demasiado pequeños  

[![](images/image_005.webp)  

**Este tutorial es aplicable a Guest Linux.-** a cualquier Linux instalado dentro de la máquina virtual basado en Debian: Ubuntu, Kubuntu, Gnome Ubuntu, Linux Mint, Deepin Linux, etc. Y también teóricamente en otros Linux como Fedora, Red Hat, que usan RPM (pero allí los comandos varían por lo que usted debería investigar)  

**En este tutorial:**  

En mi caso estoy haciendo este tutorial desde dos Linux, el instalado en mi ordenador es un Linux y es Ubuntu Studio 14.04 y en la máquina virtual tengo instalado el mismo sistema operativo Linux Ubuntu Studio 14.04

**Host** = Ubuntu Studio 14.04 de 32 bits

**Guest** = Ubuntu Studio 14.04 de 32 bits  

**Nota:** Debido a que en el Host estoy usando el mismo sistema operativo que en el Guest tal vez podría ser algo confuso, por eso he hecho el siguiente video con Host Windows 7 y Guest Lubuntu 16.04:  

[Ver video en YouTube](https://www.youtube.com/watch?v=H7t1ifHi4JM)

**REQUISITO:**  
**En su computadora de escritorio o laptop** donde tenga instalado VirtualBox sea que tenga Windows, MAC, o Linux nunca debe olvidarse de **Instalar Extension Pack** después de instalar Virtualbox:  

<https://www.virtualbox.org/wiki/Downloads>  

![](images/image_006.webp)  

**INSTALACION NECESARIA DENTRO DE LA MAQUINA VIRTUAL**

Para evitar problemas al instalar Guest Additions, **dentro de la máquina virtual** ponga en la terminal uno por uno estos comandos:

    sudo apt-get update

luego:

    sudo apt-get upgrade

**Nota:** Tenga paciencia mientras se descargan los paquetes y se instalan, puede durar mucho. Luego:

    sudo apt-get install dkms

y luego:

    sudo apt-get install build-essential

luego reiniciar el linux.

**Montar el CD de las Guest Addition e Instalación**

Cuando tenga instalado algun linux en la maquina virtual, sea esto que su PC o Laptop tenga Linux o Windows, de clic en “Dispositivos-Insertar imagen de CD de las Guest Additions”, así como muestra esta imágen 1:  

![](images/image_007.webp)  

Puede que demore un rato, depende de su computadora, espere, debe quedar así en su escritorio, imagen 2:  

![](images/image_008.webp)  

Dele al CD clic derecho y abrir, imagen 3:  

![](images/image_009.webp)  

Espere un momento y aparecerá así como muestra la siguiente, imagen 4:  

![](images/image_010.webp)

Bueno ahora que está montado el CD, entre en su HOME, la siguiente lo explica, imagen 5:

![](images/image_011.webp)

Como muestra la imagen, cree una nueva carpeta, pongale el nombre:

GuestAdditions

U otro nombre pero sin espacios. Así como muestra la siguiente imágen 6:

![](images/image_012.webp)

Nota: El numero “1” señalando HOME, bueno en este caso el mío que se llama “wachin-vbox” lo puse para hacer un enfasis en que allí hay que crear la carpeta(si no hace esto no funciona).

Debe quedar así, imagen 7:

![](images/image_013.webp)

Ahora vuelva a la carpeta del CD, imagen 8:

![](images/image_014.webp)

Ahora seleccione todos los archivos, image9:

![](images/image_015.webp)

Le quedará así, imagen 10:

![](images/image_016.webp)

Dele clic derecho y clic en “Copiar”, imagen 11:

![](images/image_017.webp)

Ahora busque la carpeta “GuestAdditions” que usted creó, entre en ella, de clic derecho y Pegue allí los archivos, imagen 12:

![](images/image_018.webp)

Así, imagen 13:

![](images/image_019.webp)

Ahora aplaste el atajo de teclado: “Ctrl + L” para seleccionar la ruta, así, imagen 14:

![](images/image_020.webp)

Dele clic derecho y copiela, imagen 15:

![](images/image_021.webp)

Abra una terminal y escriba “CD” y de un espacio y luego pegue la ruta, así, imagen 16:

![](images/image_022.webp)

Debe quedar así, imagen 17:

![](images/image_023.webp)

Luego dele enter

**Nota:** No debería pasar pero suponiendo que pase, si al pegar el comando en la terminal y dar Enter se ejecutara algo, espere nomás con tranquilidad, luego le aparecerá una ventana pidiendole la contraseña, pongala y espere hasta que se instale. Esto podría pasar porque podría ejecutarse la instalación automatica. Pero no debería pasar, si no pasa siga nomas con este tutorial:

Debe quedar así, imagen 18:

![](images/image_024.webp)

Y allí escriba este comando:

    sudo sh ./VBoxLinuxAdditions.run

Dele enter, ponga su contraseña y a esperar.

**Ayudas:**

Para escribir el comando, yo afuera de VirtualBox yo acomode a un programa editor de texto (instale en la máquina virtual: gedit, o geany, etc) donde podía mirar el comando, imagen 19:

![](images/image_025.webp)

Ahí lo escribí, usted asegúrese de escribirlo completo. Bueno, como sea que lo haga pero debe quedar así: imagen 20:

![](images/image_026.webp)

El archivo termina en “.run”. Ahora luego de dar **Enter** le pedirá la contraseña, pongala y de Enter. Aquí una imagen después de yo hacer eso, imagen 21:

![](images/image_027.webp)

Ahora sí a esperar. Cuando la terminal quede vacia y se pueda escribir otra vez ya está:  

![](images/image_028.webp)  
Nota: Si usted sabe ingles y lee lo que dice allí se dará cuenta que dice:  

Running kernel modules will not be replaced until the system is restarted  

esto significa:  

Los modulos del kernel que están corriendo no serán reemplazados hasta que reinicie el sistema  

**Reinicie**  

Después de reiniciado hora puede maximizar la maquina virtual aplastando en el teclado **"Ctrl(derecho) + F"** y ocupará todo el tamaño de la pantalla y verá todo grande.  

**Si Usted es curioso**

Si usted quisiera saber porqué hay que escribir ese comando en la terminal, bueno es el nombre de uno de los archivos, vea esta imagen, imagen 22:

![](images/image_029.webp)

Ese archivo es que instala Guest Additions sea de 32 o 64 bits  

**Nota:** Si alguna vez ustedes están reinstalando o instalando el CD de las Guest Additions y les sale este mensaje en la terminal:  

![](images/image_030.webp)

Allí la traducción dice "tu podrías necesitar reiniciar" no reinicien sino esperen un largo rato, luego contuará, esto les podría pasar en algún momento  

Alguna pregunta me dicen nomás

**Consultas:**

Failed to set up service vboxadd, please………

[http://informatica.deinteres.es/2016/11/01/failed-to-set-up-service-vboxadd-please/](http://informatica.deinteres.es/2016/11/01/failed-to-set-up-service-vboxadd-please/)

Virtualbox

[https://wiki.archlinux.org/index.php/VirtualBox](https://wiki.archlinux.org/index.php/VirtualBox)

Dios les bendiga  

**Info del diseño de la niña con la laptop explicando Host.-** Caracter orignal Salma por Emma Gunnarsson, usado con permiso:  
<https://www.facebook.com/emma.gunnarsson1/>
