---
description: "Tutorial para configurar Double Commander como Total Commander: tamaños de carpetas, discos sin montar, atajos de teclado y fuentes."
tags:
  - double commander
  - total commander
  - administrador de archivos
  - atajos de teclado
  - linux
alternate: EN/Double-Commander/20181128-double-commander-como-total/configure-double-commander-like-total-commander
---
# Configurar el administrador de archivos Double Commander como Total Commander

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/configurar-el-administrador-de-archivos.html

---

**Editado 2025-05-21:** Antes de pasarme a linux yo usaba en Windows un programa que se llama [Total Commander](https://www.ghisler.com/)(de pago) como administrador de archivos y lo importante para mi era que aplastando el atajo de teclado:  

"Shift + Alt + Enter"  

me mostraba el tamaño de las carpetas y archivos, lo cual es muy util para mi para comparar el tamaño de las carpetas y los archivos que tengo en la Laptop, para borrar lo que esté de más, o archivos muy grandes que yo no sepa que están allí _(**Nota:** en la versión Double Commander 1.0.10 ya viene pre-configurado por defecto para que esto funcione como espero, es decir ya nomás hay que usarlo)_  

Y bueno este es el tutorial para dejar a Double Commander(**Gratis**) como el Total Commander (para Windows). Es de notar que para mi habría sido muy dificil pasarme a Linux (uso Ubuntu) sin este programa.  

# **Double Commander es Multiplataforma**

Hay para Linux (RPM packages "Fedora, openSUSE", DEB packages "Ubuntu, Debian, Mint etc.") y para Windows(allí también está una versión Portable) y para MAC OS X  

Escoja la descarga de acuerdo a su sistema operativo:  

<https://sourceforge.net/p/doublecmd/wiki/Download/>  

![](images/image_001.webp)  

**Para Linux**: Este programa debe de estar en el Centro de Software sea cual sea su tipo de Linux, allí búsquelo con el nombre "Double Commander" e instálelo.  

**Ultimas versiones.-** Pueden descargarlas desde allí, hay tres opciones de versiones:  

![](images/image_002.webp)  

si usted usa Ubuntu u otro Linux basado en Debian, mire mi guía para instalar [deb](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html)  

## Configurar Double Commander 0.8.4 para que quede como Total Commander

Después de instalado el programa muestra a las carpetas entre corchetes, si a usted no le gusta eso (como a mí):  

![](images/image_003.webp)  

## Double Commander sin corchetes (Opcional)  

haga esto, clic en:

**Configuración -- > Opciones**  

![](images/image_004.webp)  
desmcarcar: "Mostrar los nombres de carpetas entre corchetes"  

![](images/image_005.webp)  

**Nota:** Para la versión de DoubleCommander 0.9.1 la opción está más abajo y en una nueva sección:  

![](images/image_006.webp)  

y le quedará así:  

![](images/image_007.webp)  

### Ocultar automáticamente los discos sin montar

Esto es útil si tiene varias particiones  

Así mismo dando clic en "Configuración/Opciones" y clic en "Comportamiento"  

Marcar: "Ocultar automáticamente los discos sin montar"  

![](images/image_008.webp)  

### Ver tamaño de carpetas y archivos ordenados de mayor a menor o viceversa

Para poder mostrar ordenadas las carpetas con sus respectivos tamaños cuando usemos:  

Alt+Shift+Enter  

el cual muestra los tamaños de los archivos  

en versiones anteriores a la 1.0.11 **por defecto** está como muestra la siguiente imagen:  

![](images/image_009.webp)  

pero esa configuración no nos dejará ver ordenadas las carpetas y archivos, así que hay que ponerlo como está en la versión 1.0.10, **ponerlo así:**

**ordenar como archivos y mostrar primero**  

![](images/image_010.webp)  

clic Aplicar y Aceptar  

**Nota:** en la versión 0.9.1 en la traducción añaden la letra "los":  

![](images/image_011.webp)   

**Ejemplo**: Tengo unas carpetas que no se cuánto espacio ocupan, como verán en la siguiente imágen en la flecha que les pongo la carpeta no muestra tamaño:  

![](images/image_012.webp)  

Aplasto "Shift + Alt + Enter" y me muestra el tamaño de las carpetas ordenado de mayor a menor:  

![](images/image_013.webp)

También es muy útil dar clic en "Tamaño", como muestro en la siguiente imagen de abajo, clic en esa flecha:  

![](images/image_014.webp)  

para que las carpetas se ordenen de mayor a menor, y viceversa.  

**Problema en antiX 19 conShift + Alt + ENTER.-** Este sistema operativo usa por defecto IceWM y tiene muchos atajos de teclado que le han agregado y uno de ellos choca con Shift + Alt + ENTER, así que la solución es cambiar este atajo de teclado por otro, en Double Commander clic en:  

**Atajos** / **cm_CountDirContent** / **Shift+Alt+Enter**  

![](images/image_015.webp)  

y aparece así:  

![](images/image_016.webp)  

y queda así:  

![](images/image_017.webp)  

y en mi teclado del ordenador le he puesto el siguiente atajo de teclado:  

![](images/image_018.webp)  

**Ctrl + Alt + M**  

que no está repetido con otros atajos, y listo resuelto el problema que tenía:  

![](images/image_019.webp)  

Ustedes pueden usar otro atajo que se lo pueden inventar, y si está repetido allí les aparecerá un mensaje que les dirá que está repetido.

**También otro Ejemplo Ctrl + Win + M**

![](images/image_020.webp)

### **BUSCAR AL TECLEAR (BÚSQUEDA RÁPIDA)**

En las versiones nuevas como 0.8 y 0.9.1 y 1.0.11 ya no hay que hacer nada, viene bien pre-configurado por defecto así como lo muestra la siguiente imagen:  

![](images/image_021.webp)  

pero en versiones anteriores deben configurarlo así como está en la imágen de arriba para que al escribir una palabra que ustedes quieran buscar les aparezca  

### **Hacer más grandes los iconos de la barra de herramientas**

Si los iconos del programa se muestran muy chicos, de clic 1, y cambiar en 2 y 3 y aumentele un poquito, ver la siguiente imágen de la versión 0.8:  

![](images/image_022.webp)  

Es decir que lo que hará es en "Apariencia" cambiar "Tamaño de barra", "Tamaño de icono"  

Dar clic en **Aplicar**, **Aceptar**  

En la versión 0.9.1 ya está traducida esa parte al español:  

![](images/image_023.webp)  

**Cambiando la fuente tipográfica**  
Si no le gusta el tipo de letra (a mi no me gusta la que trae por defecto), y siga los pasos para seleccionar otra:  

![](images/image_024.webp)  

clic en Tipografías:  

![](images/image_025.webp)  

allí puede seleccionar la que esté instalada en su PC, allí dónde está el 1 usted la puede buscar por nombre(si conoce el nombre y si está instalada):  

![](images/image_026.webp)  

**Nota:** En "Estilo de fuente" dese cuanta bien que allí le he puesto en "Normal" para que no me quede cursiva u otro estilo (esto según mi gusto personal). También he notado que en ciertas fuentes se usa la palabra "Regular" lo cual quiere decir fuente "Normal" (bueno allí ustedes buscarán el estilo para sus gustos)  

ahora sí:  

![](images/image_027.webp)  

y luego si sólo le quieren cambiar el tamaño de la fuente clic en:  

![](images/image_028.webp)  

**Tipografía de la ruta del panel muy pequeña.-** La siguiente es la solución:  

![](images/image_029.webp)  

Dios les bendiga 
