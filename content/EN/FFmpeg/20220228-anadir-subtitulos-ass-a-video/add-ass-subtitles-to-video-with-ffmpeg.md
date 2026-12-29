---
description: "Add .ass subtitles to a video with FFmpeg, converting from .srt and enlarging the font with Aegisub so they read well on a phone."
tags:
  - ffmpeg
  - aegisub
  - subtitles
  - ass
  - video
alternate: ES/FFmpeg/20220228-anadir-subtitulos-ass-a-video/ffmpeg-y-aegisub
---
# Add .ass subtitles (if you have them in .srt you must convert them) to a video with FFmpeg (with Aegisub increase the font size)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/03/anadir-subtitulos-.ass-un-video-con.html

---

I downloaded a movie with Chinese audio and no subtitles; I need to add Spanish subtitles with a fairly large font size so I can watch that movie on my Galaxy J 5 phone  

## Requirements

### For Linux   

We need FFmpeg and Aegisub, install them:

    sudo apt install ffmpeg aegisub aegisub-l10n

or from Synapti, there search for those names.

### For Windows

### On Windows I have not done it, but the programs exist and so does how to install them; let me know if you try it on Windows:   

Download Aegisub (in Assets are the 32- or 64-bit .exe files, also portable ones)  
<https://github.com/Aegisub/Aegisub/releases>  

How to install FFmpeg on Windows 7, 8, 10  
<http://washingtonindacochea.blogspot.com/2018/12/como-instalar-ffmpeg-en-windows-7-10.html>   

## Convert the subtitle from .srt to .ass   

The subtitle I have (which I found searching on Google) to add to the movie is in .srt so I must convert it to .ass (this format has the ability to change several subtitle parameters) in order to increase the font size so that it is rendered with a custom size:

For that I will use the following command:  

ffmpeg -i "mi subtitulo.srt" "subtitulo convertido.ass"

where "mi subtitulo.srt" is the subtitle you have and "subtitulo convertido.ass" is the subtitle to convert  

### CONVERSION EXAMPLE

I have the following files and I want to add the subtitle to the video and have it converted to mp4:   

Big Brother (2018).mkv  
Big Brother (2018).srt

### srt to ass   

so in my case it is like this (with a right-click I have opened a terminal here; if you do not know how, see [this](https://facilitarelsoftwarelibre.blogspot.com/2020/02/abrir-terminal-aqui-con-administradores.html) tutorial)  

    ffmpeg -i "Big Brother (2018).srt" "Big Brother (2018).ass"

I put an image:

![](images/image_001.webp)

and it is converted:

![](images/image_002.webp)

**Note:** If you wish you can open the .ass file with some text editor, so that you can later observe that changes were made, or out of curiosity  

Open Aegisub to edit the subtitle:

![](images/image_003.webp)

on MX Linux 21 it appears like this:

![](images/image_004.webp)

now:

![](images/image_005.webp)

and double-click on default:

![](images/image_006.webp)

and the following are the values that I change:

![](images/image_007.webp)

you can change the ones you want  

**Tip.-** To change the font size more intuitively do it like this:

![](images/image_008.webp)

Example.- I am going to see how the video looks with the following values:

![](images/image_009.webp)

I click Apply, OK, and now:

![](images/image_010.webp)

and:

![](images/image_011.webp)

and in the previous window Close:

![](images/image_012.webp)

and Save like this:

![](images/image_013.webp)

and also we can now close Aegisub

And a change is observed in the file in Gedit (optional):

![](images/image_014.webp)

## Command to add a subtitle to a video

In my case I must put it like this:  

    ffmpeg -i "Big Brother (2018).mkv" -vf subtitles="Big Brother (2018).ass" "out.mp4"

you replace according to the files you have and whatever format it is (mkv, avi, mov, or even mp4 itself, etc), only change the names that are in quotes:

ffmpeg -i "Su pelicula.mp4" -vf subtitles="Subtitulo a procesar.ass" "out.mp4"  

Note: At the end in "out.mp4" you can put the name of the movie or video that is going to be created with something that distinguishes it from the other titles or names.

here I put an image:

![](images/image_015.webp)

and:

![](images/image_016.webp)

and now wait for it to render:

![](images/image_017.webp)

and then after about an hour:

![](images/image_018.webp)

the subtitle letters are quite large, that is how I want them so I can see them well from my phone  

God bless you

**BASED ON:**  

Editing subtitles easily done on Aegisub | Tutorial | Authôt  
**<https://www.authot.com/en/2018/11/09/editing-subtitle-aegisub/>**  

HowToBurnSubtitlesIntoVideo – FFmpeg  
<https://trac.ffmpeg.org/wiki/HowToBurnSubtitlesIntoVideo>  
