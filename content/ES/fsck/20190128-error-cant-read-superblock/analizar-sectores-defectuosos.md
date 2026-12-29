---
description: "Cómo analizar con fsck un pendrive o disco duro con sectores defectuosos cuando aparece el error «can't read superblock» al montar una partición."
tags:
  - fsck
  - sectores defectuosos
  - particiones
  - disco duro
  - can't read superblock
alternate: EN/fsck/20190128-error-cant-read-superblock/cant-read-superblock-analyze-bad-sectors
---
# No puedo montar una partición: “can't read superblock” error message - Cómo analizar un pendrive o disco duro, sectores defectuosos

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/11/no-puedo-montar-una-particion-cant-read.html

---

[Ver video en YouTube](https://www.youtube.com/watch?v=RcXW3udj8Ew)

Si alguna vez ya no puede instalar Windows o Linux en su ordenador, no puede entrar en una partición, puede ser por algún error con las particiones, podría ser que se dañaron sectores  

Este turorial también podrá servir para el mensaje de error:  

“can't read superblock” error message  

Además este tutorial puede servir para analizar un Pendrive o Disco Duro Externo   

Los siguientes comandos debe de ponerlos en un pendrive para acceder a ellos desde un Live DVD:  

    **sudo -i
    fdisk -l

    Para saber el nombre de una partición siempre y cuando tenga una etiqueta:

    cfdisk /dev/nnn

    Para reparar una partición:

    fsck -y /dev/nnnn**

en mi caso yo usé Xubuntu:  

<https://xubuntu.org/download/>  

**Nota:** Si usted desde su linux puede entrar en su sistema operativo no es necesario usar un Live DVD  

Saludos a Juan Salazar por ayudar en encontrar esta solución

**CONSULTAS:**  

hard drive - Can't mount an IDE HDD - "can't read superblock" error message - Ask Ubuntu  
<https://askubuntu.com/questions/539880/cant-mount-an-ide-hdd-cant-read-superblock-error-message>  

9 commands to check hard disk partitions and disk space on Linux – BinaryTides  
<https://www.binarytides.com/linux-command-check-disk-partitions/>  

Comprobar y reparar sistemas de archivos con fsck - ochobitshacenunbyte  
<https://www.ochobitshacenunbyte.com/2015/04/29/comprobar-reparar-sistemas-archivos-fsck/>
