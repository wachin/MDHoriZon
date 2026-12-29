---
description: "Recupera archivos borrados de micro SD, pendrive y disco duro externo con testdisk y photorec en Linux, con los pasos de PhotoRec y un caso fallido."
tags:
  - testdisk
  - photorec
  - recuperación de datos
  - micro sd
alternate: EN/TestDisk/20211128-recuperar-archivos-con-testdisk/recover-deleted-files-with-testdisk
---
# Como recuperar archivos borrados (imagenes, audios, vídeos, documentos, etc) de micro SD, Pendrive, Disco Duro Externo (particiones) con testdisk en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-recuperar-datos-archivos-imagenes.html

---

Sin querer borré todo lo que tenía en mi micro SD donde tenía muchos archivos míos, los pasos a seguir para recuperar los archivos son:

**Video**

[Ver video en YouTube](https://www.youtube.com/watch?v=KqOAwp_jbNA)

En caso que no esté sincronizado el audio con el video den clic aquí: 

**Como recuperar archivos borrados de micro SD, Pendrive, Disco Duro Externo con testdisk en Linux**  
<https://youtu.be/KqOAwp_jbNA>   

## TESTDISK

Para poder recuperar los archivos borrados de la partición borrada instalaremos el siguiente programa (si ya está instalado en su Linux omita este paso):  

    sudo apt-get install testdisk

Y para realizar la recuperación pondrémos ahora en la terminal:  

    sudo testdisk

después de haber seguido los pasos hay que poner:  

    sudo photorec

he hecho un video para entender mejor todo esto

y una de las partes más importantes es que estándo en una terminal hubicados donde está el archivo creado hay que poner así:

    sudo photorec image.dd

![](images/image_001.webp)

y seguir el procedimiento  

**CONSULTA**  

**partitioning - Can I recover my data after deleting the partition? - Ask Ubuntu**  

<https://askubuntu.com/questions/236038/can-i-recover-my-data-after-deleting-the-partition>   
<https://askubuntu.com/a/236058/145772>

![](images/image_002.webp)

## OTRO CASO DE INTENTO RECUPERACIÓN PERO NO FUNCIONÓ  

Lo siguiente fue algo que pasó sin querer, pues fue no solo formateado el pendrive, sino instalado un linux y luego actualizado, y ya allí no se pudo hacer nada para recuperar el contendido, pero igual estos son los pasos que seguí para tratar de recuperar los archivos del:

Pendrive SanDisk 16GB

Primero hay que poner el pendrive que sin querer borramos en el ordenador y crear una carpeta donde recuperar todo, yo la creé así:  

![](images/image_003.webp)

abrir una terminal allí:

![](images/image_004.webp)

poner el comando:

    sudo testdisk

y allí:

![](images/image_005.webp)

luego

![](images/image_006.webp)

se muestran las unidades disponibles:

![](images/image_007.webp)

elegir la correcta:

![](images/image_008.webp)

luego poner el tipo:

![](images/image_009.webp)

dar Enter, y luego en la opción por defecto "Analize" dar Enter

![](images/image_010.webp)

luego

![](images/image_011.webp)

luego:

![](images/image_012.webp)

luego

![](images/image_013.webp)

y proceso iniciado:

![](images/image_014.webp)

meaparece un mensaje:

![](images/image_015.webp)

pero me aparece lo siguiente, que las siguientes particiones no pueden ser recuperadas:

![](images/image_016.webp)

le doy Enter para continuar:

![](images/image_017.webp)

y luego:

![](images/image_018.webp)

pero en este caso al revisar la carpeta no había nada creado:

![](images/image_019.webp)

En este caso no funcionó  

Dios les bendiga  
