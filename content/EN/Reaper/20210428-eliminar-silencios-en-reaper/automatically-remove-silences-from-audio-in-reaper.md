---
description: "How to automatically remove silences from audio in Reaper with Auto trim/slip items and adjust Threshold and Hysteresis."
tags:
  - reaper
  - audio editing
  - silence removal
  - audio
alternate: ES/Reaper/20210428-eliminar-silencios-en-reaper/audio-automatico
---
# How to automatically remove the silences from an audio in Reaper

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/como-eliminar-automaticamente-los.html

---

The following tutorial follows the instructions in:

**How to automatically remove silences from a video**  
<https://youtu.be/GzMy0q6A-XE>  

![](images/image_001.webp)

which is useful to me because I have the following audio of a sermon **_(the video is made for a video but it is the same, it can also be done for an audio and it is not necessary to install the ffmpeg stuff)_** that has many blank spaces where nothing is said, there is no sound there, and these are the steps in images

## INSTRUCTIONS

Have the audio loaded in Reaper; if you do not know how, in the option

insert / Media

there you will look for the audio and it should look something like this:  

![](images/image_002.webp)

zoom in with the tools:

![](images/image_003.webp)

now what you have to do is click on:

[Actions / Show action list... ](https://youtu.be/GzMy0q6A-XE?t=254)  

![](images/image_004.webp)

and there type 

auto trim

like this:

![](images/image_005.webp)

and choose the item:

Auto trim/slip items (remove silence)...

![](images/image_006.webp)

you must uncheck:

Preserve timing of non-silent areas  

then in the video he clicks on 

Process  

![](images/image_007.webp)

but the audio when listening to it is left with the cuts too close together:

![](images/image_008.webp)

it does not turn out as I want, so I press 

Ctrl + z

to undo what I did.

And there in the video on YouTube the YouTuber explains that one can vary the values, so I vary the following and for me the best is like this: 

Threshold -25  
Hysteresis -38  

![](images/image_009.webp)

after it is processed you have to export it like this:

File / Consolidate/Export tracks  

![](images/image_010.webp)

and there if you want you can change the parameters:

![](images/image_011.webp)

The original audio was 48:30 minutes long and thanks to Reaper it ended up at 38:29   

God bless you
