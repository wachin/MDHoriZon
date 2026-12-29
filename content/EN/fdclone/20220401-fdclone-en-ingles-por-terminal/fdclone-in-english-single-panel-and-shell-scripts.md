---
description: "Set fdclone (terminal file manager) to English, use a single panel and run .sh scripts, and learn to exit the nano editor it opens, on MX Linux 21."
tags:
  - fdclone
  - terminal
  - file manager
  - nano
  - mx linux
alternate: ES/fdclone/20220401-fdclone-en-ingles-por-terminal/panel-y-scripts-sh
---
# How to set fdclone (file manager for the Terminal) to English (it is in Japanese and has no Spanish) + put it in a single panel + run .sh scripts

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/04/como-poner-en-ingles-a-fdclone.html

---

I needed a console file manager for Linux that had one panel, not two like some that exist, and this one does have a way to set only one panel, as well as how to run scripts   

And according to what I have seen, fdclone is for me the best file manager for the terminal

## INSTALLATION

    sudo apt install fdclone

**Note:** The following tutorial is made on 32-bit MX Linux 21 and fdclone version 3.01 

To start fdclone while in a terminal type:  

    fd

and it will open. Also if you are located in the terminal in some path it will open there   

## SET IT TO ENGLISH   

The most important options by default are in Japanese, and there is no Spanish, only English available:

![](images/image_001.webp)

those options in the image above are reached by pressing the key:

s

I put that image only so you can see that it is an Eastern language.  

and to set it to English, press on your keyboard:

Shift +e

![](images/image_002.webp)

and with the down arrow go all the way down to:

LANGUAGE

**Note:** It will take a little while to get there since there are several options   

and there you must press ENTER:  

![](images/image_003.webp)

by default it will be in UTF-8

![](images/image_004.webp)

now with the left arrow on your keyboard go to 英語 (that Kanji means: "English"):

![](images/image_005.webp)

by doing this the options are now in English:

![](images/image_006.webp)

Right, with the right or left arrows you can move to the other options:

![](images/image_007.webp)

to save the changes, go to "Save" (you can also reach each option by pressing the corresponding uppercase key on the keyboard,):

![](images/image_008.webp)

there with the down arrow go to "Save" and press ENTER:

![](images/image_009.webp)

when you press ENTER it says the following:

![](images/image_010.webp)

the file will be named:

~/.fd2rc

press ENTER again and it will ask you:

_Select the item to save. (Cancel with Space)_

which means:

_Select the item to save (Cancel with Space Bar)_  

![](images/image_011.webp)

and it is now saved:  

![](images/image_012.webp)

you can see it when showing hidden files in, for example, the Thunar file manager, in the following image in the list view in HOME:

![](images/image_013.webp)

## HOW TO USE  

I wanted it to work with a single panel and to run .sh scripts; for that you have to press on the keyboard:  

1: To set a single panel   
x: To run a binary file or script (being on top of it, of course)

## HOW TO EXIT NANO EDIT MODE IN A TEXT FILE, SCRIPT, ETC  

If you position yourself on a texto.txt, script.sh, markdown.md file or another file that can, for example, be edited separately with some text editor, that file can also be opened by nano

Example in the following script:

![](images/image_014.webp)

when you press ENTER it will enter edit mode, I can exit with: 

q

or if I want to edit with:

v  

![](images/image_015.webp)

and I have deleted some text from there that I did not want:

![](images/image_016.webp)

and to exit and save at the same time the fastest way is to press:

Ctrl + X

and it appears like this:

![](images/image_017.webp)

since it asks me if I want to save, I tell it yes, that is, I press the key:

s  

now it appears like this (there it warns me about the file it is going to be written to) and I press ENTER :

![](images/image_018.webp)

and it appears to me like this:

![](images/image_019.webp)

and as explained in the image above you exit with:

q  

And that is all for exiting and saving, or if you do not want to save you tell it no (in the previous step)  

**Note:** This happens with nano only here because it is inside fdclone  

God bless you

## RECOMMENDED READING  

FDclone exDebian  
<https://exdebian.org/wiki/fdclone>  

FDclone: Lightweight file manager | Desde Linux  
<https://blog.desdelinux.net/fdclone-gestor-de-archivos-ligero/>

How to Save and Exit in Nano Editor? [A Beginner's Guide]  
<https://monovm.com/blog/how-to-save-and-exit-in-nano-editor/>

Nano commands: and other essential shortcuts | Arsys  
<https://www.arsys.es/blog/comandos-nano>   
