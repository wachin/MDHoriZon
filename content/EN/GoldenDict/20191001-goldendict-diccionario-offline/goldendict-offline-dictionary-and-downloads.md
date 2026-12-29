---
description: "Install GoldenDict, the cross-platform offline dictionary, switch its UI to Spanish and download dictionaries from Babylon, WordNet and StarDict."
tags:
  - goldendict
  - offline dictionary
  - babylon
  - wordnet
  - stardict
alternate: ES/GoldenDict/20191001-goldendict-diccionario-offline/descargar-diccionarios
---
# GoldenDict, the best full offline dictionary for Linux, Windows and Mac OS + Dictionary Downloads

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/goldendict-el-mejor-diccionario-off.html

---

![](images/image_001.webp)

When I mostly used Windows, I used a program that is a dictionary, a very good one, called Babylon. When I started using Ubuntu I found GoldenDict, which for me is the best on Linux. It is offline: the dictionaries work without internet because they are installed on the computer. 

**GoldenDict Offline Dictionary formats**  
If you want to see which dictionary formats it supports, click on the following link:  
<https://github.com/goldendict/goldendict/wiki/Supported-Dictionary-Formats>  

**Cross-platform**  
GoldenDict is cross-platform: Windows, MAC OS X, Linux:  

**Windows XP, 7, 10**  
Download the most current one  
<https://github.com/goldendict/goldendict/wiki/Early-Access-Builds-for-Windows>  

**MAC OS X**  
Download the most current one  
<https://github.com/goldendict/goldendict/wiki/Early-Access-Builds-for-Mac-OS-X>  

**LINUX:**  
Install the program by typing in a terminal   

    sudo apt-get install goldendict

**Note**: This command above is for installing on Debian and systems based on it such as: Ubuntu, Linux Mint, Deepin., etc. And it can also be installed on distributions that use RPM package management such as Fedora, Red Hat, OpenSUSE, CentOS, Scientific, etc., but there they are other installation commands that you must research.  

## GoldenDict-NG

GoldenDict New Generation, they are developing it at:

<https://github.com/xiaoyifang/goldendict-ng>

