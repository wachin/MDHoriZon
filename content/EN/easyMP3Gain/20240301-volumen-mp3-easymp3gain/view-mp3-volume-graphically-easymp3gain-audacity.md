---
description: "Use easyMP3Gain to view the volume of several MP3 files graphically and Audacity 2.4.2 to fix those with low volume, plus low-latency kernel tips."
tags:
  - easymp3gain
  - audacity
  - volume
  - mp3
  - audio
alternate: ES/easyMP3Gain/20240301-volumen-mp3-easymp3gain/grafico-con-audacity
---
# How to see the volume of several mp3 files graphically with easyMP3Gain to know which of them I should fix with Audacity

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/como-ver-en-grafico-el-volumen-de-varios-mp3-con-easymp3gain-para-corregirlos.html

---

The following tutorial was made with Audacity 2.4.2. I have a collection of several mp3 files and I want to know which of them I need to fix the volume of, because I want all of them to have the same volume (sometimes it has happened to me that I am listening to a collection of audios from different sources and some of them have very low sound), generally the volume may be very low in some of them or very high rarely. To do this on MX Linux 21, easyMP3Gain is available in the repositories; in the following image you can see it already installed in Synaptic:

![](images/image_001.webp)

then I open it. In the following image I am going to drag a folder where I have my mp3 collection from Thunar to easyMP3Gain:

![](images/image_002.webp)

and it looks like this:

![](images/image_003.webp)

sorting the volume of the audios in easyMP3Gain:

![](images/image_004.webp)

in the following image I am opening:

Yo quiero más de ti

with Thunar:

![](images/image_005.webp)

the following is the waveform of Yo quiero más de ti:

![](images/image_006.webp)

I have drawn some red lines with Ksnip on the image below; for me the real volume of an audio is that, what is there:

![](images/image_007.webp)

Next I will raise the volume; in version 2.4.2 first select all with Ctrl + A and then:

Effect - Amplify

![](images/image_008.webp)

it looks like this:

![](images/image_009.webp)

**Note:** You can set 1, or 2, or 1.5 or more or even -1, or -2 and so on; you should see what value you need.

the resulting waveform looks like this:

![](images/image_010.webp)

it is fine for me in relation to the other audios, this is the volume I need (you will be able over time to know which volume is best for you according to your taste - it would also be good if you always had a reference audio open so that you can see its waveform and use it as a basis to set the volume of the other audios, since Audacity can open several at once-)

Then I click on:

**File - Export - Export as MP3**

and I look for the place where the original is and overwrite it  

**Note**: Maybe you wonder why I do not use easyMP3Gain to do this instead of Audacity; what happens is that for me Audacity is better because it is more accurate, since it is visually that I observe the middle part that I explain to you is the volume for me, and besides I can trim the beginnings or ends if there were a lot of unused space, and in addition to being able to make the intros go from less to more, that is, fade in or also fade out.

## I advise using a low-latency Kernel

When I press play on an audio, at least on my laptop and on a computer I built thanks to my cousin Paco giving me a Mainboard, Audacity has a delay while I click on Play and then when listening and so you cannot work, and the only solution at least on these computers that are old where I use 32 bit is to use a low-latency Kernel; here on 32-bit MX Linux I have installed and configured JACK, see the following entry:

**Install a Realtime Kernel from the Debian repositories, or the AV Linux Kernel on MX Linux, 21 antiX 21, to use with Jack Audio Connection Kit (JACK) + Ardour and its plugins**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

but doing this is quite complicated; if you use a 64-bit Operating System you can use [Ubuntu Studio](https://ubuntustudio.org/) or [AV Linux](https://www.bandshed.net/) and everything will be easier for you; you will only have to open QjackCtl, press Play and then open Audacity and choose JACK Audio Connection Kit:

![](images/image_011.webp)

God bless you
