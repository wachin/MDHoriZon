---
description: "Guía para instalar Java (OpenJDK) desde la terminal o Synaptic en Ubuntu y otras distribuciones Linux, y para ejecutar archivos .jar."
tags:
  - java
  - openjdk
  - synaptic
  - ubuntu
  - archivos jar
alternate: EN/Java/20180728-java-openjdk-en-linux/install-java-openjdk-on-linux
---
# Cómo instalar Java (OpenJDK) en Linux Ubuntu, Linux Mint, Debian, MX Linux, etc (32 o 64 bits)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/como-instalar-java-openjdk-en-linux.html

---

_**Java para Ubuntu u otros linux basados en este o en Debian**_  

**__1era. Opción desde la Terminal.- _Instalar OpenJDK __ que es el Java que viene en los repositorios  

Ponga en la terminal:  

    sudo apt install default-jre

Esto instalará la ultima versión de OpenJDK:  

![](images/image_001.webp)  

**Nota:** Puede que java ya esté instalado en su sistema operativo linux si usted haya instalado en Ubuntu el paquete "libreoffice" u otro programa que use Java  

Para saber si está instalado Java ponga en la terminal:  

    java -version

si aparece así es que no está instalado:  

![](images/image_002.webp)  

y si aparece así es que está instalado:  

![](images/image_003.webp)  

**Nota:** En una versión de Linux llamada [antiX](https://antixlinux.com/) el paquete libreoffice no instala automáticamente a Java. Pero hay otro programa que si lo instalar ejemplo una aplicación de libreoffice que usa java que se llama  

> libreoffice-report-builder 

y es posible que haya alguna otra aplicación que haya instalado Java.  

**2da. Opción usando Synaptic (modo gráfico)**  
Si no tiene instalado synaptic instalelo así:  

    sudo apt install synaptic

ábralo, búsque:  

default-jre  

![](images/image_004.webp)  

e instalelo.  

Yo ya lo tengo instalado:  

![](images/image_005.webp)  

**Nota:** Por un caso, no se pueden instalar aplicaciones al mismo tiempo en synaptic y en la terminal, es en uno o en el otro.

### Otras versiones de OpenJDK

Allí en Synaptic buscar:

openjdk  

es posible que haya otras opciones, o es posible que no haya.

### También vea las siguientes entradas:

**Cómo integrar Java OpenJDK con clic derecho en los administradores de archivos** <https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-integrar-java-openjdk-con-clic-derecho-en-los-administradores-de-archivos.html>

![](images/image_006.webp)

**MODO DE USO**  
En ambos casos Java debería haber quedado integrado a sus sistema operativo y si usted tiene algún programa .jar lo puede ejecutar dándole clic derecho, pero asegúrese que el archivo .jar esté marcardo como ejecutable, para poderlo ejecutar  

Dele clic derecho encima como muestra la siguiente figura:  

![](images/image_007.webp)  

Si gusta puede ver el siguiente tutorial de un ejemplo del programa [Yed](https://facilitarelsoftwarelibre.blogspot.com/2018/08/diagrama-de-flujo-de-computacion.html).  

Bueno sigamos con el tutorial. después que lo ha marcado como ejecutable, haga como en la imagen de abajo, dele clic derecho y abrir con Java:  

![](images/image_008.webp)  

**En mi Sistema Operativo Linux Xubuntu 18.04 de 32 bits yo tengo instalada tres versiones de Java, dos OpenJDK la versión 8 y 11 y una de[ORACLE](https://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html) _(casi nadie creo necesitará instalar esta versión, pero hay algunos poquísimos programas que si la necesitan)_, así que puedo abrir con cualquiera de ellas el archivo .jar  

Pero eso es en Ubuntu en las versiones estables que son a esta fecha la 16.04 y 18.04, pero puesto que en otras versiones de Linux es posible que al dar clic derecho y abrir con Java no aparezca, también se puede así:  

**Ejecutar programas .jar desde la terminal**  
Para esto, llegue en una terminal al directorio donde está la aplicación .jar Pero si no sabe cómo navegar en la terminal hasta un determinado directorio vea este [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-llegar-un-directorio-especifico.html).  

Una vez que esté en la terminal en el lugar donde está el archivo .jar, ponga, ejemplo para la aplicación [yed](https://facilitarelsoftwarelibre.blogspot.com/2018/08/diagrama-de-flujo-de-computacion.html) así:  

java -jar yed.jar  

![](images/image_009.webp)  

y se abrirá:  

![](images/image_010.webp)  

También puede ver otro ejemplo de cómo lanzar una aplicación java desde la terminal:  

**Corregir, mejorar fotos o imagenes borrosas con Unshake (gratis en Linux Ubuntu, Windows, MAC O.S.)**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/08/corregir-fotos-borrosas-con-unshake.html>  

Dios les bendiga
