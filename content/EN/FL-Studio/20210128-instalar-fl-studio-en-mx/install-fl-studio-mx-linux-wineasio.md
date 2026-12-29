---
description: "Guide to install FL Studio on MX Linux with WineASIO, register its libraries and reduce audio latency with JACK and QjackCtl."
tags:
  - fl studio
  - wineasio
  - mx linux
  - jack audio
  - music production
alternate: ES/FL-Studio/20210128-instalar-fl-studio-en-mx/audio-con-wineasio
---
# How to install FL Studio on MX Linux with WineASIO

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/07/instalar-fl-studio-en-linux-con-wineasio.html

---

You know that it is possible to install Fl Studio on Linux using WineASIO to use Jack's latency. But I can't guarantee that it will sound entirely good because it depends on the power of your computer, since a good capacity is required for the computer to run FL Studio well, as this is like an emulation (although I have read that it is so, rather it is like a layer, but well, be that as it may, a somewhat powerful computer is required)  

For: DAVA MUSIC  

## VIDEO:  

[Watch the video on YouTube](https://www.youtube.com/watch?v=Zl5bEQDy2pI)

## **REQUIREMENTS:**  

- Have Synaptic installed
- A somewhat powerful computer is required so that Fl Studio does not get stuck  
- I have done this installation on MX Linux 19 32-bit, but it can also be done for 64-bit, and it should be possible on another Linux that uses deb package management or another type such as rpm  
- I have done this installation with FL Studio 9, but it can be done with the more current versions.  
- In this installation we need to use the version of Wine that comes with the Operating System, yes, if you want to control the latency that JACK will use  
- You can use Ubuntu Studio where JACK comes already configured, but it can also be installed on the other Ubuntu flavours, see the following tutorial (only that it is somewhat complicated):  

**Install and Configure Jack Audio Connection Kit (JACK) on Linux Ubuntu, Linux Mint**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/05/instalar-y-configurar-jack-audio.html>  

- You can use MX Linux or antiX with JACK; in the following tutorial you can see how to install it (only that it is somewhat complicated):

**Install Realtime Kernel (alternative to UbuntuStudio's Low Latency Kernel) on MX Linux 19, antiX 19 or Linux Mint 4 Debbie, to use with Jack Audio Connection Kit (JACK) + Ardour5 plugins**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

- You can use [AV Linux](http://www.bandshed.net/avlinux/) (based on MX Linux) where JACK comes already configured just like in Ubuntu Studio, but I haven't made any tutorial about it because I haven't been able to install and test it yet.   

## INSTALLING WINE

Install the version of Wine on your operating system; on MX Linux it's like this:  

    sudo apt install wine 

Check how it is installed on other operating systems.  

## INSTALL FL STUDIO ON WINE

Right-click the Fl Studio installer and install it:

![](images/image_001.webp)

during the installation uncheck Asio4All (because that doesn't work here on Linux):  

![](images/image_002.webp)

it should look like this:

![](images/image_003.webp)

from there follow the normal installation, Next, Next, Install, and at the end uncheck running Fl Studio and close:

![](images/image_004.webp)

**Note on MX Linux and antiX (and maybe another Linux Operating System)** since there the option to open with Wine does not appear when right-clicking on a Windows executable, that can be solved with the following tutorial:  

**Associate a Windows executable program with right-click on MX Linux or antiX 19 in file managers to launch / open / run them**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/06/asociar-ejecutable-exe-de-windows-con-clic-derecho-de-administradores-de-archivos.html>

but if not, Wine programs can be installed from the terminal by typing wine, then leaving a space and dragging the executable to the terminal, in which a path will be created (depending on the terminal used) and it can be run in this case to install the program.

## INSTALL THE KXSTUDIO REPOSITORIES

Download the KXStudio repositories, see:  

<https://kx.studio/Repositories>

for MX Linux the most feasible is to install the .deb of the repositories:

<https://launchpad.net/~kxstudio-debian/+archive/kxstudio/+files/kxstudio-repos_10.0.3_all.deb>

![](images/image_005.webp)

and install it. I have made a tutorial to install deb:

**How to Install DEB packages with gdebi or kde-servicemenu-checkhash-installdebs(Dolphin)**  
<https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html>

Now in Synaptic search for the wineasio package and depending on your architecture install for 32 or 64 bits

#### **Disabling the KX Studio repositories**

In the video I explained that I had disabled the KX Studio repositories; that was so that when updating the whole Linux system, some important audio package would not be updated without my knowledge, because later at some point it might conflict with some installation of something on the operating system, and well, in general, everything you install from this repository you should know has been installed so that later, if you must remove it, you know which package it is; that is the reason

click on   

Settings / Repository

![](images/image_006.webp)

you can enlarge the window to see well:  

![](images/image_007.webp)

there they can be unchecked:

![](images/image_008.webp)

at the end click OK and reload:  

![](images/image_009.webp)

## INSTALLING WINEASIO

Now that it is installed, open Synaptic and reload the repositories:

![](images/image_010.webp)

then install Wine ASIO by searching the repository in Apps; for 32 bits it's like this:

![](images/image_011.webp)

For 64 bits I haven't tested yet, but it is possible that only the one that says: "wineasio" is needed, give it a try

## REGISTERING WineASIO LIBRARIES

If your system is 32-bit put in the terminal:  

    regsvr32 wineasio.dll

![](images/image_012.webp)  

If you are using a 64-bit Operating System and the FL Studio version is 64-bit put:  

    wine64 regsvr32 wineasio.dll

**Note:** You should only need to put the command once, but there is nothing wrong with running them again.  

## MAKING JACK WORK WITH QJACK

I will use QjackCtl for this tutorial because it is the one used.

Open JACK:

![](images/image_013.webp)

and give it Play, click on Setup:

![](images/image_014.webp)

for this tutorial I am not going to use the new graphic feature that comes in MX Linux 9, which I am going to disable by clicking on:

![](images/image_015.webp)

when clicking on Connections it will look like this:

![](images/image_016.webp)

**Note:** Unless you have installed JACK manually as in the tutorials I left above, I put there that a step is missing (check whoever does it).

## CONFIGURING FL STUDIO

Open Fl Studio (look for it among your applications) and click on the settings:

![](images/image_017.webp)

and in **"Audio settings"** select:  

wineASIO

![](images/image_018.webp)

close and that's it, test how the sound is:

![](images/image_019.webp)

and from there it depends on whether your computer can handle all this heavy emulation.  

## CHANGING THE LATENCY

If you want, for example, to lower the latency (so that there is less delay in the audio heard between the inputs, for example microphone-inputs and the speakers) you can do it as follows, in FL Studio click on:

Options / Audio Settings

and click on the ASIO panel  

![](images/image_020.webp)

there the default buffer size is 1024:

![](images/image_021.webp)

you can select for example: 128

![](images/image_022.webp)

then close Fl Studio

![](images/image_023.webp)

Now you have to configure QjackCtl, click on Setup:

![](images/image_024.webp)

and set it to 128

![](images/image_025.webp)

stop it and start it again:

![](images/image_026.webp)

and you will see in "Messages" that the buffer is now at 128:

![](images/image_027.webp)

now open Fl Studio and use it and it will be at 128, correctly, this is because if both do not have the same Buffer the sound will be heard horribly  

Although I tell you that the lower the latency, if your computer does not have enough capacity, it may sound ugly.  

#### Discarding FL Studio 9 (Torrent)  

If someone wants to download the old FL Studio 9 here is the download. Magnet link for FL Studio 9, copy and paste it into Firefox (you need to have some Torrent download manager installed on Linux):  

    magnet:?xt=urn:btih:4c91a39cfc736eed402e57b629e1af78ebdaa270&dn=FL%20Studio%209&tr=udp%3a%2f%2ftracker.openbittorrent.com%3a80%2fannounce&tr=http%3a%2f%2ftracker.openbittorrent.com%2fannounce&tr=http%3a%2f%2fgenesis.1337x.org%3a1337%2fannounce&tr=udp%3a%2f%2ftracker.1337x.org%3a80%2fannounce&tr=udp%3a%2f%2ftracker.zer0day.to%3a1337%2fannounce&tr=udp%3a%2f%2ftracker.leechers-paradise.org%3a6969%2fannounce&tr=udp%3a%2f%2fcoppersurfer.tk%3a6969%2fannounce  

#### REFERENCES  

**KXStudio**  
<https://kx.studio/Documentation:Manual:wineasio_and_reaper>

**How to install and register wineasio [english cc available] - YouTube**  
<https://www.youtube.com/watch?v=i7qHVSMK8FE>   
