---
description: "Prueba de fuentes monoespaciadas que sí y que no se alinean en WPS Office Linux, con fuentes japonesas, chinas, Iosevka y otras de los repositorios."
tags:
  - wps office
  - fuentes monoespaciadas
  - fuentes tipográficas
  - linux
  - iosevka
alternate: EN/WPS-Office/20220501-fuentes-monoespaciadas-wps-office/monospaced-fonts-not-aligned-in-wps-office
---
# Fuentes monoespaciadas (mono fonts) en WPS Office no están alineadas

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/problema-con-las-fuentes-monoespaciadas.html

---

Si usted en algún momento quiera hacer por ejemplo un cancionero de acordes de guitarra y necesite usar fuentes del tipo mono pues hay un problema, no todas las fuentes funcionan

**Nota:** Espero que sepan [como instalar fuentes desde internet](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html) en Linux, pero núnca pongan fuentes en .fonts que también ya estén en el sistema operativo pues es muy posible que luego no les funcionen bien.   

**Nota 2:** Esta entrada forma parte de [WPS Office 2019 MUI en Linux ](https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html)  

**Nota 3:** Es posible que en algunas de las versiones de WPS Office Linux de 64 bits arreglen este problema, descargar versiones [aquí](Repositorio de descargar de versiones de WPS Office Linux en deb 64 bits - Contiene versiones anteriores).  

Si usted en algún momento quiera hacer por ejemplo un cancionero de acordes de guitarra y necesite usar fuentes del tipo mono pues hay un problema, no todas las fuentes funcionan

**Nota:** Espero que sepan [como instalar fuentes desde internet](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html) en Linux, pero núnca pongan fuentes en .fonts que también ya estén en el sistema operativo pues es muy posible que luego no les funcionen bien.  

**SimSun.-** que viene instalada en el WPS Office Linux mismo si funciona  

![](images/image_001.webp)

**Ubuntu mono.-** Del paquete 

fonts-ubuntu-console

si funciona:   

![](images/image_002.webp)

### Buscando en los repositorios fuentes japonesas

Me he dado cuenta gracias a Dios que de las fuentes japonesas algunas de ellas funcionan muy bien como monoespaciadas en WPS Office. Buscando en synaptic las palabras:

japanese font

![](images/image_003.webp)

instalé todas las que aparecían, y de ellas me han funcionado bien las siguientes:

**fonts-migmix.-** Que está en los repositorios con ese nombre mismo:

fonts-migmix  

son fuentes Japonesas, tienen Fuentes Mosnoespaciadas las que les indico en las flechas:  

![](images/image_004.webp)

estas MigMix font y sus fuentes monoespaciadas funcionan bien en WPS Office Linux:  

![](images/image_005.webp)

las que tienen la m son monoespaciadas

En la siguiente imagen describiendo cómo elegir las monoespaciadas:

![](images/image_006.webp)

y se ven muy bien:

![](images/image_007.webp)

también la variante Migu  

![](images/image_008.webp)

fde ellas en la siguiente imagen funciona a la perfección: 

Migu 2M

![](images/image_009.webp)

Deben tener soporte para latino para que aparecen bien las tildes.

#### fonts-hanazono

Japanese TrueType mincho font by KAGE system and FontForge

Vista en synatpic:

![](images/image_010.webp)

funcionan bien:   

HanaMinA

![](images/image_011.webp)

y:  

HanaMinB

es semejante.

#### fonts-horai-umefont

Japanese TrueType font, Ume-font

todas las siguientes funcionan bien:

Ume Gothic  
Ume Gothic C4  
Ume Gothic C5  
Ume Gothic O5  
Ume Gothic S4  
Ume Gothic S5  
UmePlus CL Gothyc

![](images/image_012.webp)

### Buscando en los repositorios fuentes chinas

Poniendo en synaptic las palabras:

chinese font 

me da como resultado:

![](images/image_013.webp)

y las voy a instalar:

![](images/image_014.webp)

pero como se ve en la imagen pesan bastante, se usarán 658 MB del disco una vez instaladas

Después de instaladas cierro WPS Office porque lo tenía abierto y lo abro otra vez para que reconozca las fuentes instaladas

Este va siendo el resultado:

#### fonts-cns11643-sung

Chinese TrueType font, TW-Sung

esta fuente no tiene soporte para latino, al escribir:

tw   

![](images/image_015.webp)

la que se llama:

TW-Sung   

![](images/image_016.webp)

Estuve probando otras y no funcionan, así que ya mejor las desinstalé.  

#### Buscando en los repositorios fuentes monoespaciadas  

#### Voy a instalar todas las fuentes monoespaciadas que haya en los repositorios y para eso buscaré las palabras:

#### fonts mono   

![](images/image_017.webp)

y después de instalarlas este es el resultado de las que funcionan:

#### fonts-monofur  

fuente para terminal con formas redondeadas:

![](images/image_018.webp)

#### fonts-agave

fuente de programación monoespaciada:   

![](images/image_019.webp)

fonts-terminus  

Fuente monoespaciada Terminus   

![](images/image_020.webp)

fonts-spleen  

Fuente monoespaciada para consolas y terminales:  

![](images/image_021.webp)

#### fonts-inconsolata

fuente monoespaciada para listados de códigos bonitos y para la terminal  

![](images/image_022.webp)

![](images/image_023.webp)

#### mplus-fonts

Esta se encuentra fuetra fuera de los repositorios en:

<https://mplus-fonts.osdn.jp/about.html>

![](images/image_024.webp)

redirige a:  
<https://mplus-fonts.osdn.jp/about-en2.html#download-1>  

