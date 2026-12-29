---
description: "Install auto-editor on 64- and 32-bit Linux to automatically cut the spaces without audio from a video, using pip3 and ffmpeg."
tags:
  - auto-editor
  - video editing
  - ffmpeg
  - command line
alternate: ES/Auto-Editor/20210601-instalar-auto-editor-para-video/recortar-espacios-sin-audio
---
# How to install auto-editor to cut the spaces where there is no audio in a video - 64 and 32 bits

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/06/como-instalar-auto-editor-para-recortar.html

---

The following is a translation of the [program description](https://github.com/WyattBlue/auto-editor) from:

![](images/image_001.webp)

> Auto-Editor is a command-line application to edit video and audio automatically by analyzing where the silent sections are and cutting them.
> 
> Before doing the actual editing, it first trims out the "dead space" that is usually just silence. This is commonly known as the "first pass". Cutting all this dead space is a boring task, especially if the video lasts 15 minutes, 30 minutes or even an hour.

## VIDEO TUTORIAL  

[Watch video on YouTube](https://www.youtube.com/watch?v=QyJAnW1Q58w)

## auto-editor for 64 bits:

Tested on antiX 19 64-bit  

## Installing Dependencies  

Put in the terminal:

    sudo apt install python3-pip libavformat-dev ffmpeg

then put:

    pip3 install --upgrade pip

and then 

**Installation**  

     pip3 install auto-editor

and that will install the program in:

.local/bin/

If at some point you want to uninstall it put it like this:

**Uninstallation**

Put in the terminal:**  

     pip3 uninstall auto-editor

## Test run

To make it work you can download the demo video:

<https://github.com/WyattBlue/auto-editor/blob/master/example.mp4>

then wherever you have downloaded the video, go into that path in a terminal and put:

    python3 -m auto_editor example.mp4 --frame_margin 7

and another modified video will be created, which weighs less and where all the spaces that had no audio have been cut

and to do the same with your video just change the name example.mp4 to the name of your video. If your video has blank spaces at the ends put it in quotes, for example "mi video a procesar.mp4"   

## auto-editor for 32 bits

Tested on MX Linux 19 32-bit, but on a 32-bit Operating System you cannot convert large videos.

For the 32-bit version you must install:

    sudo apt-get install libavformat-dev ffmpeg

There is a version of auto-editor that I tested that worked well for me on 32 bits (there may be another one there that works), you must download the source code from:

<https://github.com/WyattBlue/auto-editor/releases/tag/20w53a>  

unzip the source code and enter** from the terminal into the path inside the folder and put the example code:

    python3 -m auto_editor example.mp4 --frame_margin 7

and to do the same with your video just change the name example.mp4 to the name of your video. If your video has blank spaces at the ends put it in quotes, for example "mi video a procesar.mp4" 

**Note:** In antiX and MX Linux Python 3 comes installed by default

**Based on:**

**auto-editor/installing.md at master · WyattBlue/auto-editor · GitHub**  
<https://github.com/WyattBlue/auto-editor/blob/master/articles/installing.md>
