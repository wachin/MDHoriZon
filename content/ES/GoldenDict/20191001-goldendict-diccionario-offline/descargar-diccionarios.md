---
description: "Instala GoldenDict, el diccionario offline multiplataforma, cambia su interfaz al español y descarga diccionarios de Babylon, WordNet y StarDict."
tags:
  - goldendict
  - diccionario offline
  - babylon
  - wordnet
  - stardict
alternate: EN/GoldenDict/20191001-goldendict-diccionario-offline/goldendict-offline-dictionary-and-downloads
---
# GoldenDict el mejor Diccionario Off-Line Full para Linux, Windows y MAC OS + Descarga de Diccionarios

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/goldendict-el-mejor-diccionario-off.html

---

![](images/image_001.webp)

Cuando yo usaba en su mayoría Windows, usaba un programa que es un diccionario, muy bueno, se llama Babylon. Cuando entré a usar Ubuntu encontré a GoldenDict que para mi es el mejor en Linux. Es off-line, funcionan los diccionarios sin internet pues quedan instalados en el ordenador. 

**GoldenDict Offline Dictionary formats**  
Si quiere ver qué formatos de diccionarios soporta de clic en el siguiente link:  
<https://github.com/goldendict/goldendict/wiki/Supported-Dictionary-Formats>  

**Multiplataforma**  
GoldenDict es multiplataforma: Windows, MAC OS X, Linux:  

**Windows XP, 7, 10**  
Descargue el más actual  
<https://github.com/goldendict/goldendict/wiki/Early-Access-Builds-for-Windows>  

**MAC OS X**  
Descargue el más actual  
<https://github.com/goldendict/goldendict/wiki/Early-Access-Builds-for-Mac-OS-X>  

**LINUX:**  
Instale el programa poniendo en una terminal   

    sudo apt-get install goldendict

**Nota**: Este comando de arriba es para instalar en Debian y basados en el como: Ubuntu, Linux Mint, Deepin., etc. Y tambien se puede instalar en distribuciones que usan la administración de paquetes RPM como Fedora, Red Hat, OpenSUSE, CentOS, Scientific, etc pero allí son otros comandos de instalación que ustedes debe investigar.  

## GoldenDict-NG

GoldenDict Nueva Generación, lo están desarrollando en:

<https://github.com/xiaoyifang/goldendict-ng>

