---
description: "Instalar ChordSmith en Linux para transponer canciones y convertir hojas de acordes entre ChordPro y el formato de dos líneas, con Java."
tags:
  - chordsmith
  - acordes de guitarra
  - chordpro
  - java
  - cancioneros
alternate: EN/ChordSmith/20230428-chordsmith-acordes-guitarra/install-chordsmith-to-edit-guitar-chords-on-linux
---
# Instalar ChordSmith para Editar Acordes de Guitarra y otros, en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/12/descargar-y-usar-chordsmith-en-linux.html

---

ChordSmith es un programa gratis que permite transponer partituras que contienen acordes y letras de una clave a cualquier otra. También puede editar y convertir formatos de hojas de canciones (incluidas tablaturas de armónica) entre el formato ChordPro (acordes entre corchetes alineados con la letra) y el formato de dos líneas (acordes encima de la letra). Puede encontrar muchas fuentes gratuitas de partituras de canciones en ambos formatos en Internet. 

**Características de ChordSmith:**

  * ChordSmith convertirá canciones entre diferentes sistemas de notación musical: nombres de letras (A a G), números de Nashville (1 a 7) y nombres de solfeo (Do, Re, Mi...).
  * ChordSmith también le permite crear cualquier número de listas de conjuntos con nombre. Cada lista de canciones puede tener cualquier número de canciones. Tiene una función de desplazamiento automático que desplaza la canción en la pantalla mientras la reproduces.
  * ChordSmith puede transponer la clave de cualquier canción al instante.
  * ChordSmith puede convertir por lotes cientos de canciones hacia o desde el formato ChordPro en segundos.
  * ChordSmith tiene potentes funciones de edición que le permiten mover acordes con un solo clic. También puedes copiar solo las líneas de acordes de un verso y pegarlas todas en otro verso con un solo clic.
  * ChordSmith viene con una aplicación personalizada de código abierto, Chord, que ChordSmith puede iniciar y que, entre muchas otras características, le permite ver e imprimir canciones y cancioneros con alta calidad y, opcionalmente, con símbolos de acordes de guitarra.
  * ChordSmith está escrito en el lenguaje de programación Java y se ejecutará en cualquier sistema operativo que tenga instalado Java 1.7 o superior. Se ejecuta en Microsoft Windows, Macintosh OS y Linux.

## Requisito

Requiere Java, este programa es multiplataforma, funciona en Windows, MAC OS X, y para basados en Debian y Ubuntu, instalar java así:

    sudo apt install default-jre

## Descarga:

<https://sourceforge.net/projects/chordsmith/files/>

![](images/image_001.webp)

Entren en la versión más actual y descarguen el:

zip

Por cierto la página web de ellos es:

<https://chordsmith.sourceforge.io/>

**Nota:** No usen el Installer (Java jar file) pues solo funciona en Windows pues allí si se integra quedando instalado, pero en Linux no crea el enlace al escritorio a las aplicaciones para que se lance el programa:

![](images/image_002.webp)

y se descargará el .zip

![](images/image_003.webp)

luego descomprímalo:   

![](images/image_004.webp)

y entrar en la carpeta 

## Para ejecutar

Debe marcar como ejecutable al archivo:

ChordSmith.jar

y dele clic derecho y clic en "**Propiedades** " 

![](images/image_005.webp)

y en la pestaña "**Permisos** " y marcar como **Ejecutable**

![](images/image_006.webp)

Es posible que en su distribución Linux se pueda dar clic derecho y abrir con Java, en MX Linux 21 si se puede:

![](images/image_007.webp)

pero sino, se lo puede lanzar abriendo una terminal abierta allí y poniendo el comando:

    java -jar ChordSmith.jar

de Enter y deberá de ejecutarse:

![](images/image_008.webp)

### Dónde están los archivos de configuración de ChordSmith

Los archivos de configuración de ChordSmith no están ocultos como muchos de los demás programas en Linux (que hay que verlos con Ctrl + H y entrar en .config o .local), están en su HOME:

![](images/image_009.webp)

A veces es necesario borrar los archivos de configuración de los programas cuando uno usa una nueva versión, pues pueden salir mensajes de error, pero se corrigen borrando los archivos de configuración.

### Cómo cargar una canción con acordes

Se puede cargar un archivo de texto arrastrándolo así:

![](images/image_010.webp)

y queda:

![](images/image_011.webp)

### Cómo subir o bajar de tonos a los acordes de una canción

En este ejemplo la canción está por G y deseo subirle 3 semi tonos para que quede por A#, esto lo hago así como en la siguiente imágen:

Dista... (elegir) - Trans...

![](images/image_012.webp)

y me queda así:

![](images/image_013.webp)

y dar clic en:

**Archivo - Guardar**

(o Ctrl + S)

para guardar los cambios

Dios les bendiga
