---
description: "How to extract Windows .exe executables on Linux with UniExtract inside PlayOnLinux or Wine, including the steps to install and use it."
tags:
  - uniextract
  - wine
  - playonlinux
  - exe files
  - extraction
alternate: ES/UniExtract/20240701-extraer-exe-con-uniextract/playonlinux-o-wine
---
# Extracting Windows .exe executables on Linux with UniExtract in PlayOnLinux or Wine

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/extrayendo-ejecutables-de-windows-exe-conuniextract-en-linux-en-playonlinux-o-wine.html

---

This program can be opened using PlayOnLinux or Wine (look up how to install them on your Linux distribution)

**Download UniExtract from:**

<https://github.com/Bioruebe/UniExtract2/releases/tag/v2.0.0-rc.3>

![](images/image_001.webp)

Then uncompress the file

### Open with PlayOnLinux

You must have some application installed and do the following:

in PlayOnLinux click on the installed application, e.g. [e-Sword](https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html) and then on the Wrench

![](images/image_002.webp)

and choose the virtual drive of the application and then the application and then click on:

Run a .exe file in this virtual drive

![](images/image_003.webp)

and there look for the file:

UniExtract.exe

![](images/image_004.webp)

and click on Open:

![](images/image_005.webp)

and choose the destination **Folder** and click on **OK**

and the executable will be extracted into a folder next to the executable you extract

### For Wine

For Wine it is easier; if you want, in a terminal type:

wine

leave a space and drag the file there:

UniExtract.exe

![](images/image_006.webp)

in my case it looks like this:

![](images/image_007.webp)

or if Wine is well integrated in your Linux operating system, just right-click and open with wine

God bless you
