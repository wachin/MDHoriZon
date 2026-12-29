---
description: "How to extract WinRar .rar files (and .zip and others) in Debian and MX Linux with Dolphin using kde-servicemenu-extract-and-compress from apt."
tags:
  - dolphin
  - kde-servicemenu-extract-and-compress
  - rar files
  - mx linux
alternate: ES/Dolphin/20240601-extraer-rar-con-dolphin/kde-servicemenu
---
# How to extract a .rar file from WinRar (including .zip and others) on Debian, MX Linux with Dolphin and kde-servicemenu-extract-and-compress

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/no-puedo-extraer-un-archivo-rar-de-WinRar-en-Linux-Debian.html

---

There are some .rar files that cannot be extracted just like that with "Extract here" in file managers

**Note:** They can also be decompressed with the program [WinRar for Windows with Wine or PlayOnLinux](https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-instalar-winrar-en-debian-mx-linux.html) in case this method does not work, because some .zip .rar and other files can only be decompressed with WinRar.  

### kde-servicemenu-extract-and-compress on MX Linux

On MX Linux just enter:

    sudo apt install kde-servicemenu-extract-and-compress

this is a package from the MX Linux repositories and it is for Dolphin; once installed, the .rar file that I could not decompress can now be extracted like this:

![](images/image_001.webp)

and in this example of a multitrack audio file, decompressing the .rar file, I see that there are 6 tracks:

![](images/image_002.webp)

The following posts may be needed by someone who does not have Dolphin installed:

**Correctly install Dolphin (File Manager) on MX Linux, antiX based on Debian in non-KDE environments (maybe Ubuntu-based too)**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html>

### For Debian 

If you use Debian or some derivative, you will need to install the MX Linux repositories:

**How to add the MX Linux repository to Linux operating systems based on Debian 12, 11, 10**  
<https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

God bless you
