---
description: "Test of monospaced fonts that do and do not align in WPS Office Linux, with Japanese, Chinese, Iosevka and other fonts from the repositories."
tags:
  - wps office
  - monospaced fonts
  - typography
  - linux
  - iosevka
alternate: ES/WPS-Office/20220501-fuentes-monoespaciadas-wps-office/corregir-alineacion
---
# Monospaced fonts (mono fonts) in WPS Office are not aligned

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/problema-con-las-fuentes-monoespaciadas.html

---

If at some point you want to make, for example, a guitar chord songbook and you need to use mono fonts, well there is a problem: not all fonts work

**Note:** I hope you know [how to install fonts from the internet](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html) on Linux, but never put fonts in .fonts that are also already in the operating system, because it is very possible that afterwards they do not work well for you.   

**Note 2:** This entry is part of [WPS Office 2019 MUI on Linux ](https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html)  

**Note 3:** It is possible that in some of the 64-bit WPS Office Linux versions they fix this problem; download versions [here](Repositorio de descargar de versiones de WPS Office Linux en deb 64 bits - Contiene versiones anteriores).  

If at some point you want to make, for example, a guitar chord songbook and you need to use mono fonts, well there is a problem: not all fonts work

**Note:** I hope you know [how to install fonts from the internet](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html) on Linux, but never put fonts in .fonts that are also already in the operating system, because it is very possible that afterwards they do not work well for you.  

**SimSun.-** which comes installed in WPS Office Linux itself does work  

![](images/image_001.webp)

**Ubuntu mono.-** From the package 

fonts-ubuntu-console

it works:   

![](images/image_002.webp)

### Searching the repositories for Japanese fonts

I have realized, thank God, that some of the Japanese fonts work very well as monospaced fonts in WPS Office. Searching in synaptic for the words:

japanese font

![](images/image_003.webp)

I installed all the ones that appeared, and of them the following have worked well for me:

**fonts-migmix.-** Which is in the repositories with that same name:

fonts-migmix  

they are Japanese fonts, they have Monospaced Fonts which I indicate with the arrows:  

![](images/image_004.webp)

these MigMix font and its monospaced fonts work well in WPS Office Linux:  

![](images/image_005.webp)

the ones that have the m are monospaced

In the following image, describing how to choose the monospaced ones:

![](images/image_006.webp)

and they look very good:

![](images/image_007.webp)

also the Migu variant  

![](images/image_008.webp)

of them, in the following image, works perfectly: 

Migu 2M

![](images/image_009.webp)

They must have Latin support so that the accents appear correctly.

#### fonts-hanazono

Japanese TrueType mincho font by KAGE system and FontForge

Seen in synaptic:

![](images/image_010.webp)

they work well:   

HanaMinA

![](images/image_011.webp)

and:  

HanaMinB

it is similar.

#### fonts-horai-umefont

Japanese TrueType font, Ume-font

all of the following work well:

Ume Gothic  
Ume Gothic C4  
Ume Gothic C5  
Ume Gothic O5  
Ume Gothic S4  
Ume Gothic S5  
UmePlus CL Gothyc

![](images/image_012.webp)

### Searching the repositories for Chinese fonts

Typing in synaptic the words:

chinese font 

it gives me as a result:

![](images/image_013.webp)

and I am going to install them:

![](images/image_014.webp)

but as can be seen in the image they weigh quite a lot, 658 MB of disk will be used once installed

After installing them I close WPS Office because I had it open, and I open it again so that it recognizes the installed fonts

This is the result so far:

#### fonts-cns11643-sung

Chinese TrueType font, TW-Sung

this font does not have support for Latin; when typing:

tw   

![](images/image_015.webp)

the one called:

TW-Sung   

![](images/image_016.webp)

I was testing others and they do not work, so I already uninstalled them.  

#### Searching the repositories for monospaced fonts  

#### I am going to install all the monospaced fonts there are in the repositories and for that I will search for the words:

#### fonts mono   

![](images/image_017.webp)

and after installing them this is the result of the ones that work:

#### fonts-monofur  

font for terminal with rounded shapes:

![](images/image_018.webp)

#### fonts-agave

monospaced programming font:   

![](images/image_019.webp)

fonts-terminus  

Terminus monospaced font   

![](images/image_020.webp)

fonts-spleen  

Monospaced font for consoles and terminals:  

![](images/image_021.webp)

#### fonts-inconsolata

monospaced font for pretty code listings and for the terminal  

![](images/image_022.webp)

![](images/image_023.webp)

#### mplus-fonts

This one is outside the repositories at:

<https://mplus-fonts.osdn.jp/about.html>

![](images/image_024.webp)

redirects to:  
<https://mplus-fonts.osdn.jp/about-en2.html#download-1>  

![](images/image_025.webp)

redirects to:  
<https://osdn.net/projects/mplus-fonts/releases/62344>

