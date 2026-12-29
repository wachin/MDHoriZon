---
description: "Add an Ubuntu PPA to Debian (64 and 32 bit) to install Canon printer drivers, with the signing key, sources.list and package search."
tags:
  - ppa
  - debian
  - ubuntu
  - canon drivers
  - apt
alternate: ES/deb/20200928-anadir-ppa-ubuntu-a-debian/64-y-32-bits
---
# How to add an Ubuntu PPA to Debian (64 and 32 bit)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/anadir-un-ppa-de-ubuntu-en-debian.html

---

I have the following problem: I need to install the original drivers for the Canon MP250 printer and they are only available for Ubuntu as a PPA  

I am doing this tutorial on [antiX 19](https://antixlinux.com/) 32-bit, which is based on Debian 10 Buster, so it **might** work on other Debian-based operating systems, such as: [MX Linux](https://distrowatch.com/table.php?distribution=mx), [Deepin](https://distrowatch.com/table.php?distribution=deepin), [antiX](https://distrowatch.com/table.php?distribution=antix), [Kali](https://distrowatch.com/table.php?distribution=kali), [Sparky](https://distrowatch.com/table.php?distribution=sparky), [Parrot](https://distrowatch.com/table.php?distribution=parrot), [Tails](https://distrowatch.com/table.php?distribution=tails), [Q4OS](https://distrowatch.com/table.php?distribution=q4os), [PureOS](https://distrowatch.com/table.php?distribution=pureos), [Voyager Live](https://distrowatch.com/table.php?distribution=voyager), [Volumio](https://distrowatch.com/table.php?distribution=volumio), [Raspbian](https://distrowatch.com/table.php?distribution=raspbian), [Whonix](https://distrowatch.com/table.php?distribution=whonix), [Slax](https://distrowatch.com/table.php?distribution=slax), [SteamOS](https://distrowatch.com/table.php?distribution=steamos), [AV Linux](https://distrowatch.com/table.php?distribution=avlinux), [SolydXK](https://distrowatch.com/table.php?distribution=solydxk), [Pardus](https://distrowatch.com/table.php?distribution=pardus), [Proxmox](https://distrowatch.com/table.php?distribution=proxmox), [Academic GNU/Linux](https://distrowatch.com/table.php?distribution=academix), [Univention Corporate Server](https://distrowatch.com/table.php?distribution=univention), [Debian Edu/Skolelinux](https://distrowatch.com/table.php?distribution=skolelinux), etc., which use [DEB](https://es.wikipedia.org/wiki/Deb) package management  

**REQUIREMENTS:**  
Have Gedit and synaptic installed:  

    sudo apt install gedit synaptic

In this example I am going to install the original Canon printer drivers that are in a post by Ji m on [ubuntuhandbook.org](http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/), since there is an Ubuntu PPA that contains them. It is the PPA of [Thierry Ordissimo](https://launchpad.net/~thierry-f) (who made a fork of the PPA of [Michael Gruz](https://launchpad.net/~michael-gruz/+archive/ubuntu/canon-trunk))  

**PPA**  
Go to the following address:**  

**Canon IJ Printer, ScanGear MP Drivers for Ubuntu 18.04, 18.10 | UbuntuHandbook**  
<http://ubuntuhandbook.org/index.php/2018/10/canon-ij-printer-scangear-mp-drivers-ubuntu-18-04-18-10/>  

there see where the PPA is; I will put the direct link just in case so it is faster:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>  

![](images/image_001.webp)  

**HOW TO FIND A PPA?**  
In the example above I gave you the PPA web address directly, but in case you do not know where it is, if you are in the tutorial where it is used, you can copy from ppa:  

![](images/image_002.webp)  

this is what we need:  

ppa:thierry-f/fork-michael-gruz  

you paste it into Google:  

![](images/image_003.webp)  

and there it appears:  

![](images/image_004.webp)  

further down there is the following, you have to click on it:  

![](images/image_005.webp)  

I repeat again, you have to click on:  

**Tecnnical details about this PPA**   

and the other options will open, there you must copy the **Signing key**:  

![](images/image_006.webp)  

in my case the **Signing key** is this:  

E85CCE014112132659E6F35D3BA6E6CCE411CFCF  

I must add this number at the end of the following command:  

sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys **your-Signing-key**  

I must replace **your-Signing-key** with the number above  

in my case it is like this, I put it in the terminal and run it:  

    sudo apt-key adv --keyserver keyserver.ubuntu.com --recv-keys E85CCE014112132659E6F35D3BA6E6CCE411CFCF

it asks me for the password, I enter it  

this can take a while, at the end it looks like this:  

![](images/image_007.webp)  

now let's go to the next step, I must click on the arrow I show to choose a version:  

![](images/image_008.webp)  

**Note:** It is possible that the ppa was only made for one Ubuntu version; in that case that button will not appear: "Choose your Ubuntu version", in that case you only have to copy the two lines of: deb and deb-src, as I will explain later.  

If the ppa was made for several Ubuntu versions, this step is somewhat complicated; I explain that you must take into account in which year the Ubuntu version was published (or released) and in which year the Debian version of the Operating System you are using was released, so that the packages are compatible  

Example Ubuntu 19.04 Disco:  

<https://wiki.ubuntu.com/Releases>  

![](images/image_009.webp)  

Example Debian 10 Buster (because I am using antiX 19)  

<https://wiki.debian.org/DebianReleases>  

![](images/image_010.webp)  

As you can see, the dates are not that far apart from each other:  

**Ubuntu 19.04 Disco April 18, 2019**  

**Debian 10 Buster 2019-07-06**  

This is very important because it gives us a chance that it will work. Of course, the closer the date is, the better.  

**Possible dependency conflicts.-** In the case of the Canon Drivers there were no problems, but there could be some problem and an Ubuntu PPA could not be installed on Debian; thank God in this case it worked. But for example the [Shutter PPA](https://www.linuxuprising.com/2018/10/shutter-removed-from-ubuntu-1810-and.html) for Ubuntu 19.10 cannot be installed on Debian 10 Buster according to what I have [read](https://www.blogger.com/No%20es%20posible%20instalar%20Shutter%20en%20Debian%2010%20Buster%20de%20ninguna%20manera%20(se%20necesitan%20desarrolladores%20para%20actualizar%20librer%C3%ADas%20perl)%20~%20Proyecto%20Facilitar%20el%20Software%20Libre%20en%20el%20Ecuador%20https://facilitarelsoftwarelibre.blogspot.com/2019/12/no-es-posible-instalar-shutter-en.html) and there is no way to install it until the developers update some perl libraries.  

**Concept of the Ubuntu and Debian package timeline**.- There I choose the Disco version because, as we saw, the year of publication is similar:  

![](images/image_011.webp)  

**Copy the deb and deb-src lines**  
and then I must highlight all that code and copy it:  

![](images/image_012.webp)  
You will also have to do that if the PPA was only made for one Ubuntu version.  

**Paste the deb and deb-src lines into sources.list with a name that identifies the ppa**  
Here you can give the .list file any name and in this case I am going to create it with this name:  

thierry-f-fork-michael-gruz.list  

but it can be any name, as long as it identifies it  

I must put the following in the terminal:  

    sudo gedit /etc/apt/sources.list.d/thierry-f-fork-michael-gruz.list

or it can be another name, for example:  

sudo gedit /etc/apt/sources.list.d/el-nombre-que-usted-quiera.list  

**Note:** The name must not have spaces   

it will appear to me like this:  

![](images/image_013.webp)  

there I must paste the command I copied above:  

![](images/image_014.webp)  

it will paste like this:  

![](images/image_015.webp)  

**For 64 or 32 bits**  

**For 64 bits** I must add the following:  

[arch=amd64]  

on the first line after the word "deb", it should look like this:  

    deb [arch=amd64] http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main
    deb-src http://ppa.launchpad.net/thierry-f/fork-michael-gruz/ubuntu bionic main

here I leave you an image:  

![](images/image_016.webp)  
and you must save it.**  

**For 32 bits** I must add the following:  

[arch=i386]  

on the first line after the word "deb", it should look like this:  

![](images/image_017.webp)  

and save it  

**Will 32 bits always be available in a PPA?**  
In the case of this PPA the developer did compile the packages for 32 bits on Ubuntu 18.04 too, but it is possible that in newer Ubuntu versions he does not  

To check whether the PPA has 32-bit packages or not, click here on the PPA web page on launchpad:  

<https://launchpad.net/~thierry-f/+archive/ubuntu/fork-michael-gruz>   

![](images/image_018.webp)  

there search like this:  

![](images/image_019.webp)  

The image above is very large; if you cannot see it well, right-click it and open it in another tab. In this case the 64 and 32-bit packages are available  

But there are some packages that say ". . all.deb"; those can be installed on 32 and 64 bit:  

![](images/image_020.webp)  

now the repositories must be updated:  

    sudo apt update

now I must open Synaptic and in "**Origin** "_(see the numbers I have put in the image)_ there I look for the PPA and look for the Driver and mark it to install  

![](images/image_021.webp)  

In my case for the **Canon MP250** Printer all of the following are the packages I must search for and install:  

**cnijfilter2  
scangearmp2  
cndrvcups-utility  
cndrvcups-common  
libpng12-0  

after installing I restart the computer _(this only in my case because they are printer drivers. In most cases restarting will not be necessary)_  

**Note:** You can also use Synaptic's search tool (the magnifying glass) to type and search for the package names, but it is necessary to know which the new available packages are.  

in Synaptic it asks me to install some more things at the moment of installing:  

![](images/image_022.webp)  

and I install it:  

![](images/image_023.webp)  

and now look, those packages are already installed:  

![](images/image_024.webp)  

the remaining steps of the configuration for the printer after having installed the Drivers are in:  

**How to install original CANON Printer and Scanner drivers on Debian from an Ubuntu PPA (Example Canon MP250)** <https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-drivers-originales-impresoras-canon-en-debian-9-basados.html>  

God bless you  

**Based on:**  

**How to add PPA repositories on Debian**  
<https://blog.desdelinux.net/como-agregar-repositorios-ppa-en-debian/>  
