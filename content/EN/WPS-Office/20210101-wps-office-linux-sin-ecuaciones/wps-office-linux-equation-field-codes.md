---
description: "How to enable equation field codes in WPS Office Writer for Linux to insert fractions and radical numbers without Equation Editor."
tags:
  - wps office
  - equation editor
  - field codes
  - wine
alternate: ES/WPS-Office/20210101-wps-office-linux-sin-ecuaciones/insertar-codigos
---
# WPS Office Linux version does not have the Equation Editor tool like it does on Windows, but it does have a way to insert codes

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/01/wps-office-linux-version-no-tiene-la.html

---

WPS Office on Windows has the Equation Editor tool:

![](images/image_001.webp)

as you can see, it even shows how to insert examples of many formulas.

And it even has the tool in the Ribbon: 

![](images/image_002.webp)

but on Linux that tool does not exist, at least so far (maybe someday).  

## **Equation Editor can be run on Linux with Wine**  

The .exe executable files of that software on Microsoft Windows are inside the following path ([you must have enabled viewing hidden Windows folders](https://es.ccm.net/faq/4686-como-ver-archivos-y-carpetas-ocultos-en-windows-7)):  

C:\Users\tuusuario\AppData\Local\Kingsoft\WPS Office\11.2.0.9906\office6\mui\default\resource\ksee   

![](images/image_003.webp)

there is the following folder and files:

Fuentes  
ee3.dsc  
EqnEdit.exe  
Editor de ecuaciones.chm

**Note:** you can open the Windows help file on Linux with: [xchm or kchmviewer](https://facilitarelsoftwarelibre.blogspot.com/2021/01/ver-archivos-de-ayuda-de-programas-de.html)

In the following image on Linux, I have that folder from the Windows version of WPS Office with the executable:

EqnEdit.exe

working on Linux with wine:   

![](images/image_004.webp)

**Note:** You can get the program from Windows if you have installed WPS Office. Look in the path mentioned above.  

This software was made by:  

<http://www.dessci.com>  

**Note:** I don't know if in the future they will ask that company to make a version for Linux.  

You can run it on Linux with wine, but the generated formulas (that you write) cannot be inserted into WPS Writer and this tool has no way to export the formula language of the content code to a file to see the code. But there is a way to enter that in the WPS Office Linux version and that is with codes:

## **Enter fractions and radical numbers in WPS Office Writer Linux by enabling equation field codes**

According to this tutorial: <http://help.wps.com/articles/how-to-enter-fraction-and-radical-number-in-writer> to enable "**Toggle Field Codes** " (Field Codes Toggle) you must use the keyboard shortcut:  

Ctrl + F9  

now the following appears:

![](images/image_005.webp)

then in the generated field enter (or paste but without formatting):  

eq \f(3,4)  

Next, right-click with the mouse and select "Toggle Field Codes" (Toggle field codes) in the context menu:

![](images/image_006.webp)

now you see a fraction:

![](images/image_007.webp)

And on that web page it said the following example:

![](images/image_008.webp)

to do that enter:  

eq \ r (3,2)  

with right click:

![](images/image_009.webp)

and edit:

![](images/image_010.webp)

and they appear:

![](images/image_011.webp)

and I am going to enter this in the same place:

eq \f(3,4 ) eq \r(3,2)   

![](images/image_012.webp)

and the word "eq" appears repeated:

![](images/image_013.webp)

so delete this second word in the field code:  

eq \f(3,4) \r(3,2)   

![](images/image_014.webp)

and now it is ok:

![](images/image_015.webp)

Now another example:  

eq × = \f(13 × 7,201 ÷ 6 ) ÷ \r(4, 2 ÷ 3)

![](images/image_016.webp)

And when toggling field codes:

![](images/image_017.webp)

To do that and other things such as inserting symbols like: × and ÷ and others, use the following tool in WPS Office:

![](images/image_018.webp)

**And the rest of the codes?**  

I don't know the language in which these codes are written, I have tried to search the internet for a manual to be able to write the formulas in code but I can't find it anywhere. For now what I am going to do is write to the developers because there on that page it says that you can write to them:

![](images/image_019.webp)

I wrote to them but they have not answered me. For now I have taken the ones that can be obtained in the Windows version:

Also help yourself with ASCII codes

**How to insert special (ASCII) characters on Linux Mint, Debian, Ubuntu, Deepin, and other Linux**  
<https://facilitarelsoftwarelibre.blogspot.com/2018/01/como-insertar-caracteres-ascii.html>  

By the way I made this post in English at (that's why the WPS Office interface is in English since it is difficult for me to repeat all the images again):

**Enabling equation editor in kingsoft wps office suite - Ask Ubuntu**  
<https://askubuntu.com/a/1308571/145772>

and at:

**16.04 - WPS-Office equation editor - Ask Ubuntu**  
<https://askubuntu.com/a/1308574/145772>   

God bless you   
