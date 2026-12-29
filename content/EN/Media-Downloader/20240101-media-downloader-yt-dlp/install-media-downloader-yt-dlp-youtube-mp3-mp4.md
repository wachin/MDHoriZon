---
description: "Install Media Downloader and yt-dlp on MX Linux, Ubuntu and Debian to download audio as mp3 and video as mp4 from YouTube and other platforms."
tags:
  - media downloader
  - yt-dlp
  - youtube
  - mp3
  - mp4
alternate: ES/Media-Downloader/20240101-media-downloader-yt-dlp/descargar-mp3-mp4
---
# Install "Media Downloader" and "yt-dlp" to download audio (in mp3) and video (mp4) from YouTube on MX Linux, Ubuntu, Linux Mint and others

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/01/descarga-videos-y-audios-de-youtube-con-media-downloader-en-mx-linux.html

---

Media Downloader is a graphical interface that uses yt-dlp (a command-line program) to download videos and audio from YouTube, Facebook, Instagram, TikTok, Twitter and various sites. With this tutorial you will have the information needed to install:

  * Media Downloader
  * yt-dlp

### Installing the latest version of yt-dlp on Ubuntu

Install it from:

    sudo add-apt-repository ppa:tomtomtom/yt-dlp
    sudo apt update
    sudo apt install yt-dlp

with this it will be installed; if you wish, you can check the packages at:

<https://launchpad.net/~tomtomtom/+archive/ubuntu/yt-dlp>

![](images/image_001.webp)

