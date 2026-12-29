---
description: "Use tar to copy the files and directories listed in a .txt file such as install_manifest.txt to another folder, recreating the directory structure."
tags:
  - tar
  - command line
  - directory structure
  - copy files
  - inkscape
alternate: ES/Terminal/20210328-copiar-archivos-con-tar/conservar-estructura
---
# Copy a .txt list (e.g. install_manifest.txt) of files and directories preserving the directory structure and their respective files (using tar)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/copiar-lista-txt-de-archivos-y-directorios-con-tar.html

---

I have a file that contains the paths of many files in their respective directories:

![](images/image_001.webp)

in my case I have that file located here:

/home/wachin/build-from-source/inkscape-1.0.2_2021-01-15_e86c870879/build/  

and here is the list open:

![](images/image_002.webp)

there are folders and subfolders there, and what I want is to copy all the files that are there to another place but recreating the structure of all those directories/folders; to do that I will use the following:

tar cvf - -T filelist.txt | tar xvf - -C newdir

so I must change the paths for the ones I have; I have the previous one and the following one:

/home/wachin/build-from-source/Inkscape-1.0.2-extraido-su-contenido/

so I must put it like this:

    tar cvf - -T /home/wachin/build-from-source/inkscape-1.0.2_2021-01-15_e86c870879/build/install_manifest.txt | tar xvf - -C /home/wachin/build-from-source/Inkscape-1.0.2-extraido-su-contenido/

and here it is already recreated:

![](images/image_003.webp)

and in the following image I open the tree of folders there in the Dolphin file manager:

![](images/image_004.webp)

and I show you a little more so you can see that everything is rebuilt just as it was originally:

![](images/image_005.webp)

**REFERENCE**:

**command line - Copy a list of files preserving directory structure, without scripts - Super User**  
<https://superuser.com/a/668303>
