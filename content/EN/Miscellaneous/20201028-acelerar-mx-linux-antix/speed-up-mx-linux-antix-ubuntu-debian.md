---
description: "Tips to speed up MX Linux, antiX, Ubuntu and Debian: remove Nautilus and tracker, use a lightweight window manager and avoid background services."
tags:
  - mx linux
  - antix
  - performance
  - nautilus
  - tracker
alternate: ES/Varios/20201028-acelerar-mx-linux-antix/ubuntu-debian-otros
---
# Speed Up MX Linux, antiX, Ubuntu, Debian, etc

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/12/acelerarspeed-up-mx-linux-antix-ubuntu.html

---

The following are tips

## Nautilus / Tracker 

If you had installed Nautilus and your computer's performance is not good, this is because Nautilus creates an index that it is always checking; if you don't like it because of the low performance it may cause on your computer, uninstall it and make sure tracker is left uninstalled, here is an image seen in Synaptic:

![](images/image_001.webp)

The problem with tracker is that it is a service that will be running in the background automatically when you turn on the computer and will always be generating an index, which is good because anything you want to search for in Nautilus will be possible to find quickly, but for low-resource machines this means quite heavy processor consumption, so the machine will become slow; you can check this yourself: if you had it installed, uninstall it and restart the computer and turn it on and you will see the difference

**Note:** When uninstalling tracker, if you had furiusisomount installed it will also be uninstalled because it depends on it.

**Search alternatives.-** You can use the caja file manager, which has a search tool that, although it takes a little while, works very well. Other file managers may also have a search tool without needing to constantly index everything that happens on the hard drive like tracker (Note: Dolphin works on KDE in operating systems based on it such as Kubuntu, but if you use it outside KDE the search is not entirely accurate)  

You can use [Catfish](https://ayudalinux.com/herramienta-busqueda-archivos-catfish/), on some operating systems it comes already installed, otherwise look for it by that name: catfish. 

In the following [address](https://www.fossmint.com/file-searching-tools-for-linux/)(it is in English) you will see some programs, I have not tried all of them but if there were one there that creates an index and if that index were working in the background then it could consume processor.  

## Use a lightweight Window Manager

Desktop environments such as XFCE are lightweight and very complete and easy to use. Some of them are lighter, as in MX Linux 19 where fluxbox comes configured ready to use (in addition to XFCE), only that fluxbox could be somewhat difficult to use but it is just a matter of getting used to it. Also, antiX comes with iceWM configured but that operating system has its complications so I stopped using it and stayed with MX Linux where everything works well for me.

## Install Linux from Debian NetInstall CD

When you install a Linux with Debian NetInstall CD, only the firmware that computer needs is installed and not all of them for all existing computers, for that reason the computer goes faster, see the following two entries:

**Speed Up Linux by installing Debian 12 Netinstal CD and I explain to Mazthertutoriales why the computer goes faster**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/carta-para-mazthertutoriales-que-ha-instalado-debian-netinstal-cd-y-xq-es-mas-rapido.html>

**Speed Up Linux - Firmware installed by Debian 12 Netinstall CD XFCE and LXQT on different computers, comparison with MX Linux 23**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/07/firmware-que-instala-debian-netinstall-cd-en-varios-ordenadores.html>

## See whether it is worth uninstalling an application that installs services that run in the background in background processes that are not visible to the user

For example, the VirtualBox virtual machine installs a service that runs at startup and will be running all the time consuming some resources, try it and see whether installing VirtualBox is really necessary and if it is not necessary then use PlayOnLinux or Wine as much as possible. I also know that some Windows programs such as Microsoft Office need winbind which is also installed in the background and keeps running there, so see whether it does not consume many resources after installing it, it all depends on how many programs that run in the background are installed for them to consume more or fewer resources

## Use a 32-bit Operating System on old computers

On low-resource computers a 32-bit Operating System works better, and the latest ones that are doing a good job in this area are MX Linux and antiX as far as I know, and for my part I am using MX Linux, but it is up to each person to see which works better for them. The only thing is that some important programs for this architecture are gradually becoming scarce

God bless you  
