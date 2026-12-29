---
description: "Guide to install Microsoft Windows fonts on MX Linux, Mint, Ubuntu or Debian and improve compatibility with Office documents."
tags:
  - fonts
  - microsoft windows
  - linux
  - mx linux
  - libreoffice
alternate: ES/Fuentes/20181101-fuentes-de-microsoft-windows/instalar-en-linux
---
# Install Microsoft Windows fonts on MX Linux, Mint, Ubuntu, Debian, etc for compatibility of Microsoft Office files in LibreOffice, WPS Office

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/11/instalar-fuentes-de-windows-en.html

---

2025-07-30 Review: If you use Linux and you are given a file made in Microsoft Office and you open it in [LibreOffice](https://www.libreoffice.org/download/download-libreoffice/) or [WPS Office](https://www.wps.com/) (or another office editor such as OnlyOffice or SoftMaker FreeOffice) you will notice that many times the fonts do not fit as they were in the original, or the places where things are get changed, or ugly fonts appear in WPS Office. It is as if the document fell apart; this is often because the fonts with which the original file was made are not installed. The solution to display documents well in case the font type is not installed on your Linux Operating System is to install the Windows Fonts

This will also be useful for Graphic Design with Inkscape or another

## **SOLUTION 1.- Copy the fonts from a Windows computer**

This method is the easiest and will install everything you need. To do it, on a Windows computer (it can be yours or at an internet cafe) go to the folder:

C:

the following are images:

![](images/image_001.webp)

and it must be here:

![](images/image_002.webp)

as you will see, inside the “Windows” folder is the “Fonts” folder, go in there and with the file manager, click on a font and select all the files with “**Ctrl + E** ” and copy with the right click:

![](images/image_003.webp)

by doing this you will copy all the font files, and on a pendrive create a folder with a name such as “FuentesWindows”:

![](images/image_004.webp)

and paste them inside that folder you have created:

![](images/image_005.webp)

# Installing fonts on Linux

In many old guides it is recommended to copy the Windows fonts to the personal folder `~/.fonts`.  
This **is still functional in 2025**, but the Fontconfig configuration file on Debian 12:

/etc/fonts/fonts.conf

clearly indicates:

    <dir prefix="xdg">fonts</dir>
    <!-- the following element will be removed in the future -->
    <dir>~/.fonts</dir>

![](images/image_006.webp)

This means that `~/.fonts` **will be removed in the future**, and the recommended location according to the **XDG Base Directory** standard is:

    ~/.local/share/fonts

Therefore, if you install fonts only for your user, it is better to use that recommended path to start getting used to it

## Installing fonts only for your user (without touching the system)

To install fonts only for your user account, you can save them in the recommended folder:

    ~/.local/share/fonts

> **Note:** The `~` symbol represents your personal folder (for example: `/home/tuusuario/`).

### 1. Create the folder automatically (quick method)

Open a terminal and write the following command:

    mkdir -p ~/.local/share/fonts

This command creates the entire necessary path.

  * The `-p` option makes it **create the missing folders** without giving errors if they already exist.

### 2. Create the folder manually (without using the terminal)

If you prefer to do it graphically:

  1. Open your **file manager**.  
  2. Press `Ctrl + H` to show the **hidden folders** (on Linux folders that start with a dot `.` are hidden).  
  3. If the `.local` folder does not exist, create it:

     * Right click → **Create folder** → write `.local`  

  4. Inside `.local`, create another folder called `share`.  
  5. Inside `share`, create another folder called `fonts`.

The final path should look like this:

    /home/tuusuario/.local/share/fonts

### 3. Copy the fonts

Copy all the Windows font files (`.ttf` or `.otf`) and paste them into that folder. You can create subfolders inside `fonts` if you want to organize your fonts (for example: `windows`, `personal`, etc.).

* * *

### Advantages of this method

  * You do not need administrator permissions.
  * The fonts apply only to your user (other users of the system will not see them).
  * It is the currently recommended way (the old folder `~/.fonts` still works, but it is marked to be removed in the future).

## Installing fonts for the whole system

If the computer has **several users** and they all need the Windows fonts, they must be installed **for the whole system**.

### Where do the system fonts go?

The system fonts on Linux are saved in:

/usr/share/fonts/truetype/

We can create a new folder, for example:

/usr/share/fonts/truetype/windows

and inside it paste all the Windows fonts.

### How to copy the fonts without using the terminal?

To move files to that folder we need administrator permissions. There are several ways to do it graphically:

#### 1. Using **Krusader**

**a.)** Install Krusader (if you do not have it):

    sudo apt install krusader