there download:   

![](images/image_026.webp)

**Note:** Above I explained [how to install fonts on Linux](https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html)

Here, seen installed:

![](images/image_027.webp)

and in the following image seen in wps office 2019 Linux:  

![](images/image_028.webp)

the following:

M+1m  
M+ 1mn  
M+ 2m  

are monospaced and work.

**Note:** This Japanese font is also on [github](https://github.com/fontmatrix/fontmatrix).

#### Iosevka

As I was translating from the font's website <https://typeof.net/Iosevka/>, it says:

![](images/image_029.webp)

"Iosevka is an open-source typeface family:  

sans-serif  
slab-serif  
monospace  
quasi-proportional  

designed for writing code, using in terminals and preparing technical documents."  

The monospaced variants are:

![](images/image_030.webp)

we can download them from:

<https://github.com/be5invis/Iosevka/releases>

as of this date 20220601 the version is 15.4

![](images/image_031.webp)

I put the link here (because over time they add more versions):

<https://github.com/be5invis/Iosevka/releases/tag/v15.4.2>

to be able to use it in WPS Office Linux as monospaced, I have tested so far the file:

[ttf-iosevka-15.4.2.zip](https://github.com/be5invis/Iosevka/releases/download/v15.4.2/ttf-iosevka-15.4.2.zip)

![](images/image_032.webp)

and here seen in WPS   

![](images/image_033.webp)

then the file:  

[ttf-iosevka-slab-15.4.2.zip](https://github.com/be5invis/Iosevka/releases/download/v15.4.2/ttf-iosevka-slab-15.4.2.zip)

and seen in WPS:   

![](images/image_034.webp)

those for the moment I am testing that they work well in WPS Office as monospaced  

#### Iosevka from the antiX repository (optional download)  

They can also be installed from the antiX deb packages for all Linux systems based on Debian or Ubuntu **_(but never have the same font repeated, that is, either you use these or the ones from github because afterwards it is going to give you some display error)_**

I include this download because the fonts take up much less space and for example they could be used on a phone that does not have much space to use them with the Android version of WPS Office (a folder named "Font" is created, they are put there and WPS Office will be able to use them)   

download from:

<http://repo.antixlinux.com/stretch/pool/main/f/fonts-iosevka/>  

<http://repo.antixlinux.com/buster/pool/main/f/fonts-iosevka/>  

<http://repo.antixlinux.com/bullseye/pool/main/f/fonts-iosevka/>

![](images/image_035.webp)

Well, according to this the oriental fonts would work; you can try more, and outside the repositories in Japanese or Chinese there should be more that work, it is all about testing.

### Monospaced fonts that do not work

Of the ones I have tested from the repositories and that do not work are:

**Liberation mono.-** From the package fonts-liberation fonts-liberation2  

**IBM Plex mono.-** From the package fonts-ibm-plex

**Dejavu Sans Mono.-** From the package fonts-dejavu-core

**Noto Mono**, from the package in the repositories: fonts-noto-mono 

**Noto Sans Mono.-** it does not work, I do not know if the package is called fonts-noto-mono  

Because of time issues I will not be able to write in more detail, I will only copy the description from Synaptic in the Common tab (all of them do not work; their names in WPS Office you must see in the "Installed Files" tab searching for the .ttf file as I have indicated many times above in the images):

fonts-proggy  
Monospaced bitmap programming font  

fonts-tlwg-mono  
Thai TlwgMono font (dependency package)  

fonts-hermit  
Monospace Hermit Font for programming  

fonts-mononoki  
font for programming and code review  

fonts-monoid  
open source coding font with bitmap-like sharpness (normal tracking)  

fonts-3270  
monospaced font based on IBM 3270 terminals  

fonts-cascadia-code  
monospaced font designed to enhance appearance of Windows Terminal  

fonts-league-mono  
monospace typeface inspired by other mono fonts  

fonts-jetbrains-mono  
free and open-source typeface for developers  

fonts-firacode  
Monospaced font with programming ligatures  

fonts-freefont-ttf  
Freefont Serif, Sans and Mono Truetype fonts  

fonts-fantasque-sans  
monospaced font variant for programmers

Well, I hope you write to me and tell me if you have found any mono font that works. Generally the ones for programming or the oriental ones like the Japanese ones could work

**Of the ones downloaded from the internet and that do not work**

so far I have tested:  

**Anka Coder** (external to the repositories) <https://code.google.com/archive/p/anka-coder-fonts/downloads> the files: AnkaCoder.1.100.zip AnkaCoderCondensed.1.100.zip AnkaCoderNarrow.1.100.zip

**microsoft/cascadia-code:** This is a fun, new monospaced font that includes programming ligatures and is designed to enhance the modern look and feel of the Windows Terminal.  
<https://github.com/microsoft/cascadia-code>   

God bless you   