**Checking the deb for security.-** Browse until you find the deb file for your Ubuntu version, download it, and from a web browser go to [www.virustotal.com](http://www.virustotal.com), log in and if you don't have an account create one, and upload the file.   

### Installing yt-dlp on MX Linux, antiX or Debian-based systems with this repository installed

As of May 2025, the MX Linux 23 repositories (Debian 12 base) have an updated version from this same year; install it like this:

    sudo apt install yt-dlp

for those using a Debian operating system, you can install the MX repository like this:

**Install the MX Linux repository on Debian 12, 11, 10 and Linux operating systems based on it** <https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html>

read that post; there you will find explanations that yt-dlp may be in the testing repositories and later move to the stable ones (there you can find it in Synaptic); an updated version can even be found in Debian Backports. It all depends on where the latest version is available — that is where you will be able to install it.

**Updating on MX Linux and its derivatives with antiX, AV Linux MXe.-** Update like this:

    **yt-dlp --update  
    **

**Note:** If someone only wants to use yt-dlp from the terminal, see [this tutorial](https://facilitarelsoftwarelibre.blogspot.com/2025/04/como-instalar-yt-dlp-en-termux-para-descargar-vieos-audios-de-youtube-y-otros-sitios.html). (you can also download videos and audio using only the terminal)

### Installing Media Downloader

Media Downloader is available for several Linux distributions, at the following OpenSUSE Software link:

[https://software.opensuse.org//download.html?project=home%3Aobs_mhogomchungu&package=media-downloader](https://software.opensuse.org//download.html?project=home%3Aobs_mhogomchungu&package=media-downloader)

![](images/image_002.webp)

the list shows: Debian, Fedora. openSUSE, Raspbian

I have tested this tutorial on:

  * MX Linux 21 (based on Debian 11)
  * MX Linux 23 (based on Debian 12)
  * Debian 12 LXQt version

## Install Media Downloader from OpenSUSE Software

Search according to your distribution, follow the instructions and install it; for example, I'm going to install it on Debian 12:

![](images/image_003.webp)

Now you have to open Media Downloader; search for it under the following name:

**media downloader**

or

**Descargador de medios**

and open it from your applications:

![](images/image_004.webp) **Note**: The image above is from xfe4-appfinder on MX Linux 21 where I installed the Fluxbox window manager.

When the program opens, it will check the other programs it needs; in the image below you can see that I have aria2 installed, but that is optional, since supposedly one can use it instead of yt-dlp to download things. At the bottom of the tutorial I have put some explanations of how to install it:

![](images/image_005.webp)

**Note:** **Media Downloader** will always check on startup, and by default the one we need, "**yt-dlp** ", will be in "**Engine Name** " (and from what I have read, supposedly another engine such as aria2 can be used, but I don't use it).

### How to download a YouTube video?

Paste a link to a YouTube video and click Download:

![](images/image_006.webp)

the video will be downloaded by default in HOME (but you can click the folder and look for another place to download it)

![](images/image_007.webp)

Also, the program can be set to Spanish there, in:

-> Configure > Select Language

![](images/image_008.webp)

The image below shows a video downloaded in HOME, which is the default path:

![](images/image_009.webp)

**Note:** You can see in the image above that the file ends in:

**.webm**

that is because that video was available to download that way; other videos may be downloadable with another extension, but if you want the videos the program downloads to always be in mp4:

## Download other video resolutions, always in mp4

I want to explain the following in the best way I can. It happens that there are videos uploaded to YouTube at different resolutions; that depends on the person who uploaded them (on the equipment they had). For example, imagine that I uploaded a video from my camcorder at 720p resolution; from YouTube it can be downloaded at that resolution, and in Media Downloader also at that resolution, as well as at lower resolutions than that, that is:

144p 240p 360p 480p

![](images/image_010.webp)

I would not have uploaded the higher resolutions, so it makes no sense to use them; I hope you understand what I mean. So, this has to be kept in mind, and that can be seen on YouTube in:

![](images/image_011.webp)

**Note:** The screenshot in the image above is from January 21, 2024; I explain this because the settings change over time.

Let me explain in more depth with arrows in the following image:

![](images/image_012.webp)

as you can see in the image above, the video:

**Ultimo Live de Jaime Murrell (Un llamado a la Reconciliación) ENERO 2021** <https://www.youtube.com/watch?v=Uahg2piJ7y0>

has three available qualities or resolutions:

360p 240p 114p

any of them can be chosen in Media Downloader:

![](images/image_013.webp)

but it makes no sense to use the highest ones. When you click it, the download will start.

## Batch download

You can add several video links, for example:

**Cristo Reina** <https://youtu.be/E5Nsi0Cf7uE?si=eGP-rdXkC1swbEbC>

etc

we can add them to the program one by one in the tab:

**Batch download**

![](images/image_014.webp)

we must add the URL:

![](images/image_015.webp)

**Note:** We can add the download option we need, otherwise leave it on Default

In the following image I have already added the three URLs:

![](images/image_016.webp)

## How to download mp3 audio with Media Downloader

If you already had a link entered, click on:

**Options - Best-audio**

![](images/image_017.webp)

and the audio will be downloaded automatically:

![](images/image_018.webp)

and as you can see in the image above, the video that was there before has disappeared and is now an mp3, that is, the program automatically deleted the previous file and replaced it with the mp3

## When you open the program for the first time and want to download an mp3 from YouTube

the Media Downloader program will be in:

**Enter - Options**

by default in:

**Default**

![](images/image_019.webp)

click on:

**Options - Best-audio**

![](images/image_020.webp)

and paste some YouTube link:

![](images/image_021.webp)

and click Download

**Download**

To set it back to how it was in Options, click **Enter Options** in:

**Default**

and the program will download videos again

## How to use aria2 to download files

Aria2 can download files, and to be able to use it we must configure it; click on:

![](images/image_022.webp)

and we must paste the file URL; for example, I'm going to download an ISO from:

<https://sourceforge.net/projects/mx-linux/files/Final/Xfce/>

there is the following iso

![](images/image_023.webp)

the link I copied is this one:

<https://sourceforge.net/projects/mx-linux/files/Final/Xfce/MX-23.2_386.iso/download>

which I pasted:

![](images/image_024.webp)

and the iso already downloaded

![](images/image_025.webp)

downloaded:

![](images/image_026.webp)

**Note:** Don't forget to leave the option as it was if you are going to use the program with its defaults later

## Downloading a playlist

The program has the option, but it hasn't worked for me

## How to update yt-dlp

Over time YouTube makes some change and it is possible that Media Downloader stops working, since it is only a graphical interface for yt-dlp. For this reason, after several months you should look again for where the most current version is; it may be in the testing repositories or in Debian Backports, or later they may move it to the MX Linux stable repositories and you can find it in Synaptic, or also install it from the terminal.

### Install aria2 (optional)

if you wish you can install it; as of April 28, 2025 the latest version is already in the stable repositories:

aria2

you can install it from synaptic or with:

    sudo apt install aria2

**Note:** I don't use it, but supposedly you can make Media Downloader use it instead of yt-dlp to download things. You would have to configure it, but I haven't done so, [check](https://github.com/mhogomchungu/media-downloader/wiki/Extensions).

## Extensions for Media Downloader

The program has the ability to use other engines just as it can with aria2; that is explained at:

<https://github.com/mhogomchungu/media-downloader/wiki/Extensions>

I still haven't installed any of them from there

## F.A.Q

The frequently asked questions are in English:

<https://github.com/mhogomchungu/media-downloader/wiki/Frequently-Asked-Questions>

The source code of Media Downloader is in continuous development on [github](https://github.com/mhogomchungu/media-downloader) and I see it is also available for Windows. And that of yt-dlp [here](https://github.com/yt-dlp/yt-dlp) and it says it can also be installed on Android with [Termux](https://github.com/yt-dlp/yt-dlp/wiki/Installation#android).

God bless you

### REFERENCES

**MEDIA-DOWNLOADER**

<https://github.com/mhogomchungu/media-downloader?tab=readme-ov-file>

![](images/image_027.webp)

**Problem with 'yt-dlp', update** <https://forums.linuxmint.com/viewtopic.php?t=417452>

God bless you   
