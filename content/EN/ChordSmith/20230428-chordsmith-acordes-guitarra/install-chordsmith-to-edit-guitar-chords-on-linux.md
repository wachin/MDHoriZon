---
description: "Install ChordSmith on Linux to transpose songs and convert chord sheets between ChordPro and the two-line format, with Java."
tags:
  - chordsmith
  - guitar chords
  - chordpro
  - java
  - song sheets
alternate: ES/ChordSmith/20230428-chordsmith-acordes-guitarra/instalar-en-linux
---
# Install ChordSmith to Edit Guitar Chords and others, on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/12/descargar-y-usar-chordsmith-en-linux.html

---

ChordSmith is a free program that allows you to transpose scores containing chords and lyrics from one key to any other. It can also edit and convert song sheet formats (including harmonica tablature) between the ChordPro format (chords in brackets aligned with the lyrics) and the two-line format (chords above the lyrics). You can find many free sources of song scores in both formats on the Internet. 

**Features of ChordSmith:**

  * ChordSmith will convert songs between different musical notation systems: letter names (A to G), Nashville numbers (1 to 7) and solfège names (Do, Re, Mi...).
  * ChordSmith also lets you create any number of named set lists. Each song list can have any number of songs. It has an auto-scroll feature that scrolls the song on the screen while you play it.
  * ChordSmith can transpose the key of any song instantly.
  * ChordSmith can batch convert hundreds of songs to or from the ChordPro format in seconds.
  * ChordSmith has powerful editing features that let you move chords with a single click. You can also copy only the chord lines from one verse and paste them all into another verse with a single click.
  * ChordSmith comes with a custom open-source application, Chord, which ChordSmith can launch and which, among many other features, lets you view and print songs and songbooks with high quality and, optionally, with guitar chord symbols.
  * ChordSmith is written in the Java programming language and will run on any operating system that has Java 1.7 or higher installed. It runs on Microsoft Windows, Macintosh OS and Linux.

## Requirement

It requires Java, this program is cross-platform, it works on Windows, MAC OS X, and for Debian- and Ubuntu-based systems, install Java like this:

    sudo apt install default-jre

## Download:

<https://sourceforge.net/projects/chordsmith/files/>

![](images/image_001.webp)

Go into the most current version and download the:

zip

By the way their website is:

<https://chordsmith.sourceforge.io/>

**Note:** Do not use the Installer (Java jar file) because it only works on Windows, since there it integrates and stays installed, but on Linux it does not create the desktop link to the applications for the program to be launched:

![](images/image_002.webp)

and the .zip will be downloaded

![](images/image_003.webp)

then uncompress it:   

![](images/image_004.webp)

and enter the folder 

## To run it

You must mark the file as executable:

ChordSmith.jar

and right-click it and click on "**Properties** " 

![](images/image_005.webp)

and in the "**Permissions** " tab mark it as **Executable**

![](images/image_006.webp)

It is possible that on your Linux distribution you can right-click and open with Java; on MX Linux 21 you can:

![](images/image_007.webp)

but if not, you can launch it by opening a terminal there and typing the command:

    java -jar ChordSmith.jar

press Enter and it should run:

![](images/image_008.webp)

### Where ChordSmith configuration files are

ChordSmith configuration files are not hidden like those of many other programs on Linux (which you have to see with Ctrl + H and go into .config or .local), they are in your HOME:

![](images/image_009.webp)

Sometimes it is necessary to delete the configuration files of programs when you use a new version, because error messages may appear, but they are fixed by deleting the configuration files.

### How to load a song with chords

You can load a text file by dragging it like this:

![](images/image_010.webp)

and it remains like this:

![](images/image_011.webp)

### How to raise or lower the pitch of a song's chords

In this example the song is in G and I want to raise it 3 semitones so that it ends up in A#, I do it like this as in the following image:

Dista... (choose) - Trans...

![](images/image_012.webp)

and it remains like this:

![](images/image_013.webp)

and click on:

**File - Save**

(or Ctrl + S)

to save the changes

God bless you