**Note**: There are also versions there for [other operating systems](https://xiaoyifang.github.io/goldendict-ng/install/)   

I downloaded the AppImage and tested it on Linux Mint 21 Vanessa, but it freezes on me many times; I imagine the best thing will be to [compile it](https://xiaoyifang.github.io/goldendict-ng/howto/build_from_source/), but cmake 3.25 is needed and Vanessa has 3.22 and it can't be done. It's just that when it's like that it also depends on which Linux operating system the developer created the AppImage on for it to work well; most likely that's why it freezes, because it was compiled on a more up-to-date Linux operating system (**Note**: I made a post about the [compilation](https://facilitarelsoftwarelibre.blogspot.com/2023/10/tratando-de-compilar-goldendict-ng.html))  

## Setting the GoldenDict interface to Spanish

I don't know about you, but here the program shows up in English for me; I click on "Edit/Preferences"

![](images/image_002.webp)

and there click on "Interface language":

![](images/image_003.webp)

and there I look for my language:

![](images/image_004.webp)   

click the "OK" button and I must close the program as follows:

![](images/image_005.webp)   

and open it again  

And increase the font size if the letters are too small for you:  

![](images/image_006.webp)   

## Download the following dictionaries; they work on Linux, Windows, MAC OSX

Before installing the dictionaries, on whichever operating system you are using, create in a place you always know it will be there, a folder with the name:  

Goldendict-Diccionarios

**Note**: If you wish, give it another name, as long as you know that's the one, so you don't accidentally delete it.

in my case I'm using Linux and I created it inside a folder where I keep programs:

![](images/image_007.webp)   

I have it inside there (it must not be moved from there, wherever you have decided to keep it):

![](images/image_008.webp)  

## Babylon dictionaries

On a computer with Windows download the Babylon program:  

<https://www.babylon-software.com/>  

install it, and install the dictionaries you need, 

![](images/image_009.webp)

then download the dictionaries; for example, there are two that come there to install:

![](images/image_010.webp)

As of 2023 you must buy them to be able to copy them in bgl format

![](images/image_011.webp)

because there, as you can see in the image, if you don't buy them, the program converts them to another format that cannot be used (bdc)  

Once you have bought them, copy the files from the folder where the program saves them:

![](images/image_012.webp)

in the following image I am installing one and I have been able to put the installation folder on top so you can see:

![](images/image_013.webp)

and copy them to a pen drive (or if you have dual boot, with this you already know where the location is), and use those in Linux with GoldenDict (copying them into the respective place). I also remember that before the company had many dictionaries that it had put up for free on its website; if any of you have those, you can use them well because they are free. That, or otherwise, you can search the web, there are some there; search on Google:

"Dictionaries for GoldenDict"

### **English - Spanish - English Dictionaries | University of Granada, Spain**

Go to the following web address, University of Granada dictionaries for Babylon:  

<http://eubd1.ugr.es/babylonupdate.htm>

![](images/image_014.webp)   

when you click that button the following link appears:

<https://www.ugr.es/~alozano/babylonupdate.htm>

**Note**: This link may at some point not work, but always on the main page look for where the download button is and you will find it:

![](images/image_015.webp)

there click one of the links and download the bgl files, for example into the folder :  

Goldendict-Diccionarios  

**Note**: I advise you to create a subfolder inside with the name "Granada" and store it there:

![](images/image_016.webp)

and then do the same with the other link.  

**Note**: At this point the dictionary still cannot be seen in Goldendict; I explain that further down in "DICTIONARY INSTALLATION".

### Goldendict-WordNet

I have taken the following package from the Ubuntu packages and I have prepared it so you can use it easily on Windows and MAC OSX, and for that I have uploaded it to my GitHub account.  

Go to the following link:  

<https://github.com/wachin/goldendict-wornet_3.0-35>  

Note: There is the information of the original file that is in the Ubuntu packages; you can read it if you wish.  

and download by clicking on:

![](images/image_017.webp)

in this example I am on Linux and I am going to save the Zip in the folder where I have all my dictionaries, and there I will create a subfolder called "Wordnet" and store it there:

![](images/image_018.webp)

now I must go there from the file manager and extract it:

![](images/image_019.webp)

it depends on the operating system you are using what the option will be, as long as you extract it, then a folder will appear (If you want, you can delete the original .zip file)  

## Stardict Dictionaries

The following types of dictionaries can also be used in Goldendict. Go to the following page:  

<http://web.archive.org/web/20160616020540/http://abloz.com/huzheng/stardict-dic/dict.org/>  

in the following image I point out some interesting ones:  

![](images/image_020.webp)

and

![](images/image_021.webp)   

they are:  

- The Britannica Concise Encyclopedia  
- English Thesaurus (dictionary of synonyms)  

after downloading them, put them in the folder where all your dictionaries are and extract them  

**Note**: At the following address: <http://download.huzheng.org/> there are many more dictionaries for StarDict that are compatible with GoldenDict, but Spanish is not there; English and other languages are (most of the links are fine, a few of them are down).  

### GoldenDict does not work together with Kate, Calligra Words, Kwrite, to capture the text in the "search popup window" - SOLUTION

Also see the following post if you use the Kate, Write or Caligra Words text editor on Linux  

<https://facilitarelsoftwarelibre.blogspot.com/2020/01/goldendict-no-funciona-conjuntamente-con-kate.html>

## DICTIONARY INSTALLATION

In GoldenDict click on:  

**Edit/Dictionaries/**

![](images/image_022.webp)  

click on "Add" and look for the main folder where the dictionaries are and click on

![](images/image_023.webp)

and check "**Recursive** " then press the "**Rescan now** " button

![](images/image_024.webp)

it depends on the processing speed of your computer, it may take a little or a lot) and click on "Apply" and "OK"  

**Note**: If you later add another dictionary (to add a dictionary simply put it in the main folder or create a secondary folder and paste it there) you must "Rescan now" again.  

**SORTING THE DICTIONARIES**  
It is very useful to sort them; in my case I use Goldendict to translate words from English to Spanish and I put the Babylon ones first, but you can sort them however you want:

![](images/image_025.webp)

there click on the "Dictionaries" tab:

![](images/image_026.webp)   

and as you can see in that image above I am dragging the Babylon English-Spanish dictionary to put it first, and the same with the other one. And well, they have ended up like this:

![](images/image_027.webp)

And at the end "Apply" and "OK".  

## KEYBOARD SHORTCUTS

To look up a word on the fly that we are seeing, for example in LibreOffice, WPS Office Linux, a web browser and others, double-click on the word to select it and:  

hold down **Ctrl**

and press: **C** + **C**

and release **Ctrl**

**Note:** this is the keyboard shortcut that comes by default   

**Tested on:**

LibreOffice

[WPS Office Linux the 2023 update](https://facilitarelsoftwarelibre.blogspot.com/2023/11/wps-office-2019-version-11.1.0.11704-actualizacion-2023.html.html) (only that there is only a 64-bit version):

![](images/image_028.webp)

**Note:** This screenshot is from [Q4OS](https://facilitarelsoftwarelibre.blogspot.com/search/label/Q4OS).

- To show or hide the main window  

Ctrl+F11+F11

**Changing the keyboard shortcuts**  

The Ctrl + C + C keyboard shortcut doesn't work for me in Fluxbox, and it may not work well on some operating systems, but the good thing is that it can be changed; this is in:  

**Edit/Preferences/Shortcuts**  

to change it you only have to click on:

![](images/image_029.webp)

I have left it as:

Ctrl + Alt + C

since that shortcut is not taken in Fluxbox.  

And finally I leave you a video that I have prepared:  

VideoTutorial:   

[Watch the video on YouTube](https://www.youtube.com/watch?v=V-eAtKfUVtc)

God bless you  

**REFERENCES:**  
**Good offline dictionaries for GoldenDict**  
<https://askubuntu.com/questions/631376/good-offline-dictionaries-for-goldendict>  

**English <> Spanish Dictionary (Granada University, Spain)**  
<http://eubd1.ugr.es/>

**GoldenDict | Dictionaries**  
<http://goldendict.org/dictionaries.php>
