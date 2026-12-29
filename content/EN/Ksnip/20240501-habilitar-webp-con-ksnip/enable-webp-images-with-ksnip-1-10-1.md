---
description: "Install Ksnip 1.10.1 on MX Linux 21 or Debian and configure saving screenshots in webp format, plus previews in Thunar and Dolphin."
tags:
  - ksnip
  - webp
  - mx linux
  - thunar
  - dolphin
alternate: ES/Ksnip/20240501-habilitar-webp-con-ksnip/instalar-en-mx-debian
---
# Enable Google's webp image format by installing Ksnip 1.10.1 on MX Linux 21, 23 or Debian

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/habilitar-el-formato-de-imagenes-webp-en-ksnip.html

---

Google has developed the [webp](https://es.wikipedia.org/wiki/WebP) format, which is an image compression format better than jpg, to which they have also added support for transparency like png and the image takes up less space than the latter; but on MX Linux 21 based on Debian 11, when installing Ksnip you cannot save images in webp. These are the steps to enable the support

Install version 1.10.1 from the MX installer, since it is the version that has .webp enabled:

![](images/image_001.webp)  

and   

![](images/image_002.webp)  

Follow the steps in the following tutorial:

**How to install ksnip 1.10.1 on MX Linux 21 from Test Repo**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/01/como-instalar-ksnip-110-en-mx-linux-21.html>

then open Ksnip (if you had previously installed an earlier version and had it open, close it and open it again)

## Configure Ksnip to save images in webp by default

I tell you that I have configured Ksnip to save images by default in another folder, in "Pictures"; if that seems good to you, click on:

**Options > Settings > Saving**

and there in browse

![](images/image_003.webp)

there look for the folder where we want the images to be saved

besides, I have deleted the part that says:

ksnip

because it takes up a lot of space in the file name, it looks like this for me:

![](images/image_004.webp)

now, so that the program saves automatically in:

webp

we only have to delete png and type webp there

![](images/image_005.webp)

and accept

With this, the program will save every screenshot we take as webp; if we want to leave it as it was, we delete webp and type png, and likewise if you wanted the program to use another image format

### Preview of webp image files in Thunar

If you want Thunar to show the preview of webp files, see the following tutorial:

**How to enable preview for Google webp image files in Thunar on MX Linux 21**  
<https://facilitarelsoftwarelibre.blogspot.com/2024/05/como-habilitar-la-vista-previa-para-las-imagenes-webp.html>

### Preview of webp image files in Dolphin

Dolphin on Debian 12 already has viewing webp images enabled by default

![](images/image_006.webp)

God bless you

### REFERENCE

Which image-viewers in Linux support the `webp` image format?  
<https://askubuntu.com/questions/544254/which-image-viewers-in-linux-support-the-webp-image-format>
