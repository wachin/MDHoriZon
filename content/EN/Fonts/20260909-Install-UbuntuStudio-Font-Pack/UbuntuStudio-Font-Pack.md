---
description: "This tutorial is for Linux operating systems based on deb packaging such as Debian, MX Linux, Ubuntu, Mint, etc, etc, but it could also be adapted to…"
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/Fuentes/20260909-Instalar-Pack-de-Fuentes-de-UbuntuStudio/UbuntuStudio-PAck-de-Fuentes
---
# UbuntuStudio Font Pack

![](images/Portada.webp)

This tutorial is for Linux operating systems based on deb packaging such as Debian, MX Linux, Ubuntu, Mint, etc, etc, but it could also be adapted to those using RPM packaging

This tutorial was made from the package list that was in UbuntuStudio 20.04 but as of 2026 it no longer exists, only new versions at:

[https://packages.ubuntu.com/ubuntustudio-fonts](https://packages.ubuntu.com/ubuntustudio-fonts)

## INSTALLATION

Update your repositories:

```bash
sudo apt update && sudo apt upgrade
```

Copy all these lines at once, put them in a terminal, and press ENTER:

```bash
sudo apt install cm-super-x11 fonts-adf-* \
fonts-alee fonts-ancient-scripts fonts-atarismall \
fonts-beteckna fonts-bpg-georgian fonts-breip fonts-dejavu-extra \
fonts-dkg-handwriting fonts-dustin fonts-ecolier-court \
fonts-ecolier-lignes-court fonts-essays1743 \
fonts-georgewilliams fonts-goudybookletter fonts-inconsolata \
fonts-isabella fonts-jsmath fonts-junicode fonts-jura fonts-larabie-deco \
fonts-larabie-straight fonts-larabie-uncommon \
fonts-linex fonts-linuxlibertine fonts-lyx fonts-manchufont \
fonts-noto-hinted fonts-noto-mono fonts-ocr-a fonts-oflb-euterpe \
fonts-okolaks fonts-opensymbol fonts-radisnoir fonts-sil-andika \
fonts-sil-charis fonts-sil-doulos fonts-sil-gentium \
fonts-sil-gentium-basic fonts-tiresias fonts-tomsontalks \
fonts-tuffy fonts-ubuntu-title gsfonts gsfonts-other \
lmodern t1-cyrillic t1-oldslavic t1-teams t1-xfree86-nonfree \
ttf-bitstream-vera ttf-engadget ttf-sjfonts \
ttf-staypuft ttf-summersby ttf-xfree86-nonfree \
ttf-xfree86-nonfree-syriac xfonts-scalable
```

that is quite a lot of fonts, about 350 MB or more of space will be installed (you will be asked for your password):


And that's it, the fonts from the ubuntustudio-fonts package will be installed. I should explain, it is not that the fonts are from UbuntuStudio, they are simply a compilation that they have made

### Uninstall

Do not uninstall the following fonts because they could uninstall LibreOffice:

```
fonts-opensymbol fonts-linuxlibertine fonts-ubuntu-title  
fonts-sil-gentium-basic fonts-inconsolata fonts-noto-mono  
ttf-bitstream-vera  
```

for that reason I remove them from the uninstall list. To uninstall, put in the terminal:

```bash
sudo apt remove cm-super-x11 fonts-adf-* \
fonts-alee fonts-ancient-scripts fonts-atarismall \
fonts-beteckna fonts-bpg-georgian fonts-breip fonts-dejavu-extra \
fonts-dkg-handwriting fonts-dustin fonts-ecolier-court \
fonts-ecolier-lignes-court fonts-essays1743 \
fonts-georgewilliams fonts-goudybookletter \
fonts-isabella fonts-jsmath fonts-junicode fonts-jura fonts-larabie-deco \
fonts-larabie-straight fonts-larabie-uncommon \
fonts-linex fonts-lyx fonts-manchufont \
fonts-noto-hinted fonts-ocr-a fonts-oflb-euterpe \
fonts-okolaks fonts-radisnoir fonts-sil-andika \
fonts-sil-charis fonts-sil-doulos fonts-sil-gentium \
fonts-tiresias fonts-tomsontalks \
fonts-tuffy gsfonts gsfonts-other \
lmodern t1-cyrillic t1-oldslavic t1-teams t1-xfree86-nonfree \
ttf-engadget ttf-sjfonts \
ttf-staypuft ttf-summersby ttf-xfree86-nonfree \
ttf-xfree86-nonfree-syriac xfonts-scalable
```

## Download all the `.deb` packages to install them offline (optional)

If you want to save a copy of all the `.deb` packages to install them later on another machine or create a backup, you can download them without installing them.

This is useful when:

* You want to install the same fonts on several machines without downloading them again.
* You are going to reinstall the operating system and want to keep the packages.
* You need to install the fonts on a machine without an Internet connection.

### Install the necessary tool

First install **apt-rdepends**, which lets you automatically get all the dependencies of a package:

```bash
sudo apt install apt-rdepends
```

### Create a folder for the downloads

```bash
mkdir UbuntuStudio-Fonts-DEBs
cd UbuntuStudio-Fonts-DEBs
```

### Download all the packages

Run the following script:

```bash
ADF_PACKAGES=$(apt-cache pkgnames | grep '^fonts-adf-' | tr '\n' ' ')

for pkg in $(apt-rdepends \
cm-super-x11 $ADF_PACKAGES \
fonts-alee fonts-ancient-scripts fonts-atarismall \
fonts-beteckna fonts-bpg-georgian fonts-breip fonts-dejavu-extra \
fonts-dkg-handwriting fonts-dustin fonts-ecolier-court \
fonts-ecolier-lignes-court fonts-essays1743 \
fonts-georgewilliams fonts-goudybookletter fonts-inconsolata \
fonts-isabella fonts-jsmath fonts-junicode fonts-jura fonts-larabie-deco \
fonts-larabie-straight fonts-larabie-uncommon \
fonts-linex fonts-linuxlibertine fonts-lyx fonts-manchufont \
fonts-noto-hinted fonts-noto-mono fonts-ocr-a fonts-oflb-euterpe \
fonts-okolaks fonts-opensymbol fonts-radisnoir fonts-sil-andika \
fonts-sil-charis fonts-sil-doulos fonts-sil-gentium \
fonts-sil-gentium-basic fonts-tiresias fonts-tomsontalks \
fonts-tuffy fonts-ubuntu-title gsfonts gsfonts-other \
lmodern t1-cyrillic t1-oldslavic t1-teams t1-xfree86-nonfree \
ttf-bitstream-vera ttf-engadget ttf-sjfonts \
ttf-staypuft ttf-summersby ttf-xfree86-nonfree \
ttf-xfree86-nonfree-syriac xfonts-scalable 2>/dev/null \
| grep -v '^ ' \
| sort -u); do
    apt download "$pkg"
done
```

When finished you will have all the `.deb` files downloaded inside the folder:

```
UbuntuStudio-Fonts-DEBs
```

### Why isn't `fonts-adf-*` used?

In the installation command of this tutorial the following is used:

```bash
fonts-adf-*
```

because **APT does understand that wildcard** when installing packages.

However, **`apt-rdepends` does not interpret wildcards**, so if you write:

```bash
apt-rdepends fonts-adf-*
```

it will not find all the packages and the script will not work correctly.

For that reason, before running `apt-rdepends`, the complete list of `fonts-adf-*` packages available in the repositories is obtained automatically with:

```bash
apt-cache pkgnames | grep '^fonts-adf-'
```

That way the script works correctly even if in the future Debian adds or removes one of those packages, without needing to modify the code.

### Later installation

When you want to install the downloaded packages on another machine, simply copy the folder and run:

```bash
sudo dpkg -i *.deb
```

If any dependency is left pending, you can resolve it with:

```bash
sudo apt install -f
```

In this way you will have a local copy of all the fonts and their dependencies, ready to use even without an Internet connection.


### Note: at some point some of these fonts may be removed

On July 1, 2026 I was reviewing this list on MX Linux 23, which is based on Debian 12 bullseye, and it gave an error because some fonts were not in the repository, which means they were removed for some reason, and I had to remove them.

I removed the following fonts:

fonts-f500

because it caused problems in WPS Office (a message appeared saying it was not installed)

and the following because they were not in Debian 12:

ttf-aenigma 
ttf-unifont 


### **If you are curious and want to know how I got the list**

I downloaded the UbuntuStudio Fonts package from:

[https://packages.ubuntu.com/focal/ubuntustudio-fonts](https://packages.ubuntu.com/focal/ubuntustudio-fonts)

and then I unzipped it and went to the following path:

ubuntustudio-fonts_0.210_amd64

there I unzipped the package:

control.tar.xz

and only this remained:

control

I opened that control file with a text editor and there it says this:

```
> Package: ubuntustudio-fonts  
> Source: ubuntustudio-meta  
> Version: 0.210  
> Architecture: amd64  
> Maintainer: Ubuntu Studio Developers <ubuntu-studio-devel@lists.ubuntu.com>  
> Installed-Size: 32  
> Recommends: cm-super-x11, fonts-adf-accanthis, fonts-adf-baskervald, fonts-adf-berenis, fonts-adf-gillius, fonts-adf-ikarius, fonts-adf-irianis, fonts-adf-libris, fonts-adf-mekanus, fonts-adf-oldania, fonts-adf-romande, fonts-adf-switzera, fonts-adf-tribun, fonts-adf-universalis, fonts-adf-verana, fonts-alee, fonts-ancient-scripts, fonts-atarismall, fonts-beteckna, fonts-bpg-georgian, fonts-breip, fonts-dejavu-extra, fonts-dkg-handwriting, fonts-dustin, fonts-ecolier-court, fonts-ecolier-lignes-court, fonts-essays1743, fonts-f500, fonts-georgewilliams, fonts-goudybookletter, fonts-inconsolata, fonts-isabella, fonts-jsmath, fonts-junicode, fonts-jura, fonts-larabie-deco, fonts-larabie-straight, fonts-larabie-uncommon, fonts-linex, fonts-linuxlibertine, fonts-lyx, fonts-manchufont, fonts-noto-hinted, fonts-noto-mono, fonts-ocr-a, fonts-oflb-euterpe, fonts-okolaks, fonts-opensymbol, fonts-radisnoir, fonts-sil-andika, fonts-sil-charis, fonts-sil-doulos, fonts-sil-gentium, fonts-sil-gentium-basic, fonts-tiresia, fonts-tomsontalks, fonts-tuffy, fonts-ubuntu-title, gsfonts, gsfonts-other, lmodern, t1-cyrillic, t1-oldslavic, t1-teams, t1-xfree86-nonfree, ttf-aenigma, ttf-bitstream-vera, ttf-engadget, ttf-sjfonts, ttf-staypuft, ttf-summersby, ttf-unifont, ttf-xfree86-nonfree, ttf-xfree86-nonfree-syriac, xfonts-scalable  
> Section: metapackages  
> Priority: optional  
> Homepage: https://launchpad.net/ubuntustudio-meta  
> Description: Ubuntu Studio fonts Package  
>  Ubuntu Studio is a multimedia creation flavor of Ubuntu for the  
>  Linux audio, video, and graphic enthusiast or professional.  
>  .  
>  A collection of fonts to help with graphic design  
```

and what I did was select only the fonts and replace the comma with no space:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhK5Qele-HJ-R0xfizgh6UT3SVi5GTVHldZkhmBUJp9ho7X7gykA_yD4KWIzWL2FEe0cv7A4simbcw-4t0MTaSxhGkN3qeTYWh-Gr894s70-sLT6jA8afJWcMsShu9v19dW9qs8u04BcBY/s16000/20210909-213838.png)

and added sudo apt install



## Why, when downloading these packages, do others that are not fonts appear?

If these packages are downloaded in `.deb` format, in addition to the fonts, other packages appear that at first glance do not seem related. This is normal. The reason is that not everything needed to use a font in GNU/Linux is the font itself: tools, libraries, and, in some cases, typesetting packages are also needed.

Several groups of packages appear in this folder:

- Actual fonts: `fonts-*`, `ttf-*`, `gsfonts*`, `lmodern`, `cm-super-*`.
- Tools for handling fonts: `fontconfig`, `xfonts-utils`, `xfonts-encodings`, `x11-common`.
- Libraries for rendering text and typefaces: `libfreetype6`, `libharfbuzz0b`, `libfontconfig1`, `libcairo2`, `libpng16-16`.
- TeX/LaTeX packages that also bring fonts or depend on them: `texlive-base`, `texlive-binaries`, `texlive-latex-base`, `fonts-lyx`, `libkpathsea6`.
- General system dependencies: `libc6`, `dpkg`, `perl`, `tar`, `debconf`, `ucf`.

## About the visual font album and its focus

The work I am doing with the files `album-fuentes` and `album-fuentes-espanol` is focused mainly on **Graphic Design**.

The idea is to help people who are entering the world of Linux understand that there are many typefaces available in the repositories and that a very important collection is the one gathered by the developers of **Ubuntu Studio**. However, although that collection exists as a package and as an installation metapackage, no **visual documentation** was published that lets the user quickly see what each font looks like and decide which one can be useful for their projects.

That is precisely what is being built here:

- an organized visual album,
- with readable samples,
- designed for GNU/Linux users,
- and especially useful for people interested in graphic design, editing, lettering, posters, branding, publications, and visual composition in general.

## Why some technical fonts are excluded from the main album

During the review of the album it was detected that some fonts, for example several from the `fonts-jsmath` package and several from the `fonts-lyx` package, do not look good in a normal web browser when a common text sample is applied to them. The problem is not necessarily that they are damaged or that they are missing from the system, but that **they were not designed to be used as normal graphic design or ordinary reading fonts**.

They are technical or mathematical fonts used in other programs and ecosystems, for example:

- `fonts-jsmath`: for `jsMath`, rendering mathematical formulas, and TeX-style typesetting on older web pages or academic systems.
- `fonts-lyx`: for `LyX`, `LaTeX`, and the `TeX` ecosystem, especially in formulas, mathematical symbols, and technical or scientific typesetting.

In those environments the `.ttf` or `.otf` font alone is not enough: metrics, tables, mathematical typesetting conventions, and other auxiliary files often also come into play that an ordinary web browser does not use in the same way.

For that reason, to keep the main album useful for **graphic design**, it was decided to automatically exclude from the main visual catalog the clearly technical or mathematical fonts that:

- are not intended for common typesetting,
- produce confusing or misleading samples in normal HTML,
- and can distract the user who is really looking for fonts usable in everyday graphic work.

This does not mean those fonts are bad or useless. It only means that **they are better suited to other programs and other contexts**, not to a visual catalog aimed at general graphic design.

### What each group does

Actual fonts are the typographic files that the user finally installs and uses in programs such as LibreOffice, Inkscape, Scribus, GIMP, or WPS Office.

Font-handling tools let the system detect, index, cache, and organize the installed typefaces. For example, `fontconfig` maintains the font cache and provides utilities such as `fc-cache`, `fc-list`, and `fc-match`.

Rendering libraries are responsible for correctly drawing text on screen or in documents. For example, `libfreetype6` rasterizes fonts, `libharfbuzz0b` provides support for complex typesetting, and `libcairo2` is used to draw text and graphics.

TeX/LaTeX packages appear because part of this collection is related to the typographic world of TeX. They are not simply "loose fonts", but components of a larger document composition system. That is why packages such as `texlive-base`, `texlive-binaries`, `tex-common`, and several associated libraries appear.

General system dependencies are not fonts or direct typographic tools, but other packages need them to be installed and work correctly.

### Concrete examples

`texlive-base` is not just a font. It brings essential TeX Live programs and files and depends on packages such as `tex-common`, `texlive-binaries`, `libpaper-utils`, `sensible-utils`, `ucf`, and `xdg-utils`.

`xfonts-utils` is not a font either. It contains X Window system utilities for managing fonts, such as programs that generate indexes and scales.

`fonts-lyx`, although it is a font package, is related to mathematical fonts used by LyX and that is why it can appear alongside TeX packages.

### Conclusion

If `.deb` packages that are not fonts appear in a download based on font packages, that does not mean there is an error. Normally the package manager also downloads:

- mandatory dependencies;
- tools for registering and using the fonts;
- libraries for rendering them;
- and TeX/LaTeX components when some font or collection depends on that ecosystem.

Therefore, when reviewing a folder with packages downloaded from a list such as `ubuntustudio-fonts`, you see not only typefaces, but also infrastructure pieces necessary for those typefaces to work well.

---

## **INTERESTING READS:**

**MX-21 beta 2 now available for testing purposes – MX Linux**    
[https://mxlinux.org/blog/mx-21-beta-2-now-available-for-testing-purposes/](https://mxlinux.org/blog/mx-21-beta-2-now-available-for-testing-purposes/)

**MX-21 Beta 2: Nueva versión disponible de MX Linux 21 - Flor Silvestre | Desde Linux**  
[https://blog.desdelinux.net/mx-21-beta-2-nueva-version-disponible-mx-linux-21-flor-silvestre/](https://blog.desdelinux.net/mx-21-beta-2-nueva-version-disponible-mx-linux-21-flor-silvestre/)

**▷ MX Linux 21 Beta es de infarto - Soplos Linux**    
[https://soploslinux.com/mx-linux-21-beta-es-de-infarto/](https://soploslinux.com/mx-linux-21-beta-es-de-infarto/)
