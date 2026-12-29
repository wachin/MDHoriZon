---
description: "How to delete .vbox files, .vbox-prev files and Logs folders inside subfolders with find and the terminal, to clean up VirtualBox configuration."
tags:
  - find
  - terminal
  - virtualbox
  - deleting files
  - command line
alternate: ES/Terminal/20210928-eliminar-archivos-y-directorios/dentro-de-subcarpetas
---
# How to delete certain files and directories in a folder that contains subfolders (directories)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/Borrar-ciertos-archivos-y-directorios-dentro-de-subdirectorios-usando-la-terminal.html

---

I wanted to delete certain files and a certain folder that were inside subfolders, in order to delete VirtualBox configuration files; if there were many virtual machines, there would be too many folders to do that manually, so the best thing is to use some commands I found.

The following are the instructions:  

### **Delete configuration files**

To delete all the configuration files that are inside the virtual machines' configuration folders (this folder is in the personal folder, also called HOME):

![](images/image_001.webp)

you can do it manually if you do not have many virtual machines, like this:

![](images/image_002.webp)

### Delete only the Virtual Machines' configuration files from the terminal

### You must be in a terminal inside the folder:

/VirtualBox VMs

you can go there in some file manager and click on open terminal here, for example with thunar:

![](images/image_003.webp)

see this post.

**Open terminal here with file managers: Nautilus, Dolphin, Caja, Nemo, Krusader, Double Commander, PCmanFM, Thunar**

<https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html>

or you can also get there like this:

**How to easily get to a specific directory using the terminal**

<https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-llegar-un-directorio-especifico.html>

to delete those configuration files (the virtual machines you have - .vdi files - will not be deleted) put in the terminal:

**Delete .vbox files**

To see all the .vbox files you are going to delete, put in the terminal (you can skip this step if you wish): 

    find . -name "*.vbox" -type f

example:

![](images/image_004.webp)

To delete all the .vbox files, put in the terminal:

    find . -name "*.vbox" -type f -delete

here is an image:

![](images/image_005.webp)

![](images/image_006.webp)

Delete .vbox-prev files  
To see all the .vbox-prev files you are going to delete:

    find . -name "*.vbox-prev" -type f

To delete all the .vbox-prev files:

    find . -name "*.vbox-prev" -type f -delete

Delete all the Logs folders

To see all the Logs folders you are going to delete, put in the terminal:

    find . -type d -iname 'Logs' -print

to delete all the Logs folders  

    find . -type d -iname 'Logs' -delete

**REFERENCE**  

**Use find command to delete unwanted directories**  
<https://www.cyberciti.biz/faq/delete-or-remove-a-directory-linux-command/>
