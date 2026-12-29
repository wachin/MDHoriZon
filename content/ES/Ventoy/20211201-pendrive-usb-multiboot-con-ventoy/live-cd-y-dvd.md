---
description: "Cómo crear un pendrive USB multiboot con Ventoy desde Linux para arrancar varios Live CD o DVD ISO, con descarga, advertencias y formateo."
tags:
  - ventoy
  - pendrive usb
  - multiboot
  - live cd
  - iso
alternate: EN/Ventoy/20211201-pendrive-usb-multiboot-con-ventoy/create-a-multiboot-usb-drive-with-ventoy-from-linux
---
# Creando un Pendrive USB Multiboot (Para bootear Live CD / DVD Linux) con Ventoy desde Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/12/creando-pendrive-usb-multiboot-con-ventoy-desde-linux.html

---

Crear un pendrive Multiboot con Ventoy tiene la ventana de que se crearán dos particiones, una escondida que uno no la podrá ver en la cual estarán todos los archivos que Ventoy necesita para botear (con esto evitamos borrarlos sin querer), y otra partición donde lo que uno tiene que hacer es copiar allí las ISO de cualquier sistema operativo que usted necesite para luego poder bootearlos   

**VIDEO:**

[Ver video en YouTube](https://www.youtube.com/watch?v=chaQXEH7PfA)

## Descargar Ventoy:

<https://github.com/ventoy/Ventoy/releases>

allí donde dice:

ventoy-x.x.xx-linux.tar.gz   

![](images/image_001.webp)

descargue y descomprima:

![](images/image_002.webp)

y entrar en la carpeta:

![](images/image_003.webp)

allí abrir una terminal aquí o copiar la ruta y poner cd y pegar la ruta, ejemplo:

![](images/image_004.webp)

y les pongo una imagen de otra versión donde les explico con una flecha cuál es el archivo script que ejecutaremos:

![](images/image_005.webp)

Sea como sea entrar en la terminal en esa ruta, y allí pegue este comando:

    sudo ./VentoyWeb.sh

y allí de ENTER y copie el número que le aparezca, ejemplo a mi aparece este:

![](images/image_006.webp)

y pegarlo en Firefox y dar Enter:  

![](images/image_007.webp)

## PELIGRO

Tenga en cuenta que si usted tenga más de dos pendrives puestos, o alguna SD Card se montarán también allí y hay la posibilidad de cometer un error y sin querer formatear la unidad con todo lo que allí tenga, por eso vea bien. En la siguiente imagen tengo una Tarjeta SD puesta:

![](images/image_008.webp)

el problema de las Tarjetas o memorias SD, o micro SD puestas en una SD es que nosotros podemos olvidarnos de que allí teníamos una puesta, por eso tenga cuidado siempre que usa este programa

Para actualizar las unidades que estén puestas en el ordenador o laptop:

![](images/image_009.webp)

**Nota**: En caso que usted ponga pendrives y los saque y que al actualizar no se muestren correctamente, cierre la ventana de Firefox y vuelva a repetir el proceso desde cero:

![](images/image_010.webp)

Pero en caso de que los haya borrado vea el siguiente tutorial:

**Como recuperar archivos borrados (imagenes, audios, vídeos, documentos, etc) de micro SD, Pendrive, Disco Duro Externo (particiones) con testdisk en Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-recuperar-datos-archivos-imagenes.html>  

el Dispositivo será formateado y todos los archivos se perderán, si tenía algo de importancia allí saque respaldo. En la siguiente imagen yo tengo correctamente seleccionado el pendrive que es:  

![](images/image_011.webp)

y se formateará

![](images/image_012.webp)

y ya está:

![](images/image_013.webp)

ahora el pendrive será montado con el nombre "Ventoy" y lo que usted debe de hacer es copiar las ISO de sus sistemas operativos a bootear allí:  

![](images/image_014.webp)

reiniciar el ordenador y elegir bootear desde el Pendrive (consultar en Google ese tema pues depende de su ordenador el que lo pueda hacer o no)

**Nota:** Las ISO no deben tener espacios vacíos en el nombre, ejemplo:

**Mal**:

Win7 32 bits.iso

**Bien:**

Win7-32-bits.iso

Si usted tenga una ISO con nombre con espacios vacios renómbre el archivo y pongale caracteres para que llene los espacios vacíos.  

## Basado en:

**Create A Bootable USB Drive By Simply Copying The ISO To The USB With Ventoy (Linux And Windows) - Linux Uprising Blog**  
<https://www.linuxuprising.com/2020/06/create-bootable-usb-drive-by-simply.html>  
