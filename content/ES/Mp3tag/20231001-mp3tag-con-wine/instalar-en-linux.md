---
description: "Instala Mp3tag en Linux con Wine y configura Foobar2000 como reproductor de audio para evitar que el programa se cuelgue."
tags:
  - mp3tag
  - wine
  - linux-mint
  - foobar2000
  - playonlinux
alternate: EN/Mp3tag/20231001-mp3tag-con-wine/install-mp3tag-on-linux-with-wine
---
# Cómo instalar Mp3tag en Linux con Wine

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-mp3tag-en-linux-con-wine.html

---

Mp3tag funciona muy bien en Linux con wine, lo puede instalar de las siguientes dos formas:

**- Con Wine.-** La versión de Wine que viene en los repositorios de su Distribución Linux, esta tiene la ventaja de que al dar clic derecho sobre un .exe aparece la opción para instalar con Wine (en MX Linux y Ubuntu debería aparecer pues ellos son bastantes cuidadosos en que todo funcione), pero como uno puede instalar muchos programas así, hay la posibilidad de que alguno de ellos pueda modificar algo en el registro y que eso pueda afectar a alguno de los programas haciendo que no funcione bien, o que no abra, es una rara posibilidad pero podría pasar, y eso para un programa de producción es impensable. Si ustedes lo instalan en Wine, sino tienen instalado nada más debería de funcionar (si tiene instalado algún otro programa no se)  

