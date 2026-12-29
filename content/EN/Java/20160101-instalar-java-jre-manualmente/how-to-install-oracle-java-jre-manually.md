---
description: "Tutorial on installing Oracle Java JRE manually on Ubuntu, MX Linux and other Linux distributions, and integrating it into the system."
tags:
  - java
  - oracle java
  - jre
  - ubuntu
  - update-alternatives
alternate: ES/Java/20160101-instalar-java-jre-manualmente/oracle-java
---
# How to manually install ORACLE Java JRE on Ubuntu, MX Linux, Debian, etc.

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2016/01/como-instalar-manualmente-oracle-java.html

---

## **Why install Oracle Java?**

_Edited 2024/08/29._ Because some Java application might not work with the one that comes with your Linux operating system (OpenJDK), but it is also true that some Linux application might not work with Oracle Java.  

**TUTORIAL APPLICABLE TO:**  
- [Ubuntu](https://distrowatch.com/table.php?distribution=ubuntu) and all its [official derivatives](https://www.ubuntu.com/about/about-ubuntu/flavours): [Lubuntu](http://lubuntu.me/), [Ubuntu Budgie](https://ubuntubudgie.org/), [Ubuntu Kylin](http://www.ubuntukylin.com/), [Ubuntu MATE](https://ubuntu-mate.org/), [Ubuntu Studio](http://ubuntustudio.org/), [Xubuntu](https://xubuntu.org/)  
- Other Linux distributions that also use [DEB](https://es.wikipedia.org/wiki/Deb) package management, such as: [Linux Mint](https://distrowatch.com/table.php?distribution=mint), [Trisquel](https://distrowatch.com/table.php?distribution=trisquel), [Elementary OS](https://distrowatch.com/table.php?distribution=elementary), [Zorin OS](https://distrowatch.com/table.php?distribution=zorin), [Bodhi](https://distrowatch.com/table.php?distribution=bodhi), [Deepin Linux](https://distrowatch.com/table.php?distribution=deepin), [MX Linux](https://distrowatch.com/table.php?distribution=mx), etc  
**and it should work on:**  
distributions that use [RPM](https://es.wikipedia.org/wiki/RPM_Package_Manager) package management such as [Fedora](https://distrowatch.com/table.php?distribution=fedora), [Red Hat](https://distrowatch.com/table.php?distribution=redhat), [OpenSUSE](https://distrowatch.com/table.php?distribution=opensuse), [CentOS](https://distrowatch.com/table.php?distribution=centos), [Scientific](https://distrowatch.com/table.php?distribution=scientific), etc  
- Other Linux distributions based on [Arch Linux](https://distrowatch.com/table.php?distribution=arch) such as: [Antergos](https://distrowatch.com/table.php?distribution=antergos), [Manjaro](https://distrowatch.com/table.php?distribution=manjaro), [ArchBang](https://distrowatch.com/table.php?distribution=archbang)  
- and other independent Linux distributions such as: [Gentoo](https://distrowatch.com/table.php?distribution=gentoo), [Mageia](https://distrowatch.com/table.php?distribution=mageia), [Quirky](https://distrowatch.com/table.php?distribution=quirky), [Solus](https://distrowatch.com/table.php?distribution=solus), etc. ** _But there, other installation commands are used, which you will have to look up_**  

**VIDEO:**  

[Watch the video on YouTube](https://www.youtube.com/watch?v=Gz4qE-d1Wac)

**We must have Java installed from the Linux repositories in order to test another one (don't worry, several versions can coexist)**  
As far as I know, no Java comes installed by default on any Linux operating system because they take up a lot of space, which is why it has to be installed afterwards, and in my case when I installed the full LibreOffice package:

    sudo apt-get install libreoffice

it also installed Java.

**In case Java is not installed automatically when installing LibreOffice**  
On a Linux version called [antiX](https://antixlinux.com/), and possibly on MX Linux, the libreoffice package does not automatically install Java, and the same is possible on some other Debian-based operating system

**Solution: install default-jre.-** Type this in the terminal:  

    default-jre

the following package also installs Java:

    libreoffice-report-builder  

**Keep in mind in this tutorial**  
In the following terminal commands used and the results of the given numbers, it is necessary to take into account that Java was already installed on my operating system.

**Tip**  
When typing commands in the terminal, to avoid errors be very careful with spaces (whether at the beginning or at the end) and punctuation; do not delete any of them and be very careful that everything is as it is in this tutorial, to make sure it works

**INSTRUCTIONS:**  
**1.-** Download Oracle Java JRE from the page:  

[www.java.com](http://www.java.com/)

![](images/image_001.webp)  

**2.-** Choose the version according to your operating system and download it:  
![](images/image_002.webp)  

**3.-** In your file manager, extract the package with the .tar.gz extension  
![](images/image_003.webp)  

**4.-** For the next task it is necessary to have superuser (root) permissions, and for this tutorial I will use the nautilus file manager (I have also used Thunar, Krurader, it depends on which operating system you are using):

    sudo apt-get install nautilus

I launch it as root with:  

    sudo nautilus

**Tip.-** When you use any file manager as superuser, do not browse through places where there are images or other files, and do not open other files either because they will get root permissions and afterwards you will only be able to open them as root unless you change their permissions with the file manager opened as root in the permissions tab.

Let's continue: there, look for the place where you downloaded java and extracted it, and copy the folder:

![](images/image_004.webp)  
open another tab with "Ctrl + T" and in that other instance that opened, manually look for this path:  

/usr/lib/jvm

if you don't know how, you can press:

Ctrl + L

and type it and press Enter

**Explanation.-** The Ctrl + L keyboard shortcut in Linux file managers, such as Thunar, Nautilus, and Dolphin, etc., is used to focus the address or location bar and show the current directory path as text. This lets you edit the path manually, copy it, or paste there after deleting the one that was there, to have a new path to quickly navigate to another location in your file system. It is useful for users who prefer to work directly with paths instead of navigating graphically through folders.

once in the path /usr/lib/jvm, right-click there and paste (this will paste the ORACLE java folder)

![](images/image_005.webp)  
It should look like this:  

![](images/image_006.webp)  

Now I enter that folder:  

![](images/image_007.webp)  

I press the "Ctrl + L" keyboard shortcut and right-click to copy that address:  

![](images/image_008.webp)  
Note carefully that the directory is this one:  

/usr/lib/jvm/jre1.8.0_71

this is in my case, on this date, for this version, since over time, for example, 1.9 etc. will appear. Now paste this path into some text editor, for example mousepad:  
![](images/image_009.webp)  
**Note:** After doing this, close nautilus because it is running as ROOT, so if you delete something from the system (it could happen by mistake) it will be damaged, or if you edit a file or create a folder they will get root-only access and then you won't be able to delete them so easily.  

### Make the system recognize Oracle Java so that this one works

To do this, some commands must be typed in the terminal, but to do it properly, do it in the text editor.  

In the following command, where it says "**su-java** ", replace it with the name of the java you downloaded; I downloaded "**jre1.8.0_71** ":  

sudo update-alternatives --install /usr/bin/java java /usr/lib/jvm/**su-java** /bin/java 3  

it should look like this in my case:  

sudo update-alternatives --install /usr/bin/java java /usr/lib/jvm/**jre1.8.0_71** /bin/java 3  

here is a screenshot of the text editor:  

![](images/image_010.webp)  
now copy that line and paste it into the terminal

    sudo update-alternatives --install /usr/bin/java java /usr/lib/jvm/jre1.8.0_71/bin/java 3

and enter the password and press Enter.  

Then type the following command in the terminal:  

    sudo update-alternatives --config java

and choose, from the number on the left, the number that corresponds; in my case it is "2", and this number has to be typed there:  

![](images/image_011.webp)  

after typing it, press "Enter":

![](images/image_012.webp)

it should look like this:  

![](images/image_013.webp)  

Now we type the command again:  

    sudo update-alternatives --config java

and it will show us, with an asterisk, the java version that the system will be using (which is the one we have installed):  

![](images/image_014.webp)  

it will also ask:

> $ sudo update-alternatives --config java
> 
> There are 2 choices for the alternative java (providing /usr/bin/java).
> 
>   
> 
> 
> Selection Path Priority Status
> 
> ------------------------------------------------------------
> 
> 0 /usr/lib/jvm/java-7-openjdk-i386/jre/bin/java 1071 auto mode
> 
> 1 /usr/lib/jvm/java-7-openjdk-i386/jre/bin/java 1071 manual mode
> 
> * 2 /usr/lib/jvm/jre1.8.0_71/bin/java 3 manual mode
> 
>   
> 
> 
> Press <Enter> to keep the default value [*] or type a selection number: 

press Enter

### **INTEGRATE ORACLE JAVA INTO THE SYSTEM**

I leave you two options, one easier and one harder:

#### 1.) Integrating java with right-click in file managers by creating the java.desktop file with nano using the Papirus theme icon

For this, see the following post:

**How to integrate Java OpenJDK with right-click in file managers** <https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-integrar-java-openjdk-con-clic-derecho-en-los-administradores-de-archivos.html>

#### 2.) Using the Oracle Java files

**Note:** Before starting, the following files come in the same ORACLE Java that we downloaded; remember the name of my folder and that I am using the 32-bit operating system. And it is better to make the following replacements in the text editor mentioned above  

**Integrate Icons:**  
Type the following command in the terminal; remember that you must change the name of the java folder (mine here is**jre1.8.0_71**) for yours:  

    sudo cp -r /usr/lib/jvm/**jre1.8.0_71** /lib/desktop/icons/ /usr/share/

**Integrate right-click for the file manager**  
Type the following command in the terminal; remember that you must change the name of the java folder (mine here is **jre1.8.0_71**) for yours:  

    sudo ln -s /usr/lib/jvm/**jre1.8.0_71** /lib/desktop/applications/sun-java.desktop /usr/share/applications/

After doing this, when you right-click on a java application there is a way to open it directly:  
![](images/image_015.webp)  
**Note:** If you look there, the corresponding icon also appears.  

### **Integrate the mime types into the system (Optional)**

If you want, you can read the [following](https://www.enmimaquinafunciona.com/pregunta/96583/agregar-tipos-mime-en-ubuntu-1404) and [this](https://help.ubuntu.com/community/AddingMimeTypes) too, but in short it is so that when you see a java application it is recognizable to the system and you see its icon  

Type the following command in the terminal; remember that you must change the name of the java folder (mine here is **jre1.8.0_71**) for yours:  

    sudo ln -s /usr/lib/jvm/**jre1.8.0_71** /lib/desktop/mime/packages/x-java-archive.xml /usr/share/mime/packages/
    sudo ln -s /usr/lib/jvm/**jre1.8.0_71** /lib/desktop/mime/packages/x-java-jnlp-file.xml /usr/share/mime/packages/

**Log out and log back in (this is optional and only so that the mime types are recognized)**  

**If you want to check the control panel**  
Separately, I should explain that ORACLE Java also has its own control panel, but to access it you do it manually; double-click the file explained here:  

How do I enable and view the Java Console for Linux or Solaris?  
<https://www.java.com/en/download/help/enable_console_linux.xml>

in my case this one:  

/usr/lib/jvm/**jre1.8.0_71** /bin/ControlPanel

**JAVA PLUGIN FOR WEB BROWSERS**  
If you want to use the ORACLE Java plugin, you can, but you must understand that they say there are security problems. This plugin is only available in ORACLE Java 7 and 8 versions. The instructions are on their page for Google Chrome and Firefox:  

**Enable a browser on Ubuntu Linux** (**You should review this**)  
<https://www.java.com/es/download/help/enable_browser_ubuntu.xml>

**ORACLE Java plugin for Chromium**  
Since I am using a 32-bit operating system and there is no Google Chrome (because they stopped supporting 32 bits and now it is 64-bit only), that is why I use Chromium, since it is the same thing (Google Chrome only makes tiny differences with it, but everything works as it does there). The following commands are exclusively for Chromium on my operating system; you must adapt them to yours, and for it to work correctly you must make sure the paths are right, because on my 32-bit system a folder named "i386" appears inside one folder and if you use a 64-bit operating system that name will not appear, so navigate there from the file manager:  

/usr/lib/jvm/jre1.8.0_71/lib/  

there, if you like, to make things easier you can use "Ctrl + F" and look for this file:  

libnpjp2.so  

and thus you can correctly write the path of where it is located, whether your operating system is 32 or 64 bits.  

Once you have the path properly defined, you must enter the three commands one by one and press ENTER on each of them (in the first one it will ask you to enter your password); do not skip the steps, if you skip them it will not work:  

    sudo -s

    cd /usr/lib/chromium-browser/plugins

    ln -s /usr/lib/jvm/**jre1.8.0_71** /lib/i386/libnpjp2.so

Here I include a screenshot of my terminal:  

![](images/image_016.webp)  

In the following image the symbolic link can be seen created (viewed from the dolphin4 file manager)  

![](images/image_017.webp)  

Now in the terminal type exit and ENTER to close it. Then restart the browser and test on a page that uses some java plugin, since that is what it is for.  

**ORACLE Java plugin for Firefox**  
However, you can use the native plugin that Firefox comes with for the OpenJDK Java runtime, which is the package: "icedtea-plugin", but if you want to use ORACLE's, it goes like this (recreate the path as above):  

    sudo -s

    mkdir -p /usr/lib/firefox-addons/plugins

    cd /usr/lib/firefox-addons/plugins

    ln -s /usr/lib/jvm/**jre1.8.0_71** /lib/i386/libnpjp2.so

Remember there is a security problem and you should not go around using the plugin on any web page that needs Java. Go to <https://www.virustotal.com/> and there, in the URL tab, check the page before using the plugin on this or that page if you do not trust it.  

**LEAVE YOUR OPERATING SYSTEM AS IT WAS**  
If you want to leave the operating system with the previous java you were using, I have made a separate tutorial to avoid confusion :

**Choose a java version if you have several versions installed from the terminal** <http://facilitarelsoftwarelibre.blogspot.com/2016/01/escoger-una-version-de-java-si-usted.html>

**Final Note: If you later want to open nautilus to look for something (it is an excellent thing-finder) you can open it by typing in the terminal: nautilus --no-desktop**  

**RECOMMENDED READING:**  
<http://askubuntu.com/questions/56104/how-can-i-install-sun-oracles-proprietary-java-6-7-jre-or-jdk>  
<https://askubuntu.com/questions/56104/how-can-i-install-sun-oracles-proprietary-java-jdk-6-7-8-or-jre>

God bless you
