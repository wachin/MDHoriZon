---
description: "Instala Wine en Linux Mint 21 Vanessa y habilita la opción Abrir con Wine en Nemo para ejecutables .exe y .msi, además de sus logos."
tags:
  - wine
  - linux mint
  - nemo
  - ejecutables .exe
  - menú contextual
alternate: EN/Wine/20231001-wine-en-linux-mint-21/install-wine-linux-mint-21-open-with-wine-nemo
---
# Cómo instalar Wine en Linux Mint 21 Vanessa, y habilitar clic derecho Abrir con Wine en Nemo para ejecutables .exe .msi

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-wine-en-linux-mint-21.html

---

Para instalar Wine abrir el Gestor de Software y allí deberá aparecer:

![](images/image_001.webp)

a veces como en la imagen de arriba aparece allí, pero sino se lo puede buscar en la lupa escribiendo la palabra "wine"

darle clic e instalarlo:

![](images/image_002.webp)

el paquete a instalar se llama:

wine-installer

## Habilitar clic derecho abrir con Wine en Nemo para ejecutables .exe

Solo debe de poner en la terminal:

    sudo cp /usr/share/doc/wine/examples/wine.desktop /usr/share/applications/

**Explicación:**

sudo eleva los permisos para hacerse super usuario  
cp para copiar archivo wine.desktop que es el lanzador de .exe .msi  
/usr/share/doc/wine/examples/wine.desktop es la ruta del archivo lanzador de .exe  
/usr/share/applications/ es el lugar donde copiaremos el archivo. Si desean verlo una vez copiado:  

![](images/image_003.webp)

despues de hacer hacer no es necesario cerrar y volver a abrir Nemo, solo dele clic derecho a algún ejecutable .exe y verá:

![](images/image_004.webp)

Si es curioso y desea saber cómo supe esto, pues es viendo en Synaptic (por cierto el Gestor de Software de Linux Mint no puede estar abierto al mismo tiempo que synaptic) el paquete:

wine

![](images/image_005.webp)

ese archivo es el lanzador para ejecutables de Windows para los administradores de archivos, que no se es por qué no lo habilitaron por defecto en Linux mint 21 Vanessa, pero bueno es fácil de hacerlo. 

**Instalación manual (opcional)**

Si usted es un usuario avanzado de Linux y no deseara usar la línea de comandos con el comando que le puse arriba, bien lo puede hacer con algún administrador de archivos como super usuario, por ejemplo, instale pcmanfm y lance desde la terminal

sudo pcmanfms /usr/share/doc/wine/examples/

y copie el archivo:

wine.desktop 

y peguelo en la ruta:

/usr/share/applications/ 

pero haga eso con mucho cuidado, no borre ninguna carpeta o archivo pues podría dañar el Sistema. También no ande navegando por allí en el administrador de archivos como súper usuario pues ejemplo una vez me pasó que yo hice algo como súper usuario con Thunar y anduve por la carpeta de imágenes de HOME pero Thunar elevó los permisos de unos archivos de vista previa de imágenes y luego al usar Thunar normalmente ya no se veían las imágenes nuevas que yo ponía en esa carpeta

## Habilitar la vista de los logos de las aplicaciones .exe

Para eso solo debe de instalar

    sudo apt install exe-thumbnailer

Dios les bendiga   
