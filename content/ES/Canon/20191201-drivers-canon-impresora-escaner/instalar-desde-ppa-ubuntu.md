---
description: "Tutorial para instalar los drivers originales de impresora y escáner Canon (ejemplo MP250) en Debian y derivados usando un PPA de Ubuntu."
tags:
  - canon
  - impresoras
  - escáner
  - debian
  - ppa de ubuntu
alternate: EN/Canon/20191201-drivers-canon-impresora-escaner/install-canon-drivers-from-ubuntu-ppa
---
# Cómo instalar drivers originales de Impresoras y Escaner CANON en Sistemas Operativos basados en Debian y en Debian, desde PPA de Ubuntu (Ejemplo Canon MP250)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-drivers-originales-impresoras-canon-en-debian-9-basados.html

---

En los modernos Sistemas Operativos Linux son reconocidas la mayoría de las impresoras si uno la conecta con el cable y uno da clic en el **+** en la configuración de las impresoras:  

![](images/image_001.webp)  

poner la contraseña y seguir los pasos no es nada del otro mundo y si funciona, en mi caso se instala la que dice ". . . CUPS+Guteprint v5.2. . . . "  

![](images/image_002.webp)  

yo creo que la mayoría de las impresoras las reconocerá su sistema operativo Linux, la única falla es que todo está en inglés y es bien difícil entender qué es lo que dice. Si yo le doy clic en "Opciones de la impresora"  

![](images/image_003.webp)  

la mayoría de las cosas están en inglés, casi todo prácticamente.  

La solución es instalar los Drivers originales de la impresora Canon MP250  

Aquí le pongo una imagen de cómo queda una vez instalado:  

![](images/image_004.webp)  

y sólo los hay disponibles para Ubuntu en forma de PPA y los vamos a instalar en Debian.  

