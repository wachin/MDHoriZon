---
description: "Install Wine on Linux Mint 21 Vanessa and enable the Open with Wine option in Nemo for .exe and .msi executables, plus .exe logos."
tags:
  - wine
  - linux mint
  - nemo
  - .exe files
  - context menu
alternate: ES/Wine/20231001-wine-en-linux-mint-21/abrir-con-wine-nemo
---
# How to install Wine on Linux Mint 21 Vanessa, and enable the right-click "Open With Wine" option in Nemo for .exe and .msi executables

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/10/como-instalar-wine-en-linux-mint-21.html

---

To install Wine, open the Software Manager and there it should appear:

![](images/image_001.webp)

sometimes, as in the image above, it appears there, but if not you can search for it with the magnifying glass by typing the word "wine"

click on it and install it:

![](images/image_002.webp)

the package to install is called:

wine-installer

## Enable the right-click Open with Wine option in Nemo for .exe executables

You only have to type in the terminal:

    sudo cp /usr/share/doc/wine/examples/wine.desktop /usr/share/applications/

**Explanation:**

sudo elevates the permissions to become superuser  
cp is to copy the wine.desktop file, which is the launcher for .exe and .msi  
/usr/share/doc/wine/examples/wine.desktop is the path of the .exe launcher file  
/usr/share/applications/ is the place where we will copy the file. If you want to see it once copied:  

![](images/image_003.webp)

after doing this it is not necessary to close and reopen Nemo, just right-click on any .exe executable and you will see:

![](images/image_004.webp)

If you are curious and want to know how I found this out, it is by looking in Synaptic (by the way, the Linux Mint Software Manager cannot be open at the same time as Synaptic) at the package:

wine

![](images/image_005.webp)

that file is the launcher for Windows executables for file managers; I do not know why they did not enable it by default in Linux Mint 21 Vanessa, but well, it is easy to do.

**Manual installation (optional)**

If you are an advanced Linux user and do not want to use the command line with the command I put above, you can do it with some file manager as superuser, for example, install pcmanfm and launch from the terminal

sudo pcmanfms /usr/share/doc/wine/examples/

and copy the file:

wine.desktop 

and paste it in the path:

/usr/share/applications/ 

but do that very carefully, do not delete any folder or file since you could damage the system. Also do not go browsing around there in the file manager as superuser, for example it once happened to me that I did something as superuser with Thunar and browsed through the images folder in HOME, but Thunar raised the permissions of some image preview files and then when using Thunar normally the new images I put in that folder were no longer visible

## Enable showing the logos of .exe applications

For that you only have to install

    sudo apt install exe-thumbnailer

God bless you   
