---
description: "Añade programas al inicio (arranque automático) en Q4OS desde el Centro de control, con archivos .desktop, xinput-gui y la ruta de knotes."
tags:
  - q4os
  - arranque automático
  - tde
  - xinput-gui
  - knotes
alternate: EN/Miscellaneous/20231101-programas-al-inicio-q4os/add-programs-to-startup-in-q4os
---
# Cómo añadir programas al inicio (arranque automático) en Q4OS

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-programas-al-inicio-en-q4os.html

---

He instalado Q4OS la versión 4 Gemini (para probarlo):

<https://sourceforge.net/projects/q4os/files/oldstable/>

y deseo añadir aplicaciones que se ejecuten cuando se abre el sistema operativo, estos son los pasos:

Clic inicio - Centro de control

![](images/image_001.webp)

allí clic en:

clic en Componentes de TDE

![](images/image_002.webp)

y allí clic en:

Arranque automático

![](images/image_003.webp)

luego clic en:

Añadir

![](images/image_004.webp)

y yo en la siguiente imagen añadiendo a Chromium:

![](images/image_005.webp)

como ven:

![](images/image_006.webp)

si doy clic se añadirá, esto porque a lo que le he dado clic es a un archivo .desktop que ya tiene todo configurado, por eso no hay nada más que hacer

## Añadiendo un programa que no tiene .desktop al inicio (ejemplo xinput-gui)

Todos los programas que tienen archivos .desktop para ser lanzados en el sistema tienen sus archivos en:

/usr/share/applications/

pero a veces hay aplicaciones que no tienen, ejemplo xinput-gui:

**Cómo configurar la velocidad del cursor para dispositivos externos o para Gestores de Ventanas x11 en Linux con xinput-gui**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/07/no-funciona-la-velocidad-del-cursor-al.html>

como yo se cual es la ruta donde está el programa lanzador, en este caso:

/usr/local/bin/xinput-gui

toda esa linea debo añadirla en el paso anterior, solo deberé de copiarla y pegarla allí:

![](images/image_007.webp)

a esta aplicación yo le voy a escribir más datos pues no los tiene (no los tienen porque no tiene un archivo .desktop), doy clic en la pestaña:

Aplicación

![](images/image_008.webp)

y la dejo así:

Nombre: xinput-gui

Descripción: Una GUI simple para la herramienta Xinput de Xorg

Comentario: xinput le permite editar propiedades de dispositivos como teclados, ratones y paneles táctiles

Orden: /usr/local/bin/xinput-gui

![](images/image_009.webp)

y por todo he agregado las siguientes:

![](images/image_010.webp)

## Problema con knotes-trinity

Si bien se puede añadir desde el menú:

Aplicaciones - Accesorios - Utilidades - Escritorio - Knotes

![](images/image_011.webp)

no funciona, se crea la entrada así:

![](images/image_012.webp)

Para saber toda la ruta, abrimos synaptic, y buscamos

Knotes

![](images/image_013.webp)

copio la ruta, la cual es esta:

/opt/trinity/bin/knotes

y la pego:

![](images/image_014.webp)

y así tengo la ruta de lanzamiento de KNotes corregida

doy clic en **Aplicar** y **Aceptar,** y ahora si cuando inicie otra vez el sistema se abrirá correctamente

Todas estas se ejecutarán al inicio

**Nota:** Es posible que la versión más actual <https://sourceforge.net/projects/q4os/files/> esté mejor que esta. Es más ligero que KDE, ejemplo Knotes usa menos dependencias y así ese es el punto de vista de los desarrolladores

Dios les bendiga
