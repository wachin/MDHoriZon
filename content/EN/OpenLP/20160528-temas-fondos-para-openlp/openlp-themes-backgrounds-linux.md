---
description: "Themes (backgrounds) for OpenLP on Linux, packaged from Ubuntu wallpapers with XnViewMP and Gpick, plus tips for downloading more wallpapers."
tags:
  - openlp
  - themes
  - wallpapers
  - xnviewmp
  - gpick
alternate: ES/OpenLP/20160528-temas-fondos-para-openlp/linux
---
# Themes (backgrounds) for OpenLP for Linux (Mint, Ubuntu, Debian, Fedora, etc)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/04/temas-fondos-para-openlp-en-ubuntu.html

---

![](images/image_001.webp)  

When you install OpenLP it comes with few themes. That is why I packaged these themes (backgrounds) for OpenLP made with the wallpapers I found in the Ubuntu repositories (seen in Synaptic and by writing a download script)

## INSTALLATION

Type in a terminal:

    git clone https://github.com/wachin/OpenLP-Linux-Themes
    cd OpenLP-Linux-Themes
    cp -r OpenLP-Theme-edubuntu-wallpapers_15.02.1/*.* ~/.local/share/openlp/themes
    cp -r OpenLP-Theme-gnome-backgrounds_3.18.0/*.* ~/.local/share/openlp/themes
    cp -r OpenLP-Theme-kde-wallpapers_15.08.2/*.* ~/.local/share/openlp/themes
    echo "God Bless You"

**OpenLP theme (edubuntu-wallpapers_15.02.1)**  

![](images/image_002.webp)  

**OpenLP theme (gnome-backgrounds_3.18.0)**  

![](images/image_003.webp)  

**OpenLP theme (kde-wallpapers_15.08.2)**  

![](images/image_004.webp)  

## If you want to follow the development

Click on:

<https://github.com/wachin/OpenLP-Source-Themes>

there are more that I still have to make:

<https://github.com/wachin/OpenLP-Source-Themes/tree/main/Temas%20adaptados%20de%20wallpapers%20Ubuntu(a%201024x768px%20para%20usar%20en%20Source)(90MB)>

## How I made them

I used the [XnViewMP](http://www.xnview.com/en/xnviewmp/) program (it is cross-platform) to resize (it has a bulk converter) each image to the standard OpenLP uses: 1024x768. Then in OpenLP, with each image, I created a new theme ([you can also create your own](https://manual.openlp.org/themes.html#creating-new-themes))

For the colour combination I used the [Gpick](http://www.gpick.org/) program, taking the colour of each wallpaper and generating its complementary or triad or other colour to know what font colour I could use against the background (Note: in Gpick I used Color Whell: RYB v1). I also explain that depending on the image used I put the text at the top, in the middle or at the bottom. I also used font size 42, in bold, and borders on all of them.  

**License**  
The Copyright information is included below the theme download, there you will find [GPL](https://es.wikipedia.org/wiki/GNU_General_Public_License) (General Public Licence = Licencia Publica General), [GPL 3](https://es.wikipedia.org/wiki/GNU_General_Public_License#Versi.C3.B3n_3), [Creative Commons](https://es.wikipedia.org/wiki/Licencias_Creative_Commons), and other licenses. It also includes the download address of each deb package (since I extracted the images from there)

# Where can I download more wallpapers from the Linux world? (to continue with the development)

You can search on Google

Ubuntu wallpapers:

Put the following in Google:

backgrounds packages.ubuntu.com/

![](https://github.com/wachin/RisenPC-Fluxbox-ES/raw/main/vx_images/547226287889814.png)

also with the word wallpaper:

wallpaper archive.ubuntu.com

![](https://github.com/wachin/RisenPC-Fluxbox-ES/raw/main/vx_images/547226287889815.png)

from there I got two important links:

<http://archive.ubuntu.com/ubuntu/pool/universe/u/ubuntu-gnome-wallpapers/>

<http://archive.ubuntu.com/ubuntu/pool/main/u/ubuntu-wallpapers/>

also

Deepin Linux wallpapers

wallpapers community-packages.deepin.com/

![](https://github.com/wachin/RisenPC-Fluxbox-ES/raw/main/vx_images/547226287889816.png)

as of the date I write this tutorial I found this link there:

<https://community-packages.deepin.com/deepin/pool/main/d/deepin-wallpapers/>

also

Linux Mint wallpapers:

wallpapers packages.linuxmint.com

![](https://github.com/wachin/RisenPC-Fluxbox-ES/raw/main/vx_images/547226287889817.png)