Estoy haciendo este tutorial en [antiX 17.4 ](https://sourceforge.net/projects/antix-linux/files/Final/antiX-17.4/) de 32 bits que está basado en Debian 9 Stretch por lo cuál podría funcionar en otros sistemas operativos basados en éste, como son: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc, los cuales usan la administración de paquetes [DEB](https://es.wikipedia.org/wiki/Deb)  

**REQUERIMIENTOS:**  
Tener instalado Gedit y synaptic y Gimp(porque aquí se usa el Escaner) :  

    sudo apt install gedit synaptic gimp

Los Drivers originales de las impresoras Canon están en una publicación de Ji m en [ubuntuhandbook.org](http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/) pues allí está un PPA de Ubuntu que los contiene. Allí está el PPA de [Thierry Ordissimo](https://launchpad.net/~thierry-f) que ha hecho un Fork (bifurcación) del PPA de [Michael Gruz](https://launchpad.net/~michael-gruz/+archive/ubuntu/canon-trunk):  

Drivers oficiales de impresoras Canon y dispositivos multifunción incluidas versiones 2.20 y nuevas (2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8)  

Scangearmp2 driver añadido el 10/2019  
=============================  
G6000 series, G6080 series, TS5300 series, TS5380 series, TS6300 series, TS6380 series,  
TS7330 series, TS8300 series, TS8380 series, TS8330 series, XK60 series, TS6330 series,  
TS3300 series, E3300 series  

Cnijfilter2 driver añadido el 10/2019  
===========================  
E3300, G5000, G5080, G6000, G6080, GM2000, GM2080, TR703, TS3300, TS5300,  
TS5380, TS6300, TS6330, TS6380, TS700, TS708, TS7330, TR8300, TS8330,  
TS8380, XK60  

UFRII driver añadido el 10/2019  
=======================  
MF540 Series, MF642C/643C/644C, iR-ADV C7565 III, LBP622C/623C, MF645C,  
iR-ADV C5550/5560 III, iR2625/2630, LBP227, iPR C165, LBP323/324/325,  
WG7000 Series, iR2635/2645, MF745C/746C, iR-ADV 4545/4551, LBP8750,  
LBP3980M, LBP253, D1300 Series, MF8300 Series, LBP7600C, iPR C1PLUS,  
iR2422, iR1018/1022/1023, iR-ADV 8505, MF8500C Series, LBP251,  
MF6100 Series, iR-ADV C3320, LBP8900, LBP310/311/312, MF520 Series,  
iR-ADV C2020/2030, MF4700 Series, iR-ADV 6255/6265, MF4500w Series,  
iR C5185, MF420 Series, MF720C Series, MF633C/635C, D530/D560,  
L90/L160/L230, iPR C850, MF240 Series, MF7200 Series, MF4500 Series,  
MF4500 Series, MF632C/634C, iR1020/1024/1025, LBP6670, MF240 Series,  
iPR C1, LC600 Series, iR5570/iR6570, MF3010, iR5570/iR6570, MF417,  
MF720C Series, iR-ADV C5045/5051, iR2420, iR7086-7105, MF4320-4350,  
MF631C, iR-ADV 6275, LBP841C, iR-ADV C2025, MF4800 Series, LBP443,  
iR C2880/C3380, MF8300 Series, iR-ADV 8585/8595, iR-ADV C5235/5240,  
LBP712C, LBP441e, LBP653C/654C, MF631C, MF8300C Series, MF510 Series,  
MF4400w Series, LBP252 CARPS2, iR2422, MF633C/635C, LBP842C, D400-450,  
iR-ADV C7280, iR-ADV 4225/4235, L90/L160/L230, MF8400, LBP8780,  
iR3570/iR4570, MF4360-4390, iR C5180, iR-ADV 4045/4051, iR2002/2202,  
MF410 Series, iR-ADV C9270/9280, MF4010 Series, iR C5880/C6880,  
LBP9510C, LBP3950, MF220 Series, iR-ADV C2220/2230, MF6500 Series,  
LBP8730, iR C1325/1335, iR C5870, iR C5180, MF4700 Series, MF9200 Series,  
MF8000 Series, LBP7750C/5460, iR-ADV C250/350, iR8070, iR3030, MF632C/634C,  
iR3235/iR3245, iR3235/iR3245, iR-ADV 6055/6065, iR-ADV 400/500, MF6800 Series,  
iPR C1, LBP8720/8710, iR1018/1022/1023, iR-ADV C3520, iPR C750,  
MF4700 Series, iPR C750, MF4010 Series, iR C1021/C1022, iR1730/1740/1750,  
iR1020/1024/1025, MF735C, iR C2110, D500 Series, LBP8630/8620/8610,  
iR C5870, iR-ADV C256/356, iR2020, iR-ADV 8205, MF8300C Series, MF220 Series,  
iR-ADV 4045, iR105PLUS, MF4800 Series, iR 3180C EUR, MF3010, MF240 Series,  
MF6100 Series, iR-ADV 6055/6065, D460-490, iR2002/2202, iR-ADV 6275,  
MF4360-4390, MF6500 Series, LBP253, MF620C Series, iR-ADV C3320,  
iR-ADV 8085/8095, L410 Series, LBP710C, MF8200C Series, MF110/910 Series,  
L1000, MF732C/734C/735C, iR-ADV C9060/9070, iR2230, MF4500 Series, D530/D560,  
iR-ADV C255/355, LBP312, iR-ADV 4025/4035, iR-ADV 8585/8595, iR2525/2530,  
iR-ADV C2225, iR85PLUS, imageRUNNER1133 series, MF210 Series, LBP3370,  
MF5900 Series, iR-ADV 4245, LBP6710, iR2020, MF8400, MF731C/733C, MF4800 Series,  
MF210 Series, iR-ADV 4245/4251, MF8200C Series, iR-ADV 4545/4551, LBP5360,  
iR C1325/1335, MF110/910 Series, MF7200 Series, iR-ADV C3325/3330, iPR C600,  
MF731C/733C, iR C2550, LBP213, iR-ADV C7260/7270, MF6700 Series, iPR C700/800,  
MF260 Series, iR-ADV C7055/7065, MF9200 Series, iR-ADV C2218, iR-ADV 6555/6565,  
iR-ADV C5535/5540, MF230 Series, MF4400 Series, LBP5900, LBP841C,  
MF5800 Series, iR-ADV C5030/5035, MF732C/734C/735C, iR2525/2530,  
L90/L160/L230, iR-ADV 4025/4035, LBP9650C, iR-ADV 6075, LBP612C/613C,  
iR-ADV 8205, iR-ADV C9270/9280, iPR C1PLUS, LBP6650, LBP6680/3480,  
iR-ADV 4525/4535, MF8500C Series, iPR C850, iR2520, iR-ADV C351, iR2420,  
iPR C850, iR-ADV C3320L, iR-ADV C2020/2030, iR-ADV C7580/7570, iR-ADV C5535/5540,  
iR C1225, iR-ADV 8085/8095, L100/L150/L170, MF4100 Series, iR-ADV C9065,  
iR C3180, LBP5400, iR C5880/C6880, iR-ADV C9075, iR-ADV 4545, MF4200 Series,  
MF9100/9300, iR-ADV C2020L/2030L, MF4500w Series, iR2004/2204, iR C1028/C1030,  
iR8570N, LBP5970/5975, iR2520, LBP9950C/9900C, MF8300C Series, L190/L410 Series,  
LBP215, MF810/820, iR-ADV C255/355, LBP310/311/312, iR3025, LBP9520C, LBP6600,  
iR-ADV C5250/5255, LC800/L3000, LBP843C, D1500 Series, LBP9660C, MF4200 Series,  
iR-ADV C7580/7570, LBP7780C/5480, iR-ADV C3320/3330, MF4100 Series, iR3035/iR3045,  
MF8500C Series, MF8000 Series, MF4320-4350, iR2022/2025/2030, LBP351/352,  
MF4600 Series, LBP653C/654C, iR-ADV C2020i/2030i, LBP651C, iR2016, MF7400 Series,  
MF5900 Series, iR-ADV C7580/7570, MF210 Series, MF8000C Series, D1100,  
iR-ADV C355, LBP9600C/9500C, MF4400 Series, iR-ADV C5235/5240, LBP3800,  
MF4400 Series, LBP712C, LBP611C, MF720C Series, iR2022/2025/2030, LBP4500,  
LBP843C, LBP6700, iPR C650, LBP214, LBP161/162, MF8000C Series, LBP3920/3970,  
iR9070, MF5800 Series, MF260 Series, LBP7660C, iPR C750, LBP6780/3580, iR3230,  
iR C6870, iR2318/2320, LBP652C/654C, iR C1028/C1030, MF731C/733C, iR5075,  
iR-ADV C5045/5051, iR-ADV C2220/2230, iR2016, MF220 Series, D570, iR-ADV C256/356,  
iR-ADV C3525/3530, MF8400, iR C1021/C1022, iR2270/iR2870, LBP215, D400-450,  
MF520 Series, iR-ADV C356, LBP611C, LBP351/352, iR-ADV 6255/6265, iPR C700/800,  
iR C2580, iR-ADV 8505, D500 Series, LBP441, LBP3910/3930, iR-ADV 8505,  
iR C3000 Series, iR-ADV C9065/9075, iR-ADV 8285/8295, iR-ADV 6575,  
iR2535/2545, LBP612C/613C, iR2270/iR2870, LBP161/162, MF4600 Series,  
MF632C/634C, iR C4080/C4580, MF4360-4390, MF620C Series, MF620C Series,  
iR-ADV 4525/4535, LBP351/352, iR-ADV C5550/5560, iR-ADV 6575, iR-ADV C3325/3330,  
LBP214, iR3225, MF8200C Series, iR3530, iR-ADV 6555/6565, iR-ADV C7260/7270,  
LBP5910M, LBP3360, MF9100/9300, LBP3980, iR-ADV 8285/8295, iR3025, iR C5185,  
iR5075, LBP211/212, iR C2380/2550, L100/L150/L170, LBP251, iR-ADV 8105,  
MF8300 Series, iR-ADV 6555/6565, iR7086-7105, LBP7700C, iR1435, MF4600 Series,  
MF6500 Series, D1300 Series, iR-ADV 6560, MF230 Series, iR 5880C/6880C EUR,  
iR C4080, LBP3410, iR C3880/C4580, MF4100 Series, D1100, LBP3700,  
iR C3000 Series, iR5055/iR5065, iR2830, iR3035/iR3045, iR1435, MF8000C Series,  
MF420 Series, LBP251 CARPS2, iR2535/2545, iR105i, LBP253, iPR C650, MF9200 Series,  
D460-490, MF520 Series, iR-ADV C5030/5035, iR-ADV C3520/3530, iR-ADV 8585/8595,  
iR-ADV 4525/4535, iR-ADV C5250/5255, LBP712C, iR-ADV C5535/5540, iR2018,  
iR3570/iR4570, iR C3080/3480/3580, iPR C700/800, LBP6750/3560, MF7100 Series,  
iR2230, MF410 Series, iR C3080/C3580, MF8000 Series, iR-ADV C7565, MF4320-4350,  
iR-ADV C7565, LBP6670, LBP6650/3470, MF4200 Series, iR C6870, D400-450,  
iR C2880/C3380, MF810/820, iR5055/iR5065, iR-ADV C7565, L190/L410 Series,  
LBP3460, LBP612C, iR-ADV 8105, iR C3000 Series, iR2318/2320, LBP7660C, LBP252,  
iR7270N, LBP252, LC800/L3000, LBP5960, iR2006/2206, MF510 Series, L250, LBP442,  
iR1730/1740/1750, LBP5910, iR2018, iR-ADV C7055/7065, iR-ADV C5550/5560,  
iR-ADV 6575, MF510 Series, iR-ADV 4225/4235, D570, MF7400 Series, LBP7680C/5280,  
MF230 Series, iR3225, iR4530, iR-ADV C3525/3530, iR-ADV 6075, iR-ADV C350,  
iR-ADV C5550/5560, iR-ADV C475 III, LBP225, MF741C/743C, iR-ADV 4545/4551 III,  
LBP223, iR-ADV 715 III, iR-ADV C3520 III, LBP226, iR-ADV 4525/4535 III, LBP664C,  
iR-ADV 8505 III, iR-ADV C256/356 III, MF440 Series, iR-ADV 8585/8595 III, iR-ADV 615,  
iR-ADV 6575 III, LBP228, iR-ADV C7580/7570 III, iR1643i, iR1643P, LBP621C,  
iR-ADV 525 III, iPR C710/810/910, LBP852C, iR-ADV C3525/3530 III, iR-ADV 525,  
LBP222, MF641C, D1600 Series, WG7000Z Series, iR-ADV 6555/6565 III, iR-ADV 715,  
LBP663C, iR-ADV C5535/5540 III, MF742C/744C, iR-ADV 615 III  

**Creando el archivo del repositorio**  
Ponga en la terminal lo siguiente:  

    sudo gedit /etc/apt/sources.list.d/thierry-f-fork-michael-gruz.list

**Nota:** Puede ser otro nombre por ejemplo:  

sudo gedit /etc/apt/sources.list.d/canon-drivers.list  

**Continuemos.-** Como he puesto el comando en la terminal aparecerá así:  

![](images/image_005.webp)  

déjelo allí abierto y sigamos con lo siguiente.  

Éntre en la siguiente página:  

**Canon IJ Printer, ScanGear MP Drivers for Ubuntu 18.04, 18.10 | UbuntuHandbook**  
<http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/>  

observe dónde está el PPA y copie la dirección desde ppa:  

![](images/image_006.webp)  

peguela en Google:  

![](images/image_007.webp)  

lo primero que le apareció en la búsqueda eso es, la dirección es esta:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>  

debe entrar allí y allí más abajo está lo siguiente, hay que darle clic:  

![](images/image_008.webp)  

y se abrirán las demás opciones, allí debe copiar el **Signing key**:  

![](images/image_009.webp)  

en mi caso el **Signing key** es este:  

E85CCE014112132659E6F35D3BA6E6CCE411CFCF  

este número debo añadirlo al final del siguiente comando:  

sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys **su-Signing-key**  

me debe quedar así en mi caso y ponerlo en una terminal y ejecutarlo:  

    sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys E85CCE014112132659E6F35D3BA6E6CCE411CFCF

esto se puede demorar algo, al final sale así:  

![](images/image_010.webp)  

ahora vamos con el siguiente paso, debo de dar clic en la siguiente flecha que les muestro para escoger una versión:  

![](images/image_011.webp)  

Este paso es algo complicado, le explico que usted debe tener en cuenta en qué año fue publicada (o liberada) la versión de Ubuntu y qué año la versión de Debian para que los paquetes sean compatibles  

para Ubuntu 18.04 Bionic:  

<https://wiki.ubuntu.com/Releases>  

![](images/image_012.webp)  

y Debian 9 Stretch  

<https://wiki.debian.org/DebianReleases>  

![](images/image_013.webp)  

verá que las fechas no son tan alejadas la una de la otra:  

**Para Debian 9 Stretch **  

**Ubuntu 18.04 LTS Bionic Abril 26, 2018**  

**Debian 9 Stretch 2017-06-17**  

**Para Debian 10 Buster**  
Podemos elegir también Ubuntu 18.04 porque no está tan alejada la fecha:  

**Ubuntu 18.04 LTS Bionic Abril 26, 2018**  

**Debian 10 Buster 2019-07-06**  

Esto es muy importante pues nos da una posibilidad de que funcione. Claro entre más cercana está la fecha es mejor (es por la versión de los paquetes).  

**Posibles conflictos de dependencias.-** En el caso de los Drivers de Canon no hubo problemas, pero eso podría pasar y no poderse instalar un PPA de Ubuntu en Debian, gracias a Dios en este caso no pasó. Pero ejemplo el [PPA de Shutter](https://www.linuxuprising.com/2018/10/shutter-removed-from-ubuntu-1810-and.html) para Ubuntu 19.10 no se puede instalar en Debian 10 Buster según he [leído](https://www.blogger.com/No%20es%20posible%20instalar%20Shutter%20en%20Debian%2010%20Buster%20de%20ninguna%20manera%20(se%20necesitan%20desarrolladores%20para%20actualizar%20librer%C3%ADas%20perl)%20~%20Proyecto%20Facilitar%20el%20Software%20Libre%20en%20el%20Ecuador%20https://facilitarelsoftwarelibre.blogspot.com/2019/12/no-es-posible-instalar-shutter-en.html) y no hay manera de instalarlo hasta que los desarrolladores actualizen unas librerias perl.  

**Concepto de línea de tiempo de paquetes de Ubuntu y Debian**.- Allí escoja la versión Bionic porque como vimos el año de publicación es parecido:  

![](images/image_014.webp)  

y luego debe sombrear todo ese código y copiarlo:  

![](images/image_015.webp)  

y debe pegarlo en la ventana de Gedit que dejamos abierta, así:  

![](images/image_016.webp)  

se pegará así:  

![](images/image_017.webp)  

**Para 64 o 32 bits**  

**Para 64 bits** debo añadir lo siguiente:  

[arch=amd64]  

en la primer linea después de la palabra "deb", debe quedarle así:  

    deb [arch=amd64] http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main
    deb-src http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main

aquí les dejo una imagen:  

![](images/image_018.webp)  
y deben guardarlo.**  

**Para 32 bits** debo añadir lo siguiente:  

[arch=i386]  

en la primer linea después de la palabra "deb", debe quedarle así:  

![](images/image_019.webp)  

y guardelo.  

**¿Siempre estará disponible 32 bits en un PPA?**  
En el caso de este PPA el desarrollador sí compiló también los paquetes para 32 en Ubuntu 18.04, pero es posible que en versiones más modernas de Ubuntu no lo haga  

Para verificar si el PPA dispone o no de paquetes de 32 bit de clic aquí en la página web del PPA en launchpad:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>   

![](images/image_020.webp)  

allí búsque así:  

![](images/image_021.webp)  

Esta imagen de arriba está muy grande, sino la puede ver bien dele clic derecho y abrala en otra pestaña. En este caso si hay disponibles los paquetes de 64 y 32 bits  

Pero hay algunos paquetes que dicen ". . all.deb" esos se pueden instalar en 32 y 64 bit (generalmente):  

![](images/image_022.webp)  

ahora debe actualizar los repositorios:  

    sudo apt update

Use la herramienta de búsqueda de Synaptic (la lupa) y allí escribir ejemplo para mi el nombre de mi impresora: "MP250" (para usted el del modelo de su impresora):  

![](images/image_023.webp)  

y aparece así, marcar para instalar:  

![](images/image_024.webp)  

y marque también para instalar el Driver del Escaner, allí está el driver para mi escaner de la impresora Canon MP250:  

![](images/image_025.webp)  

y ahora instalelo  

**Otra manera de buscar.-** es la siguiente manera, en Synaptic clic en "**Origen** " (vea los numeros que les he puesto en la imagen) allí busque el PPA y busque el Driver y lo marca para instalar (esto es importante porque así usted puede darse cuenta de que hay muchos más Drivers y otros paquetes)  

![](images/image_026.webp)  

En mi caso para la Impresora **Canon MP250** por todos los siguientes son los paquetes que debo buscar e instalar:  

**cnijfilter2  
scangearmp2  
cndrvcups-utility  
cndrvcups-common  
libpng12-0  

después de instalado **reinicie el ordenador**  

**Añadiendo la impresora.-** Ahora después de que ha reiniciado vamos a añadir la mpresora Canon de los Drivers originales  

**Requisitos:**  
- Debe estar conectada la Impresora al ordenador (cable USB)  
- Debe estar encendida la impresora  
en su sistema operativo Linux vaya al lugar donde está la configuración de las impresoras y de clic en el **+** y ponga su contraseña y Acepte, espere un poco a que cargue:  

![](images/image_027.webp)  

en mi caso el nombre del dispositivo que necesito es:  

"Canon MP250 series CNUSB #1"  

y en mi caso el nombre del paquete es:  

cnijfilter-mp250series  

en la siguiente imagen le pongo con flechas rojas para que vea en synaptic las letras importantes:  

![](images/image_028.webp)  

y por eso se que es ese, y luego:  

![](images/image_029.webp)  

**Tip:** En caso de que no aparezca, cierre todas las ventanas de la impresora y vuelva a empezar de nuevo, o vuelva a reiniciar e inténtelo otra vez (debe aparecer)  

y aparece esto:  

![](images/image_030.webp)  

y le cambio el nombre pues ya hay una impresora con ese nombre, y , para núnca equivocarme le pongo así:  

![](images/image_031.webp)  

y me pregunta que si quiero imprimir una pagina de prueba, le pongo que si:  

![](images/image_032.webp)  

y eso es todo, funciona. Vean la siguiente imagen de cómo se ve ahora en español:  

![](images/image_033.webp)  

ahora si se puede usar bien para imprimir desde Linux  

**WPS Office Linux.-** La siguiente imágen es de cómo se ve el Driver que viene en los Sistemas Operativos Linux CUPS+Guterpint:  

![](images/image_034.webp)  

ahora el Driver original de Canon:  

![](images/image_035.webp)  

la diferencia es demasiada verdad  

**LibreOffice**.- En la siguiente imágen le pondré la Impresora CUPS+Guteprint:  

![](images/image_036.webp)  

y ahora la Impresora de los Drivers originales Canon:  

![](images/image_037.webp)  

las opciones están ahora en español  

**Visor de Documentos Evince.-** Para ver PDF, ePUB, litros de comics y otros formatos. Este ahora también tiene las opciones en español en las opciones de impresión  

Para instalar:  

    sudo apt install evince

Aquí una imagen con la impresora del sistema:  

![](images/image_038.webp)  

está en inglés:  

![](images/image_039.webp)  

y aquí la impresora de Canon de los drivers originales que instalamos:  

![](images/image_040.webp)  

está en español:  

![](images/image_041.webp)  

**Visor de documentos Atril**.- Este también es como evince para ver PDF, ePUB, litros de comics y otros formatos  

Para instalar:  

    sudo apt install atril

No pongo capturas de pantallas porque es como el otro.  

**Nota:** Lastimosamente no en todas las aplicaciones está disponible el idioma en español  

**Poner la impresora con los Drivers originales com Predeterminada.-** En mi sistema operativo Linux voy a la opción donde está la impresora y le doy clic derecho y clic en:  

![](images/image_042.webp)  

me pregunta:  

![](images/image_043.webp)  

me pide poner la contraseña y se la pongo y listo  

**Ponga por defecto A4 u otro tipo de papel.-** Yo vivo en Ecuador, acá usamos el tipo de papel A4 para imprimir en casi todos lados por eso yo mejor configuro mi impresora para A4. En mi sistema operativo Linux voy a la opción donde está la impresora y le doy clic derecho y propiedades:  

![](images/image_044.webp)  

y allí' buscar Configurar página:  

![](images/image_045.webp)  

ponerle A4  

![](images/image_046.webp)  

aplicar y aceptar:  

![](images/image_047.webp)  

**Para el escaner la herramienta ScanGear MP.-** Habíamos instalado Gimp, dar clic en:  

![](images/image_048.webp)  

y allí están las opciones:  

![](images/image_049.webp)  

espero a que caliente y escanee:  

![](images/image_050.webp)  

y escaneo una hoja doble de guaba:  

![](images/image_051.webp)  

**cndrvcups-utility y cndrvcups-common.-** Sobre estos paquetes es sólo para registrar unas pocas impresoras, lean lo siguiente:  

"Utilidad registra impresoras que se utilizarán desde los siguientes controladores de impresora instalados.\n\n- Canon UFR II/UFRII LT Printer Driver for Linux\n- Canon UFRII LT Printer Driver for Linux"  

esa aplicación crea una entrada en:  

![](images/image_052.webp)  

en la siguiente imagen le señalo la aplicación (vista en synaptic) y el archivo que crea la entrada del icono para que se vea entre todas las aplicaciones:  

![](images/image_053.webp)  

para que vea su contenido ponga en la terminal así:  

    gedit /usr/share/applications/cnsetuputil.desktop

y aparecerá así:  

![](images/image_054.webp)  

allí le señalo dónde está el comentario y el ejecutable. Si quiere ponga en la terminal así:  

    /usr/bin/cnsetuputil

Bueno sólo es para esa clase de impresoras UFR II y UFRII LT nomás, de allí para ninguna otra más sirve (NO SIRVE PARA INSTALAR LA MÍA CANON MP250).  

Para que la utilidad de registrar ese tipo de impresoras funcione hay que instalar el siguiente paquete del PPA:  

    sudo apt install cndrvcups-ufr2-us

`  
`

`sólo instalando ese paquete:`

`  
`

`[![](images/image_055.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPySOJejMVMTkTg_8kYqsIo8jmt1hBR7sO_4QOtxTK7gyDBOhXI7cW_vcv5AQhGGrL80xpwmOxWAdJFdE0Osv4U0wlTd6j8-pxjmajqE68ycWE2GEfoM8wLjSY3Pl1Y2sTAYQcujy3biI/s1600/Selecci%25C3%25B3n_065.png)`

`  
`

funciona la aplicación al abrirla:

![](images/image_056.webp)

y allí seleccionar ese tipo de impresora (yo no tengo)

![](images/image_057.webp)

**Nota:** Estos paquetes "cndrvcups-utility y cndrvcups-common" en el [PPA](https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz) no está disponible para Disco 19.04 a esta fecha 11 de Diciembre del 2019, y no se si luego los añadan.

Dios les bendiga  

**Basado en:**  

**Cómo agregar repositorios PPA en Debian**  
<https://blog.desdelinux.net/como-agregar-repositorios-ppa-en-debian/>  

**CONSULTAS SOBRE LOS DRIVERS CANON:**  

CANON PIXMA MG3100 no se está ejecutando> Imprimir, Escanear, Fax> Usar Ubuntu> Foro> ubuntuusers.de  
<https://forum.ubuntuusers.de/topic/canon-pixma-mg3100-laeuft-nicht/>  
**Nota:** Aquí explican sobre libpng12-0 es necesario  

**Controladores para impresoras Canon IJ (ScanGear) para Gnu Linux | LiGNUx.com**  
<https://lignux.com/controladores-para-impresoras-canon-ij-scangear-para-gnu-linux/>  

**Installing Canon Pixma iP1600 in Linux Mint 19 - Linux Mint Forums**  
<https://forums.linuxmint.com/viewtopic.php?t=289888>  

**Suporte a impressoras e multifuncionais da Canon no Ubuntu e derivados**  
<https://www.edivaldobrito.com.br/suporte-a-impressoras-e-multifuncionais-da-canon/>  