**b.)** Run Krusader as superuser:

    sudo krusader

**c.)** Navigate to the folder where you have the Windows fonts and copy them.

**d.)** Open a tab with “`Ctrl + T`” and go to “`/usr/share/fonts/truetype/`”, create the `windows` folder and paste the fonts there.  
_(You can also do it using the other panel instead of creating a tab)._

#### 2. Using **Double Commander (GTK or QT)**

**a.)** Install Double Commander:

    sudo apt install doublecmd-gtk

or if you use KDE Plasma or LXQT:

    sudo apt install doublecmd-qt

**b.)** Run Double Commander with superuser permissions:

    sudo doublecmd-gtk

or:

    sudo doublecmd-qt

**c.)** Copy the fonts to `/usr/share/fonts/truetype/windows`.

## Tips for using the file manager as superuser

  * **Be very careful** not to delete or move folders or files of the operating system. If you delete or move something critical, the system may stop working and it might be necessary to reinstall it.
  * **Do not open your personal files (images, documents, etc.)** from the file manager run as superuser. This is because the program that opens those files can inherit superuser permissions and change their ownership, causing you to later not be able to access them from your normal user.
  * **Close the file manager when you finish using it as superuser.** Leaving it open can be dangerous because, when coming back later and forgetting that it still has administrator permissions, you could delete or move something important without realizing it.

## Updating the font cache (optional)

After copying the fonts, it is recommended to update the font cache:

    sudo fc-cache -fv

### Verify the installation

Open a program such as LibreOffice, GIMP or Inkscape and check whether the newly added fonts appear.

### 🔁 When is `fc-cache -fv` actually needed?

  1. **When you install fonts in non-standard directories**, such as one you created manually or that is not automatically recognized.
  2. **When you make automated scripts or installations without an active graphical session**, for example on servers or mass installations.
  3. **When a specific program does not detect the new font**, despite restarting it.
  4. **When you have problems with corrupt fonts, old cache or conflicts**, and you need to regenerate the entire font cache.

### ✅ SUMMARY

When you install a font in standard directories such as:

  * `~/.fonts` (obsolete but still functional on many systems)
  * `~/.local/share/fonts` (recommended for per-user installations)
  * `/usr/share/fonts` (for the whole system)

the system automatically detects the `.ttf`, `.otf`, etc. files. Most modern desktop environments and programs (such as LibreOffice, GNOME, KDE, etc.) **use `fontconfig`**, which usually automatically monitors changes in those directories.

LibreOffice, when restarted, reloads the available fonts through `fontconfig`, which is why they already appear without doing anything.

### 📜 A little history

For a long time, the “de facto” place to install fonts at the user level was:

  * `~/.fonts` (that is, a `.fonts` folder in your personal directory)

This method worked well and was the most documented on distros such as Debian, Ubuntu, etc., since before 2010. Many old tutorials (and still several current ones in 2025) continue to recommend this path.

* * *

### 🆕 What changed?

Starting with the **XDG specifications** (X Desktop Group), distributions began to migrate to a more standardized structure for user files. In that structure:

  * User data is stored in `~/.local/share/`
  * Therefore, the **per-user fonts** are installed in:

    ~/.local/share/fonts

This change was adopted gradually, and **`fontconfig` since modern versions (such as the one that comes with Debian 12)** automatically recognizes and monitors that path as valid for fonts.

## 📌 Optional: Install a GUI to manage fonts

If you want to see, enable or disable fonts easily, install **Fontmatrix**:

    sudo apt install fontmatrix

Then open it from the menu and check your installed fonts.

If the fonts do not look good, you must configure the visible fonts

Click on:

**Edit > Preferences**

Click on:

**Display > Default font size**

and put for example:

**10**

this number is an example and depends on how the fonts look on your monitor. Click on Close and also close Fontmatrix and open it again and the change will be seen

You can also see my tutorial:

**Install FontMatrix and configure it on Debian 12**  
<https://facilitarelsoftwarelibre.blogspot.com/2025/02/instalar-fontmatrix-y-configurarlo-en-debian-12.html>

* * *

## Additional tips

  * If you share documents with Windows users, only use Windows fonts to make sure they open on another computer, for example when a person is doing a thesis and must share files with other students, or when you are going to print some graphic design file such as an .svg converted to pdf and you take it to be printed at a print shop. Or any file that you are going to open on another computer, make sure the font is there too or take it on a pendrive and install it on that computer so they can be viewed.

# References

**Linux Font Equivalents to Popular Web Typefaces | Jon Christopher**  
<https://jonchristopher.us/blog/linux-font-equivalents-to-popular-web-typefaces/>

**How do I install fonts?**  
[how-do-i-install-fonts](https://askubuntu.com/questions/3697/how-do-i-install-fonts)

**Add an additional typeface for individual users**  
[fonts-user.html.es](https://help.gnome.org/admin/system-admin-guide/stable/fonts-user.html.es)

**Font configuration (Spanish)**  
[Font_configuration_%28Español%29](https://wiki.archlinux.org/title/Font_configuration_%28Español%29)

## SOLUTION 2.- Download the fonts uploaded to the internet

I found the following download:

### From Github

<https://github.com/FSKiller/Microsoft-Fonts.git>

**Note:** I made a Fork of this repository with explanations, it is explained after this one.

To download it click on Code and download the Zip (if you do it this way the hidden .git folder will not be present, which takes up a lot of space):

![](images/image_007.webp)

unzip it and put it in .fonts

### My Fork

also I made a fork and put many explanations on it, you can see at:

<https://github.com/wachin/Microsoft-Fonts>

To install it more easily put in the terminal:

    mkdir -p ~/.local/share/fonts/Microsoft-Fonts
    git clone https://github.com/wachin/Microsoft-Fonts
    rm -rf Microsoft-Fonts/.git
    mv Microsoft-Fonts/* ~/.local/share/fonts/Microsoft-Fonts/
    rm -rf Microsoft-Fonts
    echo "Dios les bendiga"

this command will also delete the .git folder which contains a lot of space that we do not need. And also read the descriptions that I put in Spanish in my Fork:

**Readme in Spanish**  
<https://github.com/wachin/Microsoft-Fonts/blob/main/README_ES.md>

**Text of the fonts with their names**  
<https://github.com/wachin/Microsoft-Fonts/blob/main/01%20Text%20with%20fonts%20and%20their%20names.pdf>

![](images/image_008.webp)

### **Download from w7df.com**

Go to the following page:

<https://www.w7df.com/p/windows-10.html>

![](images/image_009.webp)

download the file and unzip it and put the folder in .fonts (do not worry that inside there is another folder, the system will recognize them anyway, but if you wish you can move the contents of the second folder to the first one).

## SOLUTION 3.- Install some Windows fonts from the ttf-mscorefonts-installer package

If perhaps you do not want to use the previous method you can install a few Windows fonts from the ttf-mscorefonts-installer package, the following is a list of the fonts that this package will install:

**List of the fonts**

  * Andale Mono
  * Arial Black
  * Arial (Bold, Italic, Bold Italic)
  * Comic Sans MS (Bold)
  * Courier New (Bold, Italic, Bold Italic)
  * Georgia (Bold, Italic, Bold Italic)
  * Impact
  * Times New Roman (Bold, Italic, Bold Italic)
  * Trebuchet (Bold, Italic, Bold Italic)
  * Verdana (Bold, Italic, Bold Italic)
  * Webdings

Put the following command in the terminal for the installation (Note: If you already had PlayOnLinux or Wine installed, you will already have installed it)

    sudo apt-get install ttf-mscorefonts-installer

That package has that name on Ubuntu and on Debian. You can verify that at:

<https://packages.ubuntu.com/ttf-mscorefonts-installer>

<https://packages.debian.org/ttf-mscorefonts-installer>

**Note:** This means that you can install it on Operating Systems based on them.

the package will install the fonts in:

/usr/share/fonts/truetype/msttcorefonts/

![](images/image_010.webp)

**Note:** This view is in the thunar file manager.  
If you read in list view (this in thunar) there they are installed and the font name is observed in “Type”:

![](images/image_011.webp)

**Note 1:** Not all font names are seen in “Type”

## SOLUTION 4.- Install Power Point Viewer

If you do not want to use the first method to have the Windows fonts and you have used the previous installation, you can install the following ones from the Power Point Viewer installer

**List of fonts that it will install:**

Corbel  
Constantina  
Consolas  
Candara  
Cambria  
Calibri

This executable “**Power Point Viewer** ” is no longer available for download on the Microsoft page, you must download it from one of these three addresses:

**DOWNLOAD:**

**Download PowerPoint Viewer 14.0.4754.1000 - FileHippo.com**  
<https://filehippo.com/es/download_powerpoint/>

**PowerPoint Viewer | Release downloads and software reviews | CNET Download.com**  
<http://descargar.cnet.com/PowerPoint-Viewer/3000-2075_4-75450958.html>

**Note:** It is possible that the links will someday go down, so you will have to look for others.

**To extract the contents of that .exe executable use the archive manager**

This works for me on MX Linux 19, it may work on another type of Linux. In Thunar you only have to right-click the executable:

![](images/image_012.webp)

then extract the .cab

![](images/image_013.webp)

depending on your Linux system some option will appear, whatever it is save what is going to be extracted to some folder:

![](images/image_014.webp)

and now you must find the folder where it extracted the .cab file, open it with the archive manager:

![](images/image_015.webp)

and extract its contents there:

![](images/image_016.webp)

**You can also use peazip**

This program is not in the repositories, you have to download it from:

<https://github.com/peazip/PeaZip/releases/>

or:

<https://sourceforge.net/projects/peazip/files/>

**PeaZip**

There are some versions of 64 or 32 bits, or for both 64 or 32 bits, I installed on MX Linux 19 32-bit the following version:

**PeaZip 7.2.1**

On page 4

<https://github.com/peazip/PeaZip/releases?page=3>

![](images/image_017.webp)

that version is for both architectures, it is the last of that type that I found, from there the new ones are only for 64 bits

Install it with gdebi, if you do not know how to do it see this [tutorial](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html).

Once PeaZip is installed look for it among your applications and open it:

![](images/image_018.webp) In this version to put it in Spanish click on:

**options - localization**

choose the Spanish language:

![](images/image_019.webp)

in this version you close it and when it starts again they will already be in Spanish (in future versions they may improve that)

Now unzip the file you downloaded (60.3 MB)  
To do it look for it with PeaZip, it must be in downloads: ![](images/image_020.webp)

double-click the .cab

![](images/image_021.webp)

click on extract

**Note**: Be careful if you click on any of the files inside because then only that one would be selected.

![](images/image_022.webp)

You must check extract into a new folder and click on OK:

![](images/image_023.webp)

and the contents are extracted to:

![](images/image_024.webp)

inside there are all the .ttf

![](images/image_025.webp)

in the image above in Thunar I am in the Details view and I have clicked on the “Type” option so that the files are sorted by type and thus be able to select each one of the .ttf, that is, all the fonts that I am going to take from there and put in another folder with a name for example:

Power Point Fonts

to be able to put them in

~/.local/share/fonts/

However, with the file manager you use, you must sort them by type and then cut them and put them in another folder with some name and paste them in the .fonts folder

And do not forget that for them to be available in the programs where you need them such as: LibreOffice, WPS Office, Inkscape, Gimp, etc, if you had the program open you must close it and open it again so that the font appears available.

God bless you

I advise you to see the following entry:

**How to install fonts on Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2021/01/como-instalar-fuentes-tipograficas-en-linux.html>

**IMPORTANT READINGS (only in English)**

**Install Free Office 2007 Fonts for Linux and XP - OpenOffice.org Ninja**  
<https://www.oooninja.com/2008/01/calibri-linux-vista-fonts-download.html>

**Metric Equivalent Fonts and Font Substitution - OpenOffice.org Ninja**  
<https://www.oooninja.com/2008/02/metrical-equivalent-fonts-and-font.html>

**Fonts - ArchWiki**  
<https://wiki.archlinux.org/index.php/fonts>

**Microsoft fonts - ArchWiki**  
<https://wiki.archlinux.org/index.php/Microsoft_fonts>

**[SOLVED] ttf-mscorefonts-installer reinstall**  
<https://ubuntuforums.org/showthread.php?t=2286648>