![](images/image_025.webp)

redirige a:  
<https://osdn.net/projects/mplus-fonts/releases/62344>

allí descargar:   

![](images/image_026.webp)

**Nota:** Más arriba les explicaba [como instalar fuentes en Linux](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html)

Aquí vistas instaladas:

![](images/image_027.webp)

y en la siguiente imagen vistas en wps office 2019 Linux:  

![](images/image_028.webp)

las siguientes:

M+1m  
M+ 1mn  
M+ 2m  

son monoespaciadas y funcionan.

**Nota:** También esta fuente japonesa está en [github](https://github.com/fontmatrix/fontmatrix).

#### Iosevka

Según estuve traduciendo de la página web <https://typeof.net/Iosevka/> de la fuente dice:

![](images/image_029.webp)

"Iosevka es una familia tipográfica de código abierto:  

sans-serif  
slab-serif  
monospace  
quasi-proporcional  

diseñada para escribir código, usar en terminales y preparar documentos técnicos."  

Las variantes monoespaciadas son:

![](images/image_030.webp)

las podemos descargar desde:

<https://github.com/be5invis/Iosevka/releases>

a esta fecha 20220601 está la versión 15.4

![](images/image_031.webp)

pongo aquí el enlace (porque con el tiempo van poniendo más versiones):

<https://github.com/be5invis/Iosevka/releases/tag/v15.4.2>

para poderla usar en WPS Office Linux como monoespaciadas he probado por el momento el archivo:

[ttf-iosevka-15.4.2.zip](https://github.com/be5invis/Iosevka/releases/download/v15.4.2/ttf-iosevka-15.4.2.zip)

![](images/image_032.webp)

y aquí visto en WPS   

![](images/image_033.webp)

luego el archivo:  

[ttf-iosevka-slab-15.4.2.zip](https://github.com/be5invis/Iosevka/releases/download/v15.4.2/ttf-iosevka-slab-15.4.2.zip)

y visto en WPS:   

![](images/image_034.webp)

esas por el momento voy probando que funcionan bien en WPS Office como monoespaciadas  

#### Iosevka desde repositorio de antiX (descarga opcional)  

También se pueden instalar desde los paquetes deb de antiX para todos los Linux basados en Debian o Ubuntu **_(pero nunca tengan la misma fuente repetida, o sea o usan estas o las de github porque después les vaya a dar algún error de visualización)_**

Esta descarga la pongo porque las fuentes ocupan mucho menos espacio y por ejemplo se podrían usar en un celular que no tenga mucho espacio para usarlas con WPS Office la versión para Android (se crea una carpeta con el nombre "Font" se las pone allí y WPS Office las podrá usar)   

descargar desde:

<http://repo.antixlinux.com/stretch/pool/main/f/fonts-iosevka/>  

<http://repo.antixlinux.com/buster/pool/main/f/fonts-iosevka/>  

<http://repo.antixlinux.com/bullseye/pool/main/f/fonts-iosevka/>

![](images/image_035.webp)

Bueno según esto las fuentes orientales funcionarían, usteden pueden probar más, y fuera de los repositorios en japones o chino deberían haber más que funcionen, todo es probando.

### Fuentes monoespaciadas que no funcionan

De las que he probado de los repositorios y no funcionan son:

**Liberation mono.-** Del paquete fonts-liberation fonts-liberation2  

**IBM Plex mono.-** Del paquete fonts-ibm-plex

**Dejavu Sans Mono.-** Del paquete fonts-dejavu-core

**Noto Mono**, del paquete en los repositorios: fonts-noto-mono 

**Noto Sans Mono.-** no funciona, no se si el paquete se llama fonts-noto-mono  

Por questiones de tiempo no voy a poder escribir con más detalle, sino solo copiaré la descripción de Synaptic en la pestaña Comunes (todas ellas no funcionan, los nombres de ellas en WPS Office deben de ver en la pestaña "Archivos instalados" buscando el archivo.ttf como les he indicado muchas veces arriba en las imagenes):

fonts-proggy  
Monospaced bitmap programming font  

fonts-tlwg-mono  
Thai TlwgMono font (dependency package)  

fonts-hermit  
Monospace Hermit Font for programming  

fonts-mononoki  
font for programming and code review  

fonts-monoid  
open source coding font with bitmap-like sharpness (normal tracking)  

fonts-3270  
monospaced font based on IBM 3270 terminals  

fonts-cascadia-code  
monospaced font designed to enhance appearance of Windows Terminal  

fonts-league-mono  
monospace typeface inspired by other mono fonts  

fonts-jetbrains-mono  
free and open-source typeface for developers  

fonts-firacode  
Monospaced font with programming ligatures  

fonts-freefont-ttf  
Freefont Serif, Sans and Mono Truetype fonts  

fonts-fantasque-sans  
monospaced font variant for programmers

Bueno espero me escriban y me digan si han encontrado alguna fuente mono que funcione. Generalmente podrían funcionar las que son para programación o las orientales como las japonesas

**De las descargadas de internet y que no funcionan**

por el momento he probado:  

**Anka Coder** (externa a los repositorios) <https://code.google.com/archive/p/anka-coder-fonts/downloads> los archivos: AnkaCoder.1.100.zip AnkaCoderCondensed.1.100.zip AnkaCoderNarrow.1.100.zip

**microsoft/cascadia-code:** This is a fun, new monospaced font that includes programming ligatures and is designed to enhance the modern look and feel of the Windows Terminal.  
<https://github.com/microsoft/cascadia-code>   

Dios les bendiga   