**- Con PlayOnLinux.-** el cual es una interfaz gráfica para Wine la cual puede instalar varias versiones de Wine, esta tiene la ventaja de que puede instalar aisladamente un programa o varios programas lo cual evitará la posibilidad de que al instalar alguna otra aplicación de Windows esa pueda modificar algo del registro de Windows y hacer que no funcione bien; en teoría eso no podría pasar pues está aislada. Otra ventaja es que se pueden instalar varias versiones de Wine y varias versiones del programa (incluso se pueden lanzar varias versiones del programa y tenerlas abiertas) y además como en Wine se puede emular algunas versiones de Windows pues las variables son más grandes y hay más posibilidades de hacer funcionar tal o cual programa de Windows, pero como ustedes pueden ver, al haber muchas más variables hay que aprender mucho más. Si lo desearan instalar con PlayOnLinux de clic [aquí](https://facilitarelsoftwarelibre.blogspot.com/2022/02/como-instalar-mp3tag-en-linux-en-playonlinux-con-wine.html).   

En este tutorial lo vamos a instalar con Wine.

## VIDEO

[Ver video en YouTube](https://www.youtube.com/watch?v=hSPF60SOkFg)

## IMPORTANTE (LEA POR FAVOR)   

Para esta instalación les explico hay que instalar un reproductor de Audio de Windows para que no se cuelgue mp3tag, esto pues cuando uno sin querer pueda dar doble clic rápido a algún nombre de un mp3 sin querer se puede abrir al reproductor de audio pero como no está instalado ninguno en Wine pues se colgaría

## DESCARGAS

Se requiere lo siguiente   

[mp3tag.de](http://mp3tag.de)

<https://www.mp3tag.de/download.html>

![](images/image_001.webp)

en la imagen de arriba les muestro que hay dos descargas, si ustedes usan un [Linux de 32 bit](https://facilitarelsoftwarelibre.blogspot.com/2020/01/los-ultimos-linux-32bits.html) descarguen el de 32 y si de 64 el x64. Nota: Esta captura de pantalla podría cambiar con el tiempo  

## Reproductor de Audio

Yo hago esta instalación con foobar2000 (se podría hacer con algún otro que funcione en Wine pero este es el que yo uso)  

**Foobar2000**

**<https://www.foobar2000.org/download>

![](images/image_002.webp)

en la imagen de arriba les muestro que hay dos descargas:  

**Latest stable version** = Ultima versión estable de 32 bit y de 64 bit

si ustedes usan un [Linux de 32 bit](https://facilitarelsoftwarelibre.blogspot.com/2020/01/los-ultimos-linux-32bits.html) descarguen el de 32 bit y si de 64 el 64 bit. 

**Nota**: Si no les gusta foobar2000 podrían intentar con:  

**Aimp**

<https://www.aimp.ru/?do=download>  

pero les aconsejo Foobar2000 porque es más ligero (y deberán adaptar este tutorial para Aimp)

**Nota:** Siempre use la misma arquitectura de ambos programas (Mp3tag y el reproductor de audio), es decir, si va a usar 32 bits los dos programas deben ser de 32 bits, y así mismo si de 64 bits.

**Probado en**

- Linux Mint 21 Vanessa 

## Instalación de Wine   

Si van a usar Wine, les recomiendo que lo instalen desde el centro de software de su distribución

Ejemplo:

### **En[Linux Mint 21](https://linuxmint.com/)**

instale Wine desde el centro de software:

![](images/image_003.webp)

**Nota**: Si no aparece así como en la imagen de arriba, allí hay una lupa en la que usted puede escribir el nombre wine   

además siga el siguiente tutorial:

**Cómo instalar Wine en Linux Mint 21 Vanessa, y habilitar clic derecho Abrir con Wine en Nemo para ejecutables .exe .msi**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-wine-en-linux-mint-21.html>  

que creo que les podría servir también para Ubuntu

#### Durante la instalación en Ubuntu es posible que aparezca esto (si es que este tutorial lo usan para Ubuntu):

![](images/image_004.webp)   

muévase con [teclas de dirección](https://es.wikipedia.org/wiki/Tecla_de_direcci%C3%B3n) y luego confirme con la [barra espaciadora](https://es.wikipedia.org/wiki/Barra_espaciadora) para que acepte la licencia y continúe:

![](images/image_005.webp)

### **Para instalar Wine en[MX Linux](https://mxlinux.org/)** o [antiX](https://antixlinux.com/)

instalarlo desde el centro de software:

![](images/image_006.webp)

esa imagen de arriba es de el lanzador de aplicaciones xfce4-appfinder pero igual así se verá el icono 

una vez abierto busque en:

**Misc - Wine**  

e instalelo:  

![](images/image_007.webp)

en la imagen de arriba a mi me aparece "Desinstalar" eso porque ya lo había instalado, a usted si usa MX Linux le aparecerá "Instalar", instálelo.

En alguna otra distribución Linux usted debe investigar cómo instalar Wine si es que no le funciona bien.   

### Configurando la resolución de Wine

De clic en:

de clic en Configurar Wine

![](images/image_008.webp)

**Nota**: En caso que no aparezca el menú de la configuración de wine, poner en la terminal:

    winecfg

una ve abierta la ventana

En la siguiente ventana de "**Configuración de Wine** " en la pestaña "**Gráficos** " ponga en "**Resolución 110"**:

![](images/image_009.webp)

**Aplicar y Aceptar  

Nota: Si más adelante cuando ya esté instalado y funcionando el programa, no le gusta el tamaño de las letras, si se puede cambiar a otra resolución, ejemplo: 100, 105, o 120   

ahora busque el instalador y dele clic derecho y abrir con Wine:

![](images/image_010.webp)

**Nota:** Si usted usa otro Linux badado en Debian o Ubuntu y no le aparece wine al darle clic derecho a un ejecutable .exe de Windows, vea el siguiente tutorial para que lo repare:

**No aparece en el administrador de archivos de Linux abrir ejecutable .exe con clic derecho en el menú contextual** <https://facilitarelsoftwarelibre.blogspot.com/2021/06/asociar-ejecutable-exe-de-windows-con-clic-derecho-de-administradores-de-archivos.html>

e instale mp3tag:

![](images/image_011.webp)

siguiente, siguiente:

![](images/image_012.webp)

siguiente, instalar, y al final cierre la ventana de fin de instalación  

## I**NSTALAR REPRODUCTOR DE AUDIO**

Darle clic derecho a Foobar2000:

![](images/image_013.webp)

e instalarlo:  

![](images/image_014.webp)

next, next, instalar:  

![](images/image_015.webp)

si desea lancelo:

![](images/image_016.webp)

pero después de probarlo cierrelo.   

Bien ahora abra mp3tag:

![](images/image_017.webp)

y abra algunos mp3

![](images/image_018.webp)

ahora bien yo les aconsejo que den clic en la raíz:

![](images/image_019.webp)

si dan clic en home allí:

![](images/image_020.webp)

dentro está una carpeta con su nombre de usuario, en mi caso es:

![](images/image_021.webp)

al entrar allí encuentro a todos mis archivos:

![](images/image_022.webp)

pero en mi caso tengo los archivos en otra partición (es necesario tener montada la partición para que aparezca, esto se hace dándole clic a la partición en el administrador de archivos que usted use), así que cierro esa ventana, repito el proceso y entro a media:

![](images/image_023.webp)

y allí en mi usuario y la carpeta:

![](images/image_024.webp)

en mi caso la siguiente carpeta es, y clic en Open:

![](images/image_025.webp)

y clic en "Abrir":

![](images/image_026.webp)

y se han cargado los mp3:

![](images/image_027.webp)

## Configurar mp3tag para que abra los archivos con Foobar2000

De clic en:

Archivo / Opciones ...

![](images/image_028.webp)

o en versiones anteriores la opción esta en:

Herramientas / Opciones

![](images/image_029.webp)

allí clic en:

Herramientas / Nueva

![](images/image_030.webp)

allí clic en la carpeta de la ruta:

![](images/image_031.webp)

luego clic en Mi PC:

![](images/image_032.webp)

y doble clic en C:  

![](images/image_033.webp)

y doble clic en:

**Program Files**

![](images/image_034.webp)

**Explicación.-** Como estoy en un Sistema Operativo de 64 bits llamado Linux Mint 21 Vanessa aparece así, pero si usted hizo esta instalación en un Sistema Operativo Linux de 32 bits como puede ser MX Linux 21 de 32 bits pues les aparecerá así:

![](images/image_035.webp)

sea como sea doble clic en:

**foobar2000**

![](images/image_036.webp)

Por cierto si se equivocan pueden regresar al directorio anterior con:   

![](images/image_037.webp)

y doble clic al ejecutable

**foobar2000.exe**

![](images/image_038.webp)

y se abrirá una ventanita:

![](images/image_039.webp)

y póngale así:  

Nombre: Foobar2000  
Parámetro: "%_path%"  
Marcar: para todos los archivos seleccionados

Lo siguiente es cómo se verá en un Sistema Operativo Linux de 64 bits como lo es [Linux Mint 21 Vanessa](https://linuxmint.com/edition.php?id=299):

![](images/image_040.webp)

y Aceptar y Marcar  

Utilizar al hacer doble clic el programa especial:

![](images/image_041.webp)

y elegir a:

Foobar2000

![](images/image_042.webp)

y **Aceptar**

**Nota:** Si se olvidó de darle clic a alguna de estas opciones puede volver al menú y editarlas y dejarlas así como le pido.   

Ahora si dele doble clic a cualquier archivo de sonido (digo esto porque eso es lo que hacía que se cuelgue Mp3tag en Linux en Wine, pues a veces sin querer uno le daba doble clic a uno de los nombres de algún audio):

![](images/image_043.webp)

y aquí una imagen mientras se reproduce en Foobar2000

![](images/image_044.webp)

Ah, por un caso se pregunten, no funciona el darle clic derecho a un mp3 dentro de mp3tag y abrir:

![](images/image_045.webp)

no se como se pueda hacer funcionar para que abra a Foobar2000, pero como estamos en Linux podemos usar aparte como reproductores a:

- Audacious
- Rhythmbox
- Clementine, etc  

## Cambiar el tamaño de las fuentes de las aplicaciones Mp3tag y Foobar2000

Se puede cambiar desde:

![](images/image_046.webp)

y allí cambiar los valores:

![](images/image_047.webp)

o puede ponerle ejemplo:

105 

u otros, usted puede probar  

Dios les bendiga  

## CONSULTAS   

Instalar e-Sword 12.2.0 en Linux con PlayOnLinux (wine 3.0.1)  
<https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html>

User-defined Tools - Howto / FAQ (Frequently Asked Questions) - Mp3tag Community  
<https://community.mp3tag.de/t/user-defined-tools/966/7>

Mac Audio Problem - Support - Mp3tag Community  
<https://community.mp3tag.de/t/mac-audio-problem/18350/7>

Mp3tag Help - Configuration > Tools  
<https://help.mp3tag.de/options_tools.html>

Wine  
<https://help.ubuntu.com/community/Wine>
