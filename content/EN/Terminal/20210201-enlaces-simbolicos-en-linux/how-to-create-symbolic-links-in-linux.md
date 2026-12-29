---
description: "How to create symbolic links in Linux with ln -s: pointing to a text file or fixing the Ksnip launcher installed in /usr/local/bin."
tags:
  - symbolic links
  - linux
  - ln
  - terminal
  - ksnip
alternate: ES/Terminal/20210201-enlaces-simbolicos-en-linux/como-crear
---
# Symbolic Links in Linux - How to create

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/02/crear-enlace-simbolico-en-linux.html

---

## **EXAMPLE #1**

I have the following text file in the following path:  

/home/wachin/Dropbox/UbuntuManuales/Acceso-directo/Crear un acceso directo en linux.txt

/home/wachin/UbuntuManuales/Crear un acceso directo en linux.txt  

and I want to create a symbolic link to the following folder:  

/home/wachin/Documentos/  

**Solution**  

ln -s (Place where the target or link target physically exists) (Destination, name of the symbolic link to create)  

    ln -s "/home/wachin/UbuntuManuales/Crear un acceso directo en linux.txt" /home/wachin/Documentos/

## **EXAMPLE #2**

I am compiling Ksnip from source code and the application launcher executable is compiled into /usr/local/bin/ and not into /usr/bin/, so for that reason I must create a direct link there so that when creating a deb with that executable it can be launched.  

**Solution:**  

    sudo ln -s /usr/local/bin/ksnip /usr/bin/ksnip

**Note**: Not in all builds is the launcher created in /usr/local/bin/ksnip  

**SEEN IN:**  

wachin@Dell-Inspiron-1750:~$ ln --help  
