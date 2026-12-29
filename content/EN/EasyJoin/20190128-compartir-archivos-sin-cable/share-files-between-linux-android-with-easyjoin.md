---
description: "Step-by-step tutorial to share files and folders between Linux, Android and Windows without a cable using EasyJoin."
tags:
  - easyjoin
  - file sharing
  - linux
  - android
  - windows
alternate: ES/EasyJoin/20190128-compartir-archivos-sin-cable/easyjoin-en-linux-android
---
# Share/Send/Receive/Pass/Transfer/Exchange files and folders (without a cable) between Linux/Android devices with EasyJoin (and it also works on Windows, MAC OS X)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/compartir-archivos-y-entre-dispositivos.html

---

This tutorial is easy to apply on Ubuntu, Deepin, Linux Mint, Debian (and operating systems based on it, such as antiX, etc.) because they use DEB package management, but for other Linux operating systems such as Raspbian, CentOS, RedHat or Fedora, which use RPM package management, you must look up the installation commands; even so, you can use this tutorial as a guide.  

This program is cross-platform and can be installed on the following operating systems:  

<https://easyjoin.net/>  

![](images/image_001.webp)  

but for Windows I must make a tutorial someday (for MAC OS X I have no way to make one).  

**T**his program EasyJoin seems to me to be better than KDE Connect; well, actually the only thing that worries me is that it does not fail the way KDE Connect has failed me a few times, and so far it is going well, it is called EasyJoin  

**INSTRUCTIONS:**  

For Linux, go to this address:  

<https://easyjoin.net/linux.html>  

![](images/image_002.webp)  

There it says that you must install the mono-complete package; do so, there they give this link:  

<http://www.mono-project.com/download/stable/>  

There, look for the option for your operating system. In my case it is Linux; I am going to install it on the antiX 9 distribution, which is based on Debian 10 Buster, so **after following the instructions above** and adding the repository for Debian I must type in the terminal:  

    sudo apt-get install mono-complete

**Explanation**.- Actually, the mono-complete package is in the repositories of the Linux distributions, for example:  

<https://packages.ubuntu.com/mono-complete>  
<https://packages.debian.org/buster/mono-complete>  
<http://packages.deepin.com/deepin/pool/main/m/mono/>  
<https://apps.fedoraproject.org/packages/s/mono-complete>  
<https://software.opensuse.org/package/mono-complete>  

but the latest version is necessary to avoid execution errors.  

Well, once it is installed we must install the following package called "gtk-sharp2"; I type the following command in the terminal:  

    sudo apt install gtk-sharp2

**Note**: If you use Ubuntu it is the same command.

Now we have to download the executable; you must do it from their page. The file I downloaded is called this as of October 2019:  

easyjoin-linux-v2_0.zip  

![](images/image_003.webp)  

this one must be unzipped, made executable and then run. On their page they give those steps for the command line; I will put them here as an example for Linux operating systems that use deb package management. Suppose you are in the "Downloads" folder: open the terminal, copy all the content of the following commands, prepared to work in the "Downloads" folder, and paste them into a terminal; at the end one command will be left unexecuted, press Enter:  

    cd ~
    mkdir EasyJoin
    unzip Descargas/easyjoin-linux-v*.zip -d EasyJoin
    cd ~/EasyJoin
    chmod +x EasyJoin.exe

and to run it, type:  

    mono EasyJoin.exe

Although, it seems to me that the easiest way is to do it from some file manager with right-click and "Extract here", enter that folder, right-click the "EasyJoin.exe" file, go to the permissions tab and mark it as executable, then enter that location in a terminal and type there: "mono EasyJoin.exe". But well, there are several ways to do it; in any case, it is ultimately run from the terminal to open it. And we will be able to send files from the Android phone to the Linux computer and vice versa, from a Linux computer to an Android phone, or even from that same phone to a Windows computer (you must install it there) and vice versa, from that Windows computer to the Android phone, but they must always be on the same internet network. Oh, and I forgot, it can also be installed on MAC OSX (if someone can install it there it would be good, and if they could comment on it I would appreciate it very much).

