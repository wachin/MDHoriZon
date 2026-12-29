---
description: "Consejos para acelerar MX Linux, antiX, Ubuntu y Debian: quitar Nautilus y tracker, usar un gestor de ventanas ligero y evitar servicios de fondo."
tags:
  - mx linux
  - antix
  - rendimiento
  - nautilus
  - tracker
alternate: EN/Miscellaneous/20201028-acelerar-mx-linux-antix/speed-up-mx-linux-antix-ubuntu-debian
---
# Acelerar (Speed Up) MX Linux, antiX, Ubuntu, Debian, etc

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/12/acelerarspeed-up-mx-linux-antix-ubuntu.html

---

Los siguientes son consejos

## Nautilus / Tracker 

Si usted había instalado Nautilus y no le va bien el rendimiento de su ordenador esto es porque Nautilus crea un indice el cual siempre lo está revisando, sino le gusta por el bajo rendimiento que eso le pueda causar a su ordenador desinstalelo y asegúrese que quede desinstalado tracker, aquí una imagen visto en Synaptic:

![](images/image_001.webp)

El problema de tracker es que es un servicio que estará funcionando de fondo automáticamente al encender el ordenador y estará siempre generando un indice lo cual es bueno pues cualquier cosa que uno quiera buscar en Nautilus será posible encontrarla rápidamente pero para máquinas de bajos recursos esto quiere decir un consumo bastante fuerte del procesador por lo que la máquina se pondrá lenta, esto lo pueden ustedes comprobar si lo tenían instalado desinstálenlo y reinicien el ordenador y enciendanlo y verán la diferencia

**Nota:** Al desinstalar tracker si usted tenía instalado furiusisomount este se desinstalará también pues depende de aquel.

**Alternativas de búsqueda.-** Puede usar el administrador de archivos caja el cual tiene un buscador que aunque se demora un poco funciona muy bien. También es posible que otros administradores de archivos tengan una herramienta de búsqueda sin necesidad de que estén indexando a cada rato todo lo que pase en el disco duro como tracker (Nota: Dolphin funciona en KDE en sistemas operativos basados en el como Kubuntu pero si lo usan fuera de KDE la busqueda no es del todo exacta)  

Puede usar [Catfish](https://ayudalinux.com/herramienta-busqueda-archivos-catfish/), en algunos sistemas operativos viene instalado ya, sino búsquela con ese nombre: catfish. 

En la siguiente [dirección](https://www.fossmint.com/file-searching-tools-for-linux/)(está en inglés) ustedes verán algunos programas, yo no los he probado todos pero si hubiera allí alguno que cree un indice y si ese indice estuviera funcionado en segundo plano pues les podrá consumir procesador.  

## Use un Gestor de Ventanas ligero

Entorno de escritorios como XFCE son ligeros y muy completos y fáciles de usar. De allí hay unos que son más balsos como en MX Linux 19 donde viene configurado listo para usar fluxbox (además de XFCE) sólo que podría ser algo dificil de usar fluxbox pero es sólo de acostumbrarse. De allí antiX viene con iceWM configurado pero ese sistema operativo tiene sus complicaciones por lo que dejé de usarlo y me quedé con MX Linux donde todo me funciona bien.

## Instale el Linux desde Debian NetInstall CD

Cuando uno instala un Linux con Debian NetInstall CD se instalan sólo el firmware que necesita ese ordenador y no todos para todos los ordenadores existentes, por tal razón el ordenador va más rápido, vea las siguientes dos entradas:

**Speed Up Linux instalando Debian 12 Netinstal CD y explico a Mazthertutoriales porqué va más rápido el ordenador**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/carta-para-mazthertutoriales-que-ha-instalado-debian-netinstal-cd-y-xq-es-mas-rapido.html>

**Speed Up Linux - Firmware que instala Debian 12 Netinstall CD XFCE y LXQT en diferentes ordenadores, comparación con MX Linux 23**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/firmware-que-instala-debian-netinstall-cd-en-varios-ordenadores.html>

## Vea si le conviene o no desinstalar alguna aplicación que instala servicios que corren de fondo en procesos de segundo plano que no son visibles para el usuario

Ejemplo la máquina virtual VirtualBox instala un servicio que se ejecuta al inicio y estará funcionando todo el tiempo consumiendo algo de recursos, pruebe y vea si sea del todo necesario instalar VirtualBox y si no es necesario pues use en lo posible PlayOnLinux o Wine. También se que en algunos programas de Windows como Microsoft Office necesitan de winbind el cual también se instala de fondo y queda funcionando allí, pues vea si no le consume muchos recursos después de instalarlo, todo depende de cuantos programas que se corren en el fondo estén instalado para que ellos le consuman más o menos recursos

## Use un sistema Operativo de 32 bits en viejos ordenadores

En los ordenadores de bajos recursos va mejor un sistema Operativo de 32 bits, y los ultimos que están haciendo un buen trabajo en esta area son MX Linux y antiX que yo sepa, y por mi lado estoy usando MX Linux, pero es de cada quien vea cual le va mejor. Lo único que poco a poco están escaseando algunos programas importantes para esta arquitectura

Dios les bendiga  
