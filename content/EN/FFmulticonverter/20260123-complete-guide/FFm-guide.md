---
description: "MX Linux 19, 21, 32 antiX 19, 21, 23 Linux operating systems based on Debian 10, 11, 12 32 and 64 bits"
tags:
  - debian
  - mx-linux
  - linux
  - thunar
alternate: ES/FFmulticonverter/20260123-guía-completa/FFm-guia
---
# Welcome to this tutorial to install the file converter that is my favorite

![](images/Portada.webp)

## Tested on:

* MX Linux 19, 21, 32
* antiX 19, 21, 23
* Linux operating systems based on Debian 10, 11, 12
* 32 and 64 bits

It may work on more recent ones

---

### Necessary dependencies

You need to have these packages installed:

```bash
sudo apt install unoconv ffmpeg imagemagick libreoffice
```

each type of conversion needs its engine.

* For **audio/video** you need: ffmpeg
* For **images** imagemagick
* For **documents** unoconv libreoffice

---

## Download FFmulticonverter 1.8 (.deb) for Debian-based systems

Go to the following address:

[https://www.deb-multimedia.org/pool/main/f/ffmulticonverter-dmo/](https://www.deb-multimedia.org/pool/main/f/ffmulticonverter-dmo/)

![Download FFmulticonverter](https://blogger.googleusercontent.com/img/a/AVvXsEhjiO6UhekChKdLZh6xFAW6_1gvJbSx0QMF0J1kcEXwnYT7PcePhqU3QYEFlPbtPHiMgSz7BPFgQ-mORO6l7mk9BOiS6Q5nXTvdgiT7bzXk74yn-ftMCv9bExIEklMYgQtWdyC6YCadYVDVkKNja3ED6NMmM4mzFO8XznVxC_i5G1B7n3u_sPVvctdj=s16000)

It works for both 32 and 64 bits

---

If you use Google Chrome or Chromium, this warning will appear:

![Download warning](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4rn3-QZtXnMRenEb6YYuKqcIcZ1D1U7GsVqMXwfL0QwrnLrlKCX4-kVnNt0GnlbniN-sLgGwycI-rqqM4-wg39czHDY4l3Vj-ki4uiWaR06xXiDfJnnszIp-qu2bWc-ZmCMA7TFFq-chlyE9eMChODiSFkdJsqN7R7jqq3Lvsdl_UNi2703TmBR1U/s16000/Este%20tipo%20de%20archivo%20puede%20da%C3%B1ar%20tu%20computadora.png)

The message says:

> "This type of file can harm your computer. Do you want to download ffmulticonverter...deb anyway?"

That message is a general warning that appears when downloading executable files, such as `.deb` files on Linux systems.

`.deb` files contain installable packages, and if they come from untrusted sources, they could contain malicious software.

The warning **does not necessarily mean that the file is dangerous**, but rather that you should verify where it comes from.

For greater safety you can analyze the site at:

[https://www.virustotal.com/](https://www.virustotal.com/)

Example of the analysis:

![VirusTotal site](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhW4GiG6WvwmdSY2KP3YBOGl4xNhFSNiH2GvNhfbrtEdSX6LZ2np3xgQ1CoeG8hNcpkZreOWmGQmK1q3lebugSpQAqcZ5QrtY2ScPj0j4LNGXM0jbjfklvDO38JhU9QXY0azz2H3H6_2AmJ8sh4B46u9YeUrtJLZSU5MQUyhtpQAU_49XSRp37letGknno/s16000/20240731-120507%20de-multimedia.org%20limpio%20en%20virustotal.png)

And also of the `.deb` file:

![VirusTotal deb](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgA8RlgYG5KApMnPZt55UGMNtTWAHufms0vMNdkfiKqVu-cHADlZNWwyNF0Ka-Ox5PkEehuHmVmd13e4K7-1O65EDtXmQUjMCR6lIAgDCwRFHQ9LkpDuk6p3esvEpn_wIq56Ro9jy4bWcOuhyphenhyphen_ZoH7FNmEZVNBfML15UyuZFBmVPboP4_8MPlRqBu0DzXc/s16000/20240731-120311%20FFmulticonverter%20limpio%20en%20virustotal.com.png)

As in the image, click **Keep**.

---

## Installing the package

If you do not know how to install a `.deb`, you can watch this tutorial:

**How to install DEB packages with gdebi or Dolphin:**

[https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html)

Installed here:

![Installed program](https://blogger.googleusercontent.com/img/a/AVvXsEjyCLIjX9WUhjeWSA0HPIXlaDZKR65ZYmBiEOdpaJIdIzeASZCQXyjIq2wDiyizqEGoludb1SeFcfmOajC4fSsP4GPHR5PtZRXk5nOig7SmSYKD80Axf2XBB2ev9vZ8c8JkmbQcedW-Ve82IO279EvHhFTAK2VEDPCViAf4LrxyYmujpH3nyT_ve-Ua=s16000)

It will be among the application icons:

![Application icon](https://blogger.googleusercontent.com/img/a/AVvXsEhEbBxG5LaAkQ1S90GtwkoV36_ofhLHOhW6rUC6B1N4KOxhtKR9A8LSt0HnnOGsJaIj7AnZISJDqTa8GlAgldRzpqY95xaPK-5XKrYC2V-c90bCuxjeOREvn1WDynJfviBaheAymV35i4tv2-vvtq3Bax7kfkUwCS5L-B3qHGm-nZbkAGvBlhCdGe_O=s16000)

---

<!--more-->

## Possible errors with FFmulticonverter

If you had previously installed another version, it may not work correctly.

You can run it from the terminal to see errors:

```bash
ffmulticonverter
```

If this error appears:

```
qt5ct: using qt5ct plugin
qt5ct: D-Bus global menu: no
Traceback (most recent call last):
  File "/usr/bin/ffmulticonverter", line 5, in <module>
    ffmulticonverter.main()
  File "/usr/lib/python3/dist-packages/ffmulticonverter/ffmulticonverter.py", line 475, in main
    converter = MainWindow()
  File "/usr/lib/python3/dist-packages/ffmulticonverter/ffmulticonverter.py", line 211, in __init__
    self.load_settings()
  File "/usr/lib/python3/dist-packages/ffmulticonverter/ffmulticonverter.py", line 275, in load_settings
    audiocodecs, extraformats_video)
  File "/usr/lib/python3/dist-packages/ffmulticonverter/audiovideotab.py", line 267, in fill_video_comboboxes
    self.vidcodecQCB.addItems([self.defaultStr, self.DisableStream] + vcodecs)
TypeError: can only concatenate list (not "str") to list
```

---

## SOLUTION

Delete the configuration folder:

```
~/.config/ffmulticonverter/
```

To see it:

* Thunar / Nautilus: `Ctrl + H`
* Dolphin: `Alt + .`

![Hidden files](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiQT7E6dfjsCMjm10uT3e_6FfpV9W8uzdi3FP6yaeesZgCZ4iZdKghr-QeArOV_kqcpN0DUfW-GHQaOOYr-cEDk0qA8I2ycSLGIdKcM7B0T1nYVyOnlBmkgaMHJ7oX4nwI5N5XLYpvl4W8/s16000/20210314-180639.png)

Find it and delete it:

![Delete folder](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhT9aA4yG8uNbfnVchPUeNZk9GdSmbeQaBv7qW7eRf10kMJFskDkPsbE6Txfm3siolG2BoYfg18KM4hiW5dkl5yorRREHLJawaIzkwu33US1ZWDFY39d6ovmN6IOB9eAiq8SBfcsYhWvX4/s16000/20210314-180714.png)

# FFmulticonverter does not convert "by itself"

It is a graphical interface that brings together three different engines:

* **FFmpeg** for **audio and video**
* **ImageMagick** for **images**
* **unoconv / LibreOffice** for **documents**

the program has a lot of potential: it really is a "graphical gateway" for very powerful tools.

# FFmulticonverter 1.8 on Linux: complete guide to make the most of its potential

FFmulticonverter is a graphical program for Linux that lets you convert **audio, video, image and document** files from a single interface.

Its great advantage is that it simplifies tasks that would normally have to be done from the terminal with tools such as **ffmpeg**, **ImageMagick** and **unoconv**.

It is not just a basic converter. It also lets you:

* convert **many files in batch**
* change format
* resize video and images
* change bitrate, frequency and audio channels
* trim video or audio fragments
* embed subtitles
* rotate or flip videos and images
* use **presets**
* save the files in the same folder or in another one
* add a **prefix** or **suffix** to the names
* delete the original file when finished
* even shut down the computer when the conversion finishes

---

## What can FFmulticonverter convert?

FFmulticonverter is divided into **three main tabs**:

* **Audio/Video**
* **Images**
* **Documents**

Each tab uses a different engine.

---

## 1. Audio and video conversion

This part uses **FFmpeg**, and is probably the most powerful part of the program.

### Default available audio/video output formats

Among the formats that appear in the source code are:

* `3g2`
* `3gp`
* `aac`
* `ac3`
* `avi`
* `dv`
* `flac`
* `flv`
* `m4a`
* `m4v`
* `mka`
* `mkv`
* `mov`
* `mp3`
* `mp4`
* `mpg`
* `ogg`
* `vob`
* `wav`
* `webm`
* `wma`
* `wmv`

That means the program is useful both for:

* converting video to video
* extracting audio
* converting audio to other formats
* converting video to audio
* generating files compatible with cell phones, players and other devices

---

## 2. What can be adjusted in audio/video

The audio/video tab does not just change the extension. It also lets you modify real encoding parameters.

### Main options

#### Convert to:

Here you choose the final format; you can choose one from the list above

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhA-jQ5H4THXg-TcNd9HNEnAOakuxNXX_4XTGzYIUb3RDx0tYk4horIecvoRVCHoA0xLM_SieJ9vaZmEFyVmfk3Mx_R9rgKsK0HdDSKsc1jlGFJ3D-5c4jqu4RWIsaEpiL6HcmCM2EEkN-EOazmU5mlsU4lCJ9R9q3TkAxhRDN_eOBfFdPaNkOH9H5e2TQ/s825/Pestaña%20Audio_Video,%20Convertir%20a.png)

#### Video codec

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiQsL99Ma6mVuL1mnBs2TtAH2OF6GB2MXZBNhbPDsJISW1K9K6S4i7XgKGA_Z0l7nH78dAjj42PwSm9wmLvuCFzPqGf8tDRlL-1AuOFxQC2DCI1ONUS791j8hnzPCVEpQnWArbD9vbK3EoFt2fdfTkVXdugjBbM5W6iYyQ-TAzPotxzc5s2qSgF1MUvRmw/s569/Pestaña%20Audio_Video,%20Video%20codec.png)

You can choose the video codec, for example:

* `Default`
* `Disable`
* `copy`
* `flv`
* `h263`
* `libvpx`
* `libx264`
* `libxvid`
* `mpeg2video`
* `mpeg4`
* `msmpeg4`
* `wmv2`

As you can see, it also allows `Disable`; this is important because this option lets you remove the video, useful when you want to extract audio only.

#### Audio codec

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjmDR-SecKOQkCrNSWEHzeQKZLEljym5c3eezKY36Iqktsc2y_cwHTHBmi_R4ZJ-UI2m3f17FEx0fjn9PAi32EoXwyLiBtJ1EcLCEx4MemiVDGNKvcoSPoDd4b8fm-IKdBjW5sdtCWoAHqAOz7JXJuk9LgeN7ggidQy9O834UGDJjPiCF741HGTrGiKcJk/s640/Pestaña%20Audio_Video,%20Audio%20codec.png)

You can choose:

* `Default`
* `Disable`
* `aac`
* `ac3`
* `copy`
* `libfaac`
* `libmp3lame`
* `libvo_aacenc`
* `libvorbis`
* `mp2`
* `wmav2`

Here too there is the **Disable** option, useful for leaving a video without audio.

---

## 3. Advanced audio/video settings

When you press **More**, the program shows many extra options:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOsMEY5kkPRISRW6dLrbiiigAQEkC4iToSqcJ09S8MYIl8qbD3-yxHp8eWDlh9BuFfdcWD3r5x2FrZELqf3049FTlJj2f-ZcA45W7EUt8KamcwFVzpwZSCaO243-JXxIbsR2lFdhVQO1cS2wQsT5Ummbgazkuhow14E8r1gKtFT9rDtCt-RqyexYKFnHY/s807/FFmulticonverter,%20pestaña%20Más.png)

### Video Size

It lets you change the resolution manually, for example by typing:

* 1280x720
* 854x480
* 640x360

These are just examples; there are many resolutions you can type. It can also work with `-1` to preserve proportions in certain cases.

### ☐ Preserve aspect ratio

If you check it, it keeps the video's proportions when resizing.

### ☐ Preserve video size

If you check it, it keeps the original size and avoids resolution changes.

### Aspect

It lets you set a manual aspect ratio, for example:

* 4:3
* 16:9

### Frame Rate (fps)

It lets you change the frames per second.

Examples:

* 24
* 25
* 30

and any other value you wish to type.

### Video bitrate (kbps)

It lets you control the video bitrate.

Example:

* 800
* 1200
* 2500

Recommended to see the following entry:

**Excellent video compression from Kdenlive and clipchamp.com, use comparison results to compress videos in VLC 3**  
[https://facilitarelsoftwarelibre.blogspot.com/2018/07/kdenlive-tiene-buena-compresion-de.html](https://facilitarelsoftwarelibre.blogspot.com/2018/07/kdenlive-tiene-buena-compresion-de.html)  

### Frequency (Hz)

For audio it offers:

* 22050
* 44100
* 48000

### Audio Channels

It lets you choose:

* 1 mono channel
* 2 stereo channels

### Audio bitrate (kbps)

Available values:

* 32
* 96
* 112
* 128
* 160
* 192
* 256
* 320

### Threads

It lets you define how many threads FFmpeg will use.

### Split file. Begin time (hh:mm:ss)

It is used to indicate from what moment to start.

Example:

`00:01:30.0`

### Duration (hh:mm:ss)

It is used to indicate how long the exported fragment will last.

Example:

`00:00:20.0`

With this you can **trim a fragment** of a video or audio without needing another editor.

### Embed subtitles

It lets you embed subtitles in formats such as:

* `.srt`
* `.sub`
* `.ssa`
* `.ass`

This is very useful for creating videos with subtitles "burned" into the image.

### Rotate

It allows:

* No (no rotation)
* 90° clockwise
* 90° clockwise + vertical flip
* 90° counterclockwise
* 90° counterclockwise + vertical flip
* 180°
* flip horizontally
* flip vertically

---

## 4. Presets: one of the most powerful features

FFmulticonverter includes a **presets** feature, which in practice are ready-made configurations.

In the `presets.xml` file of the source code [https://www.deb-multimedia.org/pool/main/f/ffmulticonverter-dmo/](ffmulticonverter-dmo_1.8.0.orig.tar.gz) it includes **121 presets**.

This is excellent because it lets you convert to profiles already ready for different devices or uses, without having to know FFmpeg commands.

### Some included categories

* Rockbox
* DVD
* Mobile Phones
* iPod / iTunes
* Neuros OSD
* Audio
* Blackberry
* MPEG-4
* Nokia
* Google
* WMV
* AVI
* Google Android
* QuickTime
* Palm
* Creative Zen
* DV
* Websites
* LG
* VCD
* PS3
* PSP
* walkman

### What are presets for?

For example, they can be used to:

* convert a video to a profile compatible with an old cell phone
* generate MP4 in H.264
* extract audio to M4A or MP3
* prepare video for specific devices
* use ready-made quality, resolution and bitrate configurations

### You can also:

* choose a preset
* edit presets
* import presets
* export them
* restore the default presets
* synchronize them
* delete old presets

That makes FFmulticonverter very interesting for advanced users too.

---

## 5. Image conversion

The **Images** tab uses **ImageMagick**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgGhbwl8yASrARDKZJIye4qBak0bUfrMQ31ZqwkeSw5r1KPV8lIjPD5K_G9tMQ5B49KyDhCaugapCnu6RCKhHxpfmND9_p1yNaNEFxBW0V37pFZ00Agr1pacwXfAcrOVJ5WNeiYRT-KXfOhemyXUJoUVmuuHAHZdGMnHrYQpUEozLh5HJDiXeRA6brzYHw/s809/Pestaña%20Imágenes.png)

### Default available image output formats

In the code the following appear:

* `bmp`
* `cgm`
* `dpx`
* `emf`
* `eps`
* `fpx`
* `gif`
* `jbig`
* `jng`
* `jpeg`
* `mrsid`
* `p7`
* `pdf`
* `picon`
* `png`
* `ppm`
* `psd`
* `rad`
* `tga`
* `tif`
* `webp`
* `xpm`

It also handles extra formats such as:

* `jpg`
* `jpe`
* `png24`
* `png32`
* `pnm`
* `pgm`
* `tiff`
* `bmp2`
* `bmp3`
* `dib`
* `icon`
* `ps`
* `ps2`
* `ps3`
* `eps2`
* `eps3`
* `epsf`
* `epsi`
* `epi`
* `epdf`
* `sid`

---

## 6. What you can do with images

### Convert to:

You choose the final format.

### Extra options:

Here you can enter additional ImageMagick options manually.

### Image size

It lets you change width and height.

### ☐ Maintain aspect ratio

If you check it, it keeps the aspect ratio when resizing.

### Auto-crop

Enables `-trim +repage`, useful for automatically cropping edges.

### Rotate

It lets you rotate by degrees clockwise

### Vertical inversion

Flips vertically.

### Horizontal inversion

Flips horizontally.

In other words, it is not only useful for "changing PNG to JPG", but also for making basic transformation adjustments.

---

## 7. Document conversion

The **Documents** tab uses **unoconv**, which in turn depends on LibreOffice / OpenOffice to open and convert documents:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEha9egPYgLBbfwCwqWpPvQ3U2R6df1eGnhuPSZAvAffB1E5iyM_zEUyecFDe6VWka0BLIOR6QtyhxIX0n21zzTDfEKqrePuz4yLpHq5q7Gb9A2Mq_eAOhlg0YOlhPyWCakyZotYi5XVDFaUoXYkwk8r9m3m3_ugJTmR9JwQ4ao2VhwZM2s4TMbRHWQBWiU/s813/Pestaña%20Documentos,%20Convert%20to.png)

### Default available document formats

* `bib`
* `csv`
* `dif`
* `doc`
* `docx`
* `html`
* `ltx`
* `odp`
* `ods`
* `odt`
* `pdf`
* `ppt`
* `pptx`
* `rtf`
* `sdc`
* `sdw`
* `txt`
* `xls`
* `xlsx`
* `xml`

### Examples of possible conversions

* DOCX to PDF
* DOCX to ODT
* ODT to DOCX
* XLSX to PDF
* PPTX to PDF
* TXT to ODT
* CSV to XLS
* ODS to XLSX

Here it is worth clarifying something important:

**The actual document conversion depends on what LibreOffice/unoconv is able to open and export correctly.**
That is, the program provides the interface, but the result may vary depending on the type of document.

---

## 8. Batch work

A very useful feature is that it lets you add **several files at once**.

You can do it in several ways:

* with the **Add** button
* selecting several files in the dialog
* dragging files into the window

Then it converts them one after another and shows progress.

That makes it very useful for:

* converting a folder of images
* converting many audio files to MP3
* converting several documents to PDF
* normalizing a collection of videos to MP4

---

## 9. Output folder and file names

The program allows several ways to save the result.

### Output folder

You can choose a specific output folder.

### Save each file in the same folder as input file

Saves each converted file in the same folder as the original.

### Delete original

Deletes the original file when the conversion finishes.

Here it is worth warning the reader that this option should be used with care.

---

## 10. Prefix, suffix and existing files

In **Preferences** I found several very useful features.

### Existing files

If the output file already exists, the program can:

* **overwrite it**
* or add a prefix `~`

### Prefix

It lets you add text at the beginning of the name.

Example:

* `convertido_`

### Suffix

It lets you add text at the end.

Example:

* `_nuevo`

This is excellent for organizing files and avoiding confusion.

---

## 11. Custom extra formats

A not very visible but very powerful feature is that in **Preferences** you can add:

* extra audio/video formats
* extra image formats
* extra document formats
* extra video codecs
* extra audio codecs

That means the program is not completely closed to its default lists.

If the backend supports it, the user can greatly expand the possibilities.

---

## 12. Custom commands

Another very powerful part is the field:

* **Command** in audio/video
* **Extra options** in images

That lets an advanced user use FFmulticonverter as a graphical interface, but without giving up custom commands.

For example, a user who already knows FFmpeg can adjust:

* filters
* encoding
* quality
* extra parameters

And then convert from the interface without writing everything every time.

---

## 13. Log, details and tracking

While converting, the program shows:

* current file
* progress
* output details
* converted count
* errors

It also saves history in:

```bash
~/.config/ffmulticonverter/logs/history.log
```

That is very useful for diagnosing failures.

---

## 14. Shut down the computer when finished

In the progress window I saw a very interesting option:

* **Shutdown after conversion**

This is useful for long conversions, for example:

* many videos
* large batches of images
* overnight jobs

---

## 15. What type of user can make the most of it

FFmulticonverter works well for several profiles:

### Basic user

For:

* changing MP4 to MP3
* changing PNG to JPG
* converting DOCX to PDF

### Intermediate user

For:

* changing bitrate
* trimming clips
* rescaling videos
* converting large batches

### Advanced user

For:

* using custom FFmpeg commands
* creating presets
* importing/exporting configurations
* expanding formats and codecs in preferences

---

## 16. Real advantages of the program

### The best of FFmulticonverter

* simple graphical interface
* converts several types of files from a single program
* allows batch work
* uses powerful tools under the hood
* has presets
* allows advanced adjustments
* works for both normal and advanced users

---

## 17. Limitations worth mentioning

To make your tutorial honest, I would also add this:

### Not everything depends only on FFmulticonverter

If something fails, it is often not because of the interface, but because of:

* FFmpeg
* ImageMagick
* unoconv
* LibreOffice
* missing codecs
* poorly supported formats

### Some profiles are intended for old devices

Many of the program's presets are aimed at:

* Blackberry
* old iPods
* old phones
* Rockbox
* PSP
* PS3

Even so, they are still useful as an example or starting point.

---

## 18. Practical examples to include in the tutorial

Here are ideas for real uses that you can add as sections.

### Convert MP4 video to MP3 audio

1. Open FFmulticonverter
2. Add the MP4 file
3. Go to Audio/Video
4. Choose `mp3`
5. In **Video codec** set **Disable**
6. Convert

### Convert several PNG images to JPG

1. Add several PNG images
2. Go to Images
3. Choose `jpg` or `jpeg`
4. Choose output folder
5. Convert

### Convert a DOCX to PDF

1. Add the DOCX
2. Go to Documents
3. Choose `pdf`
4. Convert

### Trim a video fragment

1. Add video
2. In Audio/Video open **More**
3. In **Begin time** enter for example `00:01:00.0`
4. In **Duration** enter for example `00:00:30.0`
5. Choose final format
6. Convert

### Embed subtitles

1. Add video
2. In Audio/Video open **More**
3. In **Embed subtitle** select an `.srt`
4. Choose output
5. Convert

### Resize images

1. Add image
2. Go to Images
3. Enter width and height
4. Check **Maintain aspect ratio** if you want to keep the proportion
5. Convert

---

## 19. Suggested text to close your entry

You can use something like this:

> FFmulticonverter is much more than a simple format converter.
> Its true value is that it brings together in a single graphical interface the power of FFmpeg, ImageMagick and unoconv, allowing you to convert audio, video, images and documents with both basic and advanced options.
>
> It is an especially useful tool for Linux users who want productivity, batch conversions and greater control, without always depending on the terminal.

---

## My recommendation to improve your current tutorial

Your current tutorial is fine for **installing it**, but it is missing these parts:

* a clear explanation that it has **3 different engines**
* a section with **everything it can convert**
* a section with **the advanced options**
* practical step-by-step examples
* honest warnings about dependencies and compatibility
* an explanation of presets
* an explanation of preferences
* a part about batch work
* a part about error logging and logs

---
