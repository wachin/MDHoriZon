---
description: "Tutorial to configure Double Commander like Total Commander: folder sizes, unmounted disks, keyboard shortcuts and fonts."
tags:
  - double commander
  - total commander
  - file manager
  - keyboard shortcuts
  - linux
alternate: ES/Double-Commander/20181128-double-commander-como-total/configurar-atajos-y-vista
---
# Configure the Double Commander file manager like Total Commander

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2018/12/configurar-el-administrador-de-archivos.html

---

**Edited 2025-05-21:** Before switching to Linux I used a program on Windows called [Total Commander](https://www.ghisler.com/)(paid) as a file manager, and the important thing for me was that pressing the keyboard shortcut:  

"Shift + Alt + Enter"  

it showed me the size of folders and files, which is very useful for me to compare the size of the folders and files I have on the Laptop, to delete what is unnecessary, or very large files that I don't know are there _(**Note:** in Double Commander version 1.0.10 it already comes pre-configured by default so that this works as I expect, that is, you just have to use it)_  

And well, this is the tutorial to set up Double Commander(**Free**) like Total Commander (for Windows). It is worth noting that for me it would have been very difficult to switch to Linux (I use Ubuntu) without this program.  

# **Double Commander is Cross-Platform**

There is one for Linux (RPM packages "Fedora, openSUSE", DEB packages "Ubuntu, Debian, Mint etc.") and for Windows (there is also a Portable version) and for MAC OS X  

Choose the download according to your operating system:  

<https://sourceforge.net/p/doublecmd/wiki/Download/>  

![](images/image_001.webp)  

**For Linux**: This program should be in the Software Center whatever your type of Linux is; search for it there under the name "Double Commander" and install it.  

**Latest versions.-** You can download them from there; there are three version options:  

![](images/image_002.webp)  

if you use Ubuntu or another Debian-based Linux, see my guide to install [deb](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html)  

## Configure Double Commander 0.8.4 so it looks like Total Commander

After installing the program it shows folders in square brackets; if you don't like that (like me):  

![](images/image_003.webp)  

## Double Commander without brackets (Optional)  

do this, click on:

**Configuration -- > Options**  

![](images/image_004.webp)  
uncheck: "Show folder names in square brackets"  

![](images/image_005.webp)  

**Note:** For DoubleCommander version 0.9.1 the option is further down and in a new section:  

![](images/image_006.webp)  

and it will look like this:  

![](images/image_007.webp)  

### Automatically hide unmounted disks

This is useful if you have several partitions  

Likewise, clicking on "Configuration/Options" and clicking on "Behaviour"  

Check: "Automatically hide unmounted disks"  

![](images/image_008.webp)  

### View folder and file sizes sorted from largest to smallest or vice versa

To be able to show the folders sorted with their respective sizes when we use:  

Alt+Shift+Enter  

which shows the file sizes  

in versions earlier than 1.0.11 **by default** it is as shown in the following image:  

![](images/image_009.webp)  

but that configuration will not let us see the folders and files sorted, so we have to set it as it is in version 1.0.10, **set it like this:**

**sort as files and show first**  

![](images/image_010.webp)  

click Apply and OK  

**Note:** in version 0.9.1 the translation adds the word "los":  

![](images/image_011.webp)   

**Example**: I have some folders whose space usage I don't know; as you will see in the following image, at the arrow I point to, the folder does not show a size:  

![](images/image_012.webp)  

I press "Shift + Alt + Enter" and it shows me the size of the folders sorted from largest to smallest:  

![](images/image_013.webp)

It is also very useful to click on "Size", as I show in the following image below, click on that arrow:  

![](images/image_014.webp)  

so that the folders are sorted from largest to smallest, and vice versa.  

**Problem in antiX 19 with Shift + Alt + ENTER.-** This operating system uses IceWM by default and has many keyboard shortcuts added to it, and one of them collides with Shift + Alt + ENTER, so the solution is to change this keyboard shortcut for another one; in Double Commander click on:  

**Shortcuts** / **cm_CountDirContent** / **Shift+Alt+Enter**  

![](images/image_015.webp)  

and it appears like this:  

![](images/image_016.webp)  

and it ends up like this:  

![](images/image_017.webp)  

and on my computer keyboard I have set the following keyboard shortcut:  

![](images/image_018.webp)  

**Ctrl + Alt + M**  

which is not repeated with other shortcuts, and that's it, the problem I had is solved:  

![](images/image_019.webp)  

You can use another shortcut that you can make up, and if it is repeated, a message will appear there telling you that it is repeated.

**Also another Example Ctrl + Win + M**

![](images/image_020.webp)

### **SEARCH AS YOU TYPE (QUICK SEARCH)**

In new versions such as 0.8 and 0.9.1 and 1.0.11 you don't have to do anything; it comes pre-configured by default as shown in the following image:  

![](images/image_021.webp)  

but in earlier versions you must configure it as shown in the image above so that when you type a word you want to search for, it appears  

### **Make the toolbar icons larger**

If the program icons appear too small, click 1, and change in 2 and 3 and increase it a little, see the following image of version 0.8:  

![](images/image_022.webp)  

That is, what you will do is in "Appearance" change "Bar size", "Icon size"  

Click on **Apply**, **OK**  

In version 0.9.1 that part is already translated into Spanish:  

![](images/image_023.webp)  

**Changing the font**  
If you don't like the typeface (I don't like the one it comes with by default), follow the steps to select another:  

![](images/image_024.webp)  

click on Fonts:  

![](images/image_025.webp)  

there you can select the one installed on your PC; where the 1 is, you can search for it by name (if you know the name and if it is installed):  

![](images/image_026.webp)  

**Note:** In "Font style" be aware that there I have set it to "Normal" so that it does not end up italic or another style (this according to my personal taste). I have also noticed that in certain fonts the word "Regular" is used, which means "Normal" font (well, there you will look for the style to your taste)  

now then:  

![](images/image_027.webp)  

and then if you only want to change the font size click on:  

![](images/image_028.webp)  

**Font of the panel path too small.-** The following is the solution:  

![](images/image_029.webp)  

God bless you 