**Nota**: Alli también hay versiones para [otros sistemas operativos](https://xiaoyifang.github.io/goldendict-ng/install/)   

Descargué la AppImage y la probé en Linux Mint 21 Vanessa, pero se me cuelga muchas veces, me imagino que lo mejor será [compilarla](https://xiaoyifang.github.io/goldendict-ng/howto/build_from_source/), pero se necesita cmake 3.25 y Vanessa tiene 3.22 y no se puede, es que cuando es así depende también de en qué Sistema Operativo Linux el desarrollador creó el AppImage para que esta funcione bien, lo mas seguro es que por eso es que se cuelga porque fue compilada en un Sistema Operativo Linux más actualizado (**Nota**: Hice una entrada sobre la [compilación](https://facilitarelsoftwarelibre.blogspot.com/2023/10/tratando-de-compilar-goldendict-ng.html))  

## Poner en español la interfaz de GoldenDict

No se a ustedes pero acá el programa me aparece en Inglés, yo le doy clic en "Edit/Preferences"

![](images/image_002.webp)

y allí clic en "Interface language":

![](images/image_003.webp)

y allí busco mi lenguaje:

![](images/image_004.webp)   

clic en el botón "OK" y debo cerrar el programa de la siguiente manera:

![](images/image_005.webp)   

y volverlo a abrir  

Y aumente el tamaño de las fuentes si es que están demasiado pequeñas las letras para usted:  

![](images/image_006.webp)   

## Descargue los diccionarios siguientes, funcionan en Linux, Windows, MAC OSX

Antes de instalar los diccionarios, sea en el sistema operativo que esté usando, cree en un lugar que siempre sepa que estará allí, una carpeta con el nombre:  

Goldendict-Diccionarios

**Nota**: Si desea póngale otro nombre, con tal que sepa que esa es, no sea que sin querer la vaya a borrar.

en mi caso estoy usando Linux y la he creado dentro de una carpeta donde tengo programas:

![](images/image_007.webp)   

allí dentro la tengo (de ahí no hay que moverla, sea cual sea el lugar donde usted haya decidido tenerla):

![](images/image_008.webp)  

## Diccionarios de Babylon

En un ordenador con Windows descargue el programa Babylon:  

<https://www.babylon-software.com/>  

instalelo, e instale los diccionarios que usted necesite, 

![](images/image_009.webp)

luego descargue los diccionarios, ejemplo hay dos que vienen allí para instalar:

![](images/image_010.webp)

A esta fecha 2023 debe comprarlos para poderlos copiar en el formato bgl

![](images/image_011.webp)

porque allí como se ven en al imagen, sino se los compra, el programa los convierte a otro formato que no se puede usar (bdc)  

Cuando los haya comprado, copie los archivos de la carpeta donde el programa los guarda:

![](images/image_012.webp)

en la siguiente imagen estoy instalando uno y he podido poner encima la carpeta de la instalación para que vean:

![](images/image_013.webp)

y paselos a un pendrive (o si tienen dual boot pues con esto ya saben donde está la ubicación), y esos uselos en Linux con GoldenDict (copiandolos en el respectivo lugar). También recuerdo que antes la compañía tenía muchos diccionarios que los había puesto gratis en su pagina web, si alguno de ustedes tenga de esos bien los puede usar porque son gratis. Esto, o sino, puede buscar en la web, allí hay algunos, busque en Google:

"Diccionarios para GoldenDict"

### **Diccionarios Inglés - Español - Inglés | Universidad de Granada, España**

Entre en la siguiente dirección Web, Granada Universidad diccionarios para Babylon:  

<http://eubd1.ugr.es/babylonupdate.htm>

![](images/image_014.webp)   

al darle clic a ese botón aparece el siguiente enlace:

<https://www.ugr.es/~alozano/babylonupdate.htm>

**Nota**: Este enlace puede que en algún momento no funcione, pero siempre en la página principal búsquen dónde está el botón de descarga y lo encontrarán:

![](images/image_015.webp)

allí dele clic a uno de los enlaces y descargue los archivos bgl, ejemplo en la carpeta :  

Goldendict-Diccionarios  

**Nota**: Le aconsejo crear dentro una subcarpeta con el nombre "Granada" y allí guardarlo:

![](images/image_016.webp)

y luego haga lo mismo con el otro enlace.  

**Nota**: A este punto el diccionario todavía no puede verse en Goldendict, eso lo explico más abajo en "INSTALACIÓN DE DICCIONARIOS".

### Goldendict-WordNet

El siguiente paquete lo he cogido desde los paquetes de Ubuntu y lo he preparado para que lo puedan usar facilmente en Windows y MAC OSX y para eso lo he subido a mi cuenta en GitHub.  

Entre en el siguiente enlace:  

<https://github.com/wachin/goldendict-wornet_3.0-35>  

Nota: Allí está la información del archivo original que está en los paquetes de Ubuntu, puede leer si desea.  

y descargue dando clic en:

![](images/image_017.webp)

en este ejemplo yo estoy en Linux y voy a guardar el Zip en la carpeta donde tengo todos mis diccionarios y allí crearé una subcarpeta llamada "Wordnet" y allí lo guardaré:

![](images/image_018.webp)

ahora debo ir allí desde el administrador de archivos y descomprimirlo:

![](images/image_019.webp)

depende del sistema operativo que esté usando será la opción, con tal que lo extraiga, entonces aparecerá una carpeta (Si quiere el archivo original .zip lo puede borrar)  

## Stardict Diccionarios

Los siguientes tipos de diccionarios también se pueden usar en Goldendict. Entre en la siguiente página:  

<http://web.archive.org/web/20160616020540/http://abloz.com/huzheng/stardict-dic/dict.org/>  

en la siguiente imagen les señalo algunos interesantes:  

![](images/image_020.webp)

y

![](images/image_021.webp)   

son:  

- The Britannica Concise Encyclopedia  
- English Thesaurus (Diccionario de sinónimos)  

luego de descargarlos póngalos en la carpeta donde están todos sus diccionarios y descomprimirlos  

**Nota**: En la siguiente dirección: <http://download.huzheng.org/> hay muchos más diccionarios para StarDict que son compatibles con GoldenDict pero no está el español; si hay inglés y otros idiomas (la mayoría de los enlaces están bien, algunos pocos están caidos).  

### GoldenDict no funciona conjuntamente con Kate, Calligra Words, Kwrite, para capturar el texto en la "ventana emergente de búsqueda" - SOLUCIÓN

También vea la siguiente entrada si usa en Linux el editor de Textos Kate o Write o Caligra Words  

<https://facilitarelsoftwarelibre.blogspot.com/2020/01/goldendict-no-funciona-conjuntamente-con-kate.html>

## INSTALACIÓN DE DICCIONARIOS

En GoldenDict de clic en:  

**Editar/Diccionarios/**

![](images/image_022.webp)  

de clic en "Añadir" y busque la carpeta principal donde están los diccionarios y clic en

![](images/image_023.webp)

y marque "**Recursiva** " luego aplaste el botón "**Reescanear ahora** "

![](images/image_024.webp)

depende de la velocidad de procesamiento de su ordenador puede demorar poco o mucho) y clic en "Aplicar" y "Aceptar"  

**Nota**: Si luego añade otro diccionario (para añadir un diccionario sólo en la carpeta principal póngalo o cree una carpeta secundaria y allí peguelo) debe "Reescaner ahora" otra vez.  

**ORDENAR LOS DICCIONARIOS**  
Es muy util ordenarlos, mi caso yo uso Goldendict para traducir palabras del Inglés al Español y pongo primero a los de Babylon, pero usted puede ordenarlos como usted quiera:

![](images/image_025.webp)

alli clic en la pestaña "Diccionarios":

![](images/image_026.webp)   

y como ver en esa imagen de arriba estoy arrastrando el diccionario Ingles-Español de Babylon para ponerlo primero, y lo mismo con el otro. Y bueno me han quedado así:

![](images/image_027.webp)

Y al final "Aplicar" y "Aceptar".  

## ATAJOS DE TECLADO

Para buscar una palabra al vuelo la cual la estemos viendo ejemplo en LibreOffice, WPS Office Linux, Navegador Web y otros, de doble clic encima de la palabra para seleccionarla y:  

tenga aplastado **Ctrl**

y pulse: **C** + **C**

y suelte **Ctrl**

**Nota:** este es el atajo de teclado que viene por defecto   

**Probado en:**

LibreOffice

[WPS Office Linux la actualización 2023](https://facilitarelsoftwarelibre.blogspot.com/2023/11/wps-office-2019-version-11.1.0.11704-actualizacion-2023.html.html) (solo que solo hay para 64 bits):

![](images/image_028.webp)

**Nota:** Esta caputra de pantalla es de [Q4OS](https://facilitarelsoftwarelibre.blogspot.com/search/label/Q4OS).

- Para mostrar u ocultar la ventana principal  

Ctrl+F11+F11

**Cambiando los atajos de teclado**  

El atajo de teclado Ctrl + C + C no me funciona en Fluxbox, y puede que no funcione bien en algunos Sistemas Operativos, pero lo bueno es que se lo puede cambiar, esto está en:  

**Editar/Preferencias/Teclas de acceso rápido**  

para cambiarlo solo hay que dar clic en:

![](images/image_029.webp)

yo lo he dejado con:

Ctrl + Alt + C

pues ese atajo no está ocupado en Fluxbox.  

Y por ultimo les dejo un video que les he preparado:  

VideoTutorial:   

[Ver video en YouTube](https://www.youtube.com/watch?v=V-eAtKfUVtc)

Dios les bendiga  

**CONSULTAS:**  
**Good offline dictionaries for GoldenDict**  
<https://askubuntu.com/questions/631376/good-offline-dictionaries-for-goldendict>  

**English <> Spanish Dictionary (Granada University, Spain)**  
<http://eubd1.ugr.es/>

**GoldenDict | Dictionaries**  
<http://goldendict.org/dictionaries.php>
