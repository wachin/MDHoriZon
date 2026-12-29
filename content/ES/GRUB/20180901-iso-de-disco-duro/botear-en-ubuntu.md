---
description: "Cómo arrancar una ISO o Live DVD desde el disco duro en Ubuntu con grml-rescueboot y update-grub."
tags:
  - grub
  - arranque
  - iso
  - live dvd
  - ubuntu
alternate: EN/GRUB/20180901-iso-de-disco-duro/how-to-boot-an-iso-from-the-hard-drive-on-ubuntu
---
# Cómo botear una ISO (ejem. Live DVD) desde el Disco Duro en Ubuntu

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/09/como-botear-una-iso-ejem-live-dvd-desde.html

---

**Requerimientos:**  
-Debe tener instalado un Linux como Ubuntu, Debian, Linux Mint, Deepin Linux  

**Pasos:**  
**1.-** Instalar el siguiente programa en una terminal:  

    sudo apt install grml-rescueboot

**2.-** Ahora mueva o copie manualmente la ISO que usted quiere usar, debe moverla al siguiente directorio:  

/boot/grml/  

para esto puede usar el administrador de archivos que usted use pero lanzandolo desde la terminal como root. Le pondré ahora estos ejemplos, escoja uno de los que usted use:  

sudo nautilus  

sudo thunar  

sudo nemo  

sudo dolphin  

**Nota:** Sea cuidadoso al mover los archivos, cuidado borra alguna carpeta del sistema y vaya a dañar su sistema operativo  

**3.-** Actualizar el grub:  

    sudo update-grub

Nota: Repita los pasos 2 y 3 cuando sea necesario. No se olivde de borrar las ISO obsoletas  

**Pasos vistos en:**  

How do I boot an ISO file from my drive using grub2 on UEFI machines? - Ask Ubuntu  
<https://askubuntu.com/questions/1025656/how-do-i-boot-an-iso-file-from-my-drive-using-grub2-on-uefi-machines>  

![](images/image_001.webp)  
