---
description: "Guide to install KDE Connect on Ubuntu and Debian, pair Android with Linux over Wi-Fi and send files from the file managers."
tags:
  - kde connect
  - android
  - ubuntu
  - wi-fi
  - file sharing
alternate: ES/KDE-Connect/20200601-kde-connect-android-ubuntu/enviar-archivos-por-wifi
---
# KDE Connect to send files from Android to Ubuntu and vice versa via Wi-Fi

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/06/instalar-kde-connect-en-ubuntu-y-debian-y-basados-en.html

---

With KDE Connect it is possible to send a file or small or medium-sized files from the phone to a computer with Linux in a very agile way, and vice versa (from Android to Linux)**

**Note**: This tutorial is only for Ubuntu, its [flavours](https://www.ubuntu.com/download/flavours) and Debian and its derivatives. And Android of course. (it could be used for other Linux but there the commands would be different)  

### **Installing KDE Connect for Ubuntu 16.04 Xenial**

Put these 3 lines in the terminal one by one, running them:  

    sudo add-apt-repository ppa:webupd8team/indicator-kdeconnect
    sudo apt-get update
    sudo apt-get install indicator-kdeconnect

I will explain that for Xenial it is important to install this PPA because it has some fixes. If you [check](https://launchpad.net/~webupd8team/+archive/ubuntu/indicator-kdeconnect) the PPA you will realize that there is even up to Bionic, and if you check the [packages](https://launchpad.net/~webupd8team/+archive/ubuntu/indicator-kdeconnect/+packages) you will realize that the indicator-kdeconnect and kdeconnect packages are there from Xenial to Bionic, but the PPA is abandoned. In case it causes you any problem you can uninstall it later.  

**How to uninstall the Webupd8 KDE Connect PPA**  

    sudo add-apt-repository --remove ppa:webupd8team/indicator-kdeconnect

**Advantages of the Webupd8 PPA**  
One of the things I see it has is that it integrates the _**"send to KDE Connect"**_ option for the Caja, Nemo and Thunar file managers. You can verify this if you download the deb from:  

<https://launchpad.net/~webupd8team/+archive/ubuntu/indicator-kdeconnect/+packages>  

![](images/image_001.webp)  

I have unpacked this package and it has the following folders:  

![](images/image_002.webp)  

**Note:** There is also the "nautilus-python" folder there, but I don't put an arrow on it because that folder is also in the original repositories package.  

and here I show you the paths:  

/indicator-kdeconnect_0.9.4-1~webupd8~bionic1_i386/usr/share/caja-python  
/indicator-kdeconnect_0.9.4-1~webupd8~bionic1_i386/usr/share/nemo-python  
/indicator-kdeconnect_0.9.4-1~webupd8~bionic1_i386/usr/share/Thunar  

inside those folders there is a folder with a script:  

for Caja written in Python:  

![](images/image_003.webp)  

for Nemo written in Python:  

![](images/image_004.webp)  

for Thunar a .desktop file:  

![](images/image_005.webp)  

that is the advantage I see.  

Note: For Thunar it can be added manually (I indicate it below).

### **Installing DKE Connect for Ubuntu Bionic, Focal**

Put in the terminal  

    sudo apt-get install kdeconnect

**If you are curious.-** You can see these packages here:  

<https://packages.ubuntu.com/kdeconnect>  

there choose one of the Distributions, for example in Bionic:  

![](images/image_006.webp)  

for 64 bits (for 32 bit in Focal there is no longer, since they have stopped giving support)   

and here the program that sends the files (the bionic package):  

![](images/image_007.webp)  

that package is called "kdeconnect-cli"  

and the python script for Nautilus:  

![](images/image_008.webp)  

For Ubuntu 20.04 Focal it is similar, you can check it here:  

<https://packages.ubuntu.com/focal/amd64/kdeconnect/filelist>  

**Note:** The script for Nautilus is always in the Ubuntu repositories.  

### **Installation for Debian 9 Stretch, Debian 10 Buster and their derivatives**

Put in the terminal  

    sudo apt-get install kdeconnect

You can check the files at:  

<https://packages.debian.org/kdeconnect>  

there, an example for Buster:  

![](images/image_009.webp)  

**Note:** You can also verify this information in Synaptic (on Ubuntu and Debian):  

![](images/image_010.webp)  

If you look carefully, the Nautilus script is also there.  

### **KDE Connect for Android**

On your Android phone install it from Google Play. I already have it installed:  

[https://play.google.com/store/apps/details?id=org.kde.kdeconnect_tp&hl=es_EC](https://play.google.com/store/apps/details?id=org.kde.kdeconnect_tp&hl=es_EC)  

![](images/image_011.webp)  

### Pairing KDE Connect between Linux and Android

It is best to restart the computer, and then on your Linux operating system look for KDE Connect among the programs. For example, I find it here:  

![](images/image_012.webp)  

**Note:** This image is from antiX 19 which is based on Debian 10 Buster.  

After opening the program, an icon should remain in the [taskbar](https://es.wikipedia.org/wiki/Barra_de_tareas), for example like this (do what I explain in the image):  

![](images/image_013.webp)  

and an empty window will appear:  

![](images/image_014.webp)  

Now on your Android phone open the KDE Connect App and it should appear like this:  

![](images/image_015.webp)  

Now on Linux click on "**Refresh" :**  

![](images/image_016.webp)  
now go back to your phone and you will see the following:   

![](images/image_017.webp)  

As you can see, my computer's name is there. That is the name that also appears in the terminal:  

![](images/image_018.webp)  

and it is also the name from when the Operating System was installed.  

But in case it does not appear, refresh the devices like this:  

![](images/image_019.webp)  

and click on refresh:  

![](images/image_020.webp)  

**Request Pairing**.- Click on your available device and it will appear like this:  

![](images/image_021.webp)  

and some messages will appear for you to pair the program, do it, on your Linux computer click on "**Accept** ":  

![](images/image_022.webp)  

But if it does NOT pair (it is possible that it does not), on Linux check the KDE Connect window that had opened with a right click and there the "incoming pairing request" will appear and click on **Accept**:  

![](images/image_023.webp)  

**Note:** Do not take too long because that request later disappears, and if that is the case repeat the procedure.  

and then below click on accept:  

![](images/image_024.webp)  

and good, now your phone is paired with your Linux computer.  

### **On Android enable KDE Connect write permissions to access storage**

On your Android verify that the permissions are enabled so that the application can have access to the internal storage, because otherwise you will not be able to send files from Linux to Android  

- In the Android Settings click on applications  

![](images/image_025.webp)   

- There look for KDE Connect in alphabetical order  

![](images/image_026.webp)  

and click on **Permissions**  

![](images/image_027.webp)  

In the following image is how it should be:  

![](images/image_028.webp)  

### Extension for the Nautilus File Manager

On Ubuntu 18.04, so that you can use this program from the Nautilus File Manager (which is one of the most famous) put this line in the terminal and run it:  

    sudo apt-get install python-nautilus nautilus

with this, when right-clicking on any file or several files the options to send to the phone through KDE Connect will appear:  

![](images/image_029.webp)  

in the image above you can see several videos that I have selected and right-clicked and sent to my phone  

**ADVICE.-** The files you use to send from Linux to Android and vice versa should be small; KDE Connect is not recommended for sending large videos, well, that's what I say, but you can do your own tests, since maybe it's my internet that is very slow. This is because as for me, using the cable works better for me to transfer 1GB videos or other large files.  

**Possible problem with python-nautilus.-** On the antiX 19 Operating System which is based on Debian 10 Buster this does not work, but I saw the solution on [launchpad](https://bugs.launchpad.net/ubuntu/+source/nautilus/+bug/1157246) and it is the following, put in the terminal  

Solution for 32 bits  

    sudo ln -sf /usr/lib/i386-linux-gnu/libpython2.7.so.1.0 /usr/lib/libpython2.7.so.1.0

Solution for 64 bits  

    sudo ln -sf /usr/lib/x86_64-linux-gnu/libpython2.7.so.1.0 /usr/lib/libpython2.7.so.1.0

and with that it will now work.  

I realized it was not working because in the terminal this appeared:  

![](images/image_030.webp)  

### **Extension for the Thunar File Manager**

It is not necessary to install anything for this file manager, one can select several files and send to and there the menu appears:  

![](images/image_031.webp)  

but if it does not appear do not worry, I saw in an [entry](https://lignux.com/instalando-kde-connect-en-debian-xfce/) that it can be added in the following way, click on:  

_Edit / Configure custom actions_  

![](images/image_032.webp)  

there I click on the +  

![](images/image_033.webp)  

there click:  

![](images/image_034.webp)  

and I write the following:

     Send to KDE Connect

like this:  

![](images/image_035.webp)  

I copy the following command:

     kdeconnect-cli -d $(kdeconnect-cli -a --id-only) --share %f

and I paste it there in "**Order**:"  

**Note 1:** This command for the "kdeconnect-cli" program that comes by default in Ubuntu [Bionic](https://packages.ubuntu.com/bionic/i386/kdeconnect/filelist), [Focal](https://packages.ubuntu.com/focal/amd64/kdeconnect/filelist), [Debian 9](https://packages.debian.org/stretch/amd64/kdeconnect/filelist) and [Debian 10](https://packages.debian.org/buster/amd64/kdeconnect/filelist) I saw it [here](https://www.reddit.com/r/kde/comments/9ydhw0/how_to_send_files_with_kde_connect/)).  

**Note 2:** Xenial does not have in the repositories the kdeconnect package with the kdeconnect-cli program, which is the one that sends files. On Xenial you must install the program from [WebUpd8.](http://www.webupd8.org/2017/04/new-kde-connect-indicator-ubuntu-linux.html)  

it should look like this:  

![](images/image_036.webp)  

now click on "No icon":  

![](images/image_037.webp)  

wait a while and a window will open:  

![](images/image_038.webp)  

depending on what you have installed, several icons will appear.  

Now click on this one:  

![](images/image_039.webp)  

click on "All icons":  

![](images/image_040.webp)  

write kdeconnect  

![](images/image_041.webp)  

and I click on accept  

Now click on "**Appearance conditions** " click and you will see the following options:  

![](images/image_042.webp)  

there check all the options:

Folders  
Sound files  
Image files  
Text files  
Video files  
Other files

it should look like this:  

![](images/image_043.webp)  

and then accept, close that window and close the other one and now yes, for example:  

![](images/image_044.webp)  

### **Extension for the Caja File Manager**

Explanation before continuing: on Ubuntu Bionic if you install the Webupd8 PPA, if you check with a file manager at the root you will find:  

usr/share/caja-python  
usr/share/nautilus-python  
usr/share/nemo-python  

it is possible that it works well for you  

Install the following:  

    sudo apt-get install python-caja caja

Run in the terminal:  

    caja

**For antiX 19 based on Debian 10 Buster**   

There it does not work, it is necessary to install the following:  

    sudo apt-get install python-caja caja pluma

then you need to put:  

    sudo cp /usr/share/nautilus-python/extensions/kdeconnect-share.py /usr/share/caja-python/extensions/

then put:  

    sudo pluma /usr/share/caja-python/extensions/kdeconnect-share.py

In pluma you must replace the word:  

Nautilus  

with:  

Caja  

like this:  

![](images/image_045.webp)  

then:  

![](images/image_046.webp)  

there you must write like this:  

![](images/image_047.webp)  

and now look:  

![](images/image_048.webp)  

Restart Caja (open it and open it again), now yes:  

![](images/image_049.webp)  

**Extension for the Nemo File Manager**  

Explanation before continuing: on Ubuntu Bionic if you install the Webupd8 PPA, if you check with a file manager at the root you will find:  

usr/share/caja-python  
usr/share/nautilus-python  
usr/share/nemo-python  

it is possible that it works well for you  

Install the following:  

     sudo apt-get install nemo-python nemo

here an image of Nemo on Xubuntu 18.04:  

![](images/image_050.webp)  

On antiX   

**Extension for the Dolphin File Manager**  
If for some reason the "Send to . . . KDE Connect " option does not appear in the Dolphin file manager, install the service from the program itself:  

![](images/image_051.webp)  
and like this:  

![](images/image_052.webp)  

and where it says: "Search:" write: "kde connect" and it will appear:  

![](images/image_053.webp)  

**Note:** If it does not appear after having installed it, close Dolphin and open it again, and if not, turn off the PC and turn it on again.  

In the following image I have selected three files and with a right click I am going to send them to my phone through KDE Connect:  

![](images/image_054.webp)  

for it to work, on your phone you must have the KDE Connect application open (which you must have installed of course):  

![](images/image_055.webp)  

it is necessary because otherwise it may not work:  

![](images/image_056.webp)  

and now yes:  

![](images/image_057.webp)  
when clicking on Send they will arrive at my SAMSUNG GALAXY J5 phone  

**Extension for the Dolphin4 File Manager**  
**Note:** This is only for Dolphin4, not for Dolphin.  
Although in 2019 Dolphin4 is already being removed from the repositories of several Linux distributions, I leave this here as a reference.  

Dolphin4 is a file manager made based on Dolphin, it is easier to make it work in Linux environments that are not based on KDE  

Install Git if you do not have it, put this in the terminal:  

    sudo apt-get install git

if you already had it installed, put the following line of code in the terminal (it is made so that you can copy it all and paste it into a terminal):  

    mkdir -p ~/.kde/share/kde4/services/
    cd /tmp
    git clone https://github.com/wachin/KDE-Connect-Enviar-a-Menu
    cd KDE-Connect-Enviar-a-Menu
    chmod 755 kdeconnect-send-dolphin.desktop
    mv kdeconnect-send-dolphin.desktop ~/.kde/share/kde4/services/
    echo "Dios te bendiga"

press Enter in the terminal after pasting everything.  

It should theoretically work on Ubuntu and all its [official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/) . So far I have tested it on Xubuntu and UbuntuStudio and it works well. I would like you to write in which others it has worked for you. Ahh, if you use it on an operating system that is not based on debian or Ubuntu (which use deb) but use it on others such as Fedora (which use rpm) you only have to see if the commands are the same and if not you must look for their equivalent.  

This is how it should look once you have restarted it, or if it does not appear you must restart the PC:  

![](images/image_058.webp)

**Possible errors**  
On your Android phone it is possible that at some point KDE Connect does not work  

**KDE Connect App does not work.-** If some day it does not work on your Android phone, the best thing is to uninstall it and install it again  

**Application in power saving.-** On some phones there is the possibility of setting applications to "Always" in power saving, and if that were the case KDE Connect will not work unless you manually open it; that is why I never set it that way but just as it was installed, in "Automatic":  
![](images/image_059.webp)  

**Note:** If you have researched this feature, it is so that applications do not use up much of the phone's battery; that is why I explain that I do have many applications in "Always" "Save power" but I do not put this one there because later it does not work  

**Possible problem**.- If you install many things on Linux it is possible that one of them makes KDE Connect not work well, I am sorry, if that were the case with so many things I would not know how to tell you which one caused the problem. But I tell you I am using another program called EasyJoin which also has the possibility of sharing files with Windows and MAC OSX, I leave you the link so you can check it [here](https://facilitarelsoftwarelibre.blogspot.com/2019/11/compartir-archivos-y-entre-dispositivos.html).  

may God bless you greatly  

**REFERENCES:**  

**New KDE Connect Indicator Ubuntu Linux**  
<http://www.webupd8.org/2017/04/new-kde-connect-indicator-ubuntu-linux.html>  