**INSTALL EASYJOIN ON ANDROID**  
EasyJoin is easy to use, but you have to keep in mind that the program must be open on the phone and on the PC. On the phone you must have installed EasyJoin Essential from XDA Developers (it used to be on Google Play Store but I don't know why they removed it)  

Click on the Android section:  

<https://easyjoin.net/android.html>  

that will take you to the following place:  

**XDA Labs | EasyJoin "Essential"**  
<https://labs.xda-developers.com/store/app/net.easyjoin>  

To download it you have to create an account; see the following tutorial I have:  

**Facilitando Android: XDA Developers Apps (My favorites)**  
<https://facilitandoandroid.blogspot.com/2018/06/xda-developers-apps.html>  

After you have downloaded it on the computer, pass the Apk (give it a name) to the Android phone with the USB cable, then install it there; see this tutorial:  

**Installing APK on Android: How to do it and what the risks are**  
<https://www.xataka.com/basics/instalar-apk-en-android-como-hacerlo-y-cuales-son-los-riesgos>  

When it is open on both, it will appear as available on the computer and you will be able to send or receive files and vice versa.  

**Updating the program**  
It is also important to update it because they keep fixing program bugs, but for that their blog post is in English here:  

<https://easyjoin.net/faq.html?9>  

For Linux we can do it like this: first we must back up the files we have passed from the phone to the PC, and once they are in another location other than the EasyJoin program folder, delete the whole program folder and repeat the installation process:  

![](images/image_004.webp)  

**Important uses of the program:**  

**-**EasyJoin lets you** send photos one by one from Android to the PC. Follow the instructions below, click on that little down arrow:**  

![](images/image_005.webp)  

**the other options will open, and click on the icon to send files:  

![](images/image_006.webp)  

by default it will open the phone's internal storage location, and as you will see it shows the "DCIM" folder, which is where the photos you take are stored, and also the "Screenshots" folder:  

![](images/image_007.webp)  

so let's do the following: let's send the Screenshots folder with all its content from our phone to the PC. To do that, let's enter the "DCIM" folder and there press the Screenshots folder and hold it with our finger until the send option appears:  

![](images/image_008.webp)  

and you have to click the send button, and a window will appear on your computer; you have to click yes:  

![](images/image_009.webp)  

then another window will appear; it asks whether you want to open the location, or you can also close it and look for it separately with the Linux file manager of your choice:  

![](images/image_010.webp)  

**Other folders you can enter on your phone**  
You can also enter the "Download" folder, which is where the Downloads are, or the WhatsApp folder:  

![](images/image_011.webp)  

also the other folders: Movies, Music, Pictures, etc. on the phone.  

Every time you use the program to send something, the program will return to where you were last located.  

Now, click on the icon to search for files and folders:  

![](images/image_012.webp)  

you will notice that the program stays where we left it when we sent the "Screenshots" folder; now let's click where the arrow points:  

![](images/image_013.webp)  

and there you will see the internal storage, and in my case my phone has the option to insert an external SD card, which I bought with 32GB, and it is shown there:  

![](images/image_014.webp)  

there in the image above I have **written in red** what they mean. So I can also enter my SD card and look for files and send one or several, or look for a folder and hold it down with my finger until it is selected and send it with all its content, and when they arrive on my Linux they will be saved in the "incoming" folder:

![](images/image_015.webp)  

- **EasyJoin lets you** **send files or folders from Linux to Android**  
In the "TEMPORARY" tab, which is on the right side of the EasyJoin program on the PC, you can send a folder with all its content inside, as the following image shows:  

![](images/image_016.webp)  

and on the phone the following window appears (click ACCEPT):  

![](images/image_017.webp)  

and we can also see the progress:  

![](images/image_018.webp)  

it is incredible, isn't it.  

When sent from my PC to the phone, that folder named "Nuevos" (you can send whichever one you want) will be saved in the Downloads folder; on my phone that folder is in English and is called "Download":  

![](images/image_019.webp)  

there I tap the folder with my finger:  

![](images/image_020.webp)  

and there are all my files:  

![](images/image_021.webp)  

Well, the program has more features, but these are the ones I need.  

**What do I do if EasyJoin freezes on me?**  
If at some point it freezes on the PC, I reopen it quickly in the terminal by typing: "mono EasyJoin.exe"; it is easy. And I hope the developers can fix some bug (error) in a later update.  

**The only difficulty in Linux is the terminal.-** If you are new to Linux, you may find it difficult to use the terminal to enter a folder. In my case, almost entirely on Linux I always use Dolphin as my file manager: there I just go into the folder where the EasyJoin program is and press the "F4" key, and the terminal automatically appears right there, for example:  

![](images/image_022.webp)  

**And what if EasyJoin does not appear on my computer?**  
Suppose EasyJoin has frozen on the PC; the options might disappear. To solve it, click the refresh button:  

![](images/image_023.webp)  

**Where are individual files received on Android?**  
In the following image I mark with an arrow the option to send files from the computer:  

![](images/image_024.webp)  

When sending files from the computer to the Android phone, they arrive in different places depending on the type of file:  

**Photos** arrive in:  

DCIM/EasyJoin  

**Videos** arrive in:  

Movies/EasyJoin  

**Files** arrive in:  

Download/EasyJoin  

**Documents** arrive in:  

Documents/EasyJoin  

**Music files** arrive in:  

Music/EasyJoin  

These are the folder names on my SAMSUNG GALAXY J5 Android phone; they are in English, for example "Movies":  

![](images/image_025.webp)  

inside there is the "EasyJoin" folder:  

![](images/image_026.webp)  

But on another phone brand the folders may be in Spanish.  

**Open terminal here**  
For Linux operating systems, you know there are many file managers; for most of them there is an application you can install to open the terminal in the place where you are located (as with Dolphin. If you want to install it, check all these [details](https://facilitarelsoftwarelibre.blogspot.com/search/label/Dolphin)).  

For the following file managers, I explain:  

Caja  
Nautilus  
Nemo  
Thunar  

**For Caja.-** I found the "caja-open-terminal" package in synaptic to open the terminal in the place where you are. If you want, install it in synaptic or also by typing in a terminal:  

    sudo apt-get install caja caja-open-terminal ffmpegthumbnailer

I assume you already have it installed; from there, launch caja in the terminal with:  

    caja

![](images/image_027.webp)  

**For Nautilus.-** There is no package to install "Open terminal here"; there is none in modern versions of Linux (there used to be in older ones). But you can press the "Ctrl + L" keyboard shortcut to open the location and copy the path:  

![](images/image_028.webp)  

and then in a terminal type "cd", leave a space and paste that address:  

![](images/image_029.webp)  

and then you type:  

    mono EasyJoin.exe

**For Nemo**.- It is built in:  

![](images/image_030.webp)  

**For Thunar**.- It is also built in:  

![](images/image_031.webp)  

Well, I don't know which other file manager you use, but using the terminal is not that difficult. I hope it goes well for you.  

Just in case you use some file manager and the **video previews** do not appear, see the following tutorial:  

**Video previews (thumbnails) do not appear in Nautilus, Caja on Ubuntu, Debian, Linux Mint, etc.**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/05/no-aparece-vista-previaminiaturathumbna.html>  

And I thank the EasyJoin developer who saw this tutorial and indicated the following to me, and I did that here:  

![](images/image_032.webp)  

God bless you  

**REFERENCES:**  

[APP] EasyJoin - Connect your devices - Pg. 6 | Android Development and Hacking  
<https://forum.xda-developers.com/android/apps-games/app-easyjoin-v1-0-connects-network-t3638988/page6>  

Linux - EasyJoin  
<https://easyjoin.net/linux.html>  

[APP] EasyJoin - Connect your devices | Android Development and Hacking  
<https://forum.xda-developers.com/android/apps-games/app-easyjoin-v1-0-connects-network-t3638988>  

EasyJoin - Send Files Between Your Phone and PC Without Internet  
<https://www.fossmint.com/easyjoin-send-files-between-your-phone-and-pc-without-internet/>  
