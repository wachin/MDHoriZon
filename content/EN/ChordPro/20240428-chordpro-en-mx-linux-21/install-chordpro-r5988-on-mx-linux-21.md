---
description: "Guide to compiling and installing ChordPro R5.988 on MX Linux 21 (Debian 11), using the wxchordpro GUI and converting chord songs."
tags:
  - chordpro
  - mx linux
  - chords
  - music
  - command line
alternate: ES/ChordPro/20240428-chordpro-en-mx-linux-21/instalar-r5988
---
# How to install ChordPro R5.988 on MX Linux 21 (Debian 11 base)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/blog-post.html

---

![](images/image_001.webp)

## How to install ChordPro R5.988 on MX Linux 21 (Debian 11 base)

ChordPro is a notation format designed to make writing, reading and distributing songs easier, especially those that include chords for guitar or other instruments. It was developed in the 1990s and is widely used by musicians and enthusiasts to share songs in a standardized and easy-to-understand way.

* * *

## On which Linux operating system I will install it

Specifically, I am going to install it on:

**MX Linux 21 (Based on Debian 11)**

**Note:** If you want to install a version for a Linux system based on Debian 12 or higher, [see this tutorial](https://facilitarelsoftwarelibre.blogspot.com/2025/08/chordpro-instalar-la-interfaz-grafica-de-usuario-en-linux-debian-12.html) (it might work for Ubuntu).

This Linux distribution was released on October 21, 2021 according to:  
[MX Linux | Recent Releases](https://en.m.wikipedia.org/wiki/MX_Linux)

As of June 2024, when I make this tutorial, the version [R6.050](https://github.com/ChordPro/chordpro/releases/tag/R6.050) was present in [releases](https://github.com/ChordPro/chordpro/releases), but I tried to install it and it could not be done because it was too modern for the Debian 11 base, so I tried installing several versions and the version [R5.988](https://github.com/ChordPro/chordpro/releases/tag/R5.988) worked for me

# Installing ChordPro R5.988 on MX Linux 21 (Debian 11 base)

From this release:

[R5.988](https://github.com/ChordPro/chordpro/releases/tag/R5.988)

It can indeed be installed, probably because the release dates are closer.

You must download the following file:

`App-Music-ChordPro-5.988.tar.gz`

![Download](images/image_002.webp) Download

Unzip it with right-click, enter the folder and open a terminal.

but if you want to check it first, upload that file to: <https://www.virustotal.com/>

and check it

this is because of the latest attacks known in 2026 “[Internet Was Weeks Away from Disaster and Nobody Knew It](https://youtu.be/a62HpQpVBh8?si=C8HGbGIVzLK24Nod)”, “[GITHUB HACKED!](https://youtu.be/NapghLlS2I0?si=aNdr_b-3dSSNm4zE)” (I checked it, it is clean)

* * *

## Compilation

As I consulted at:  
[Installation on Linux](https://www.chordpro.org/chordpro/chordpro-install-on-linux/)

I installed the following dependencies:

Copy

    sudo apt install dh-make-perl pristine-tar libwxgtk3.2-dev libdpkg-parse-perl
    sudo apt install libpdf-api2-perl libimage-info-perl libwx-perl

To compile it, in the open terminal type:

Copy

    cpan build chordpro

Wait, and at some point it will ask for a password; enter it.

* * *

## To launch the graphical interface

To launch the graphical interface, type in the terminal:

Copy

    wxchordpro

A window will appear asking for a ChordPro file. Look for it:

![wxchordpro window](images/image_003.webp) wxchordpro window

Configure what you want to do, for example:  
**Task - More…**

![Task - More…](images/image_004.webp) Task - More…

Once finished, the generated PDF file will open automatically.

* * *

# Main Features of ChordPro:

  1. **Simplicity and Clarity**: The ChordPro format places chords directly above the song lyrics, making it easy to see when the specific chords should be played while singing or playing.
  2. **Use of Tags and Commands**: ChordPro uses specific tags to mark different parts of the song, such as titles, chorus sections, and other structural elements. Some common tags include:

     * `{title: Título de la Canción}`
     * `{artist: Nombre del Artista}`
     * `{chorus}` to mark the start of a chorus and `{end_of_chorus}` to mark the end.
  3. **Chords in Brackets**: Chords are written in square brackets and are placed on the line of the song lyrics where they should be played. For example:

         [G] Despiértame cuan[A]do pase el temblor

  4. **Compatibility and Conversion**: There are many programs and applications that support the ChordPro format, which makes it easy to convert between different song formats and print well-formatted chord sheets.

## Example of a Song in ChordPro Format:

    {title: Despiértame Cuan}
    {artist: Soda Stereo}

    [G] Despiértame cuan[D]do pase el temblor
    [G] Despiértame cuan[D]do pase el temblor

    [C]Cierro los ojos
    [F]No me atrevo a dormir
    [C]Me duelen las manos
    [F]De tanto escribir

## Benefits of Using ChordPro:

  * **Standardization**: Allows musicians to share and read songs in a uniform and consistent way.
  * **Ease of Use**: Chords placed directly above the lyrics make it easy for musicians to follow the song structure.
  * **Technological Support**: Many music editors and applications can process and display ChordPro files, offering additional features such as chord transposition, chord diagram generation, and more.

In short, ChordPro is a powerful and simple tool for song notation, ideal for both beginners and experienced musicians.

* * *

## Example of using ChordPro from the command line to convert a PDF into ChordPro format for some guitar chords

By the way, the files to convert must not contain square brackets “[ ]” or curly braces “{ }” because they cannot be converted, since ChordPro uses these symbols

### Example 1: Transpose key and convert from .txt to .pdf

I have a worship song in a txt file that contains the lyrics and chords in C and I want to transpose it to D (raise it one tone or two semitones)

The file contains the following:

    Canta al Señor
    Vertical

    Poner el Capotraste en la 1ra

    INTRO x3
    Am  G  F

    VERSO
    C         G         Am       G    F
    Mi Cristo, mi Rey, nadie es como tu
             C       F        G
    Toda mi vida, quiero exaltar,
         Am         A#      G
    las maravillas de tu amor
    C          G
    　Consuelo, refugio,
     Am        G         F
    torre de fuerza y poder
             C    F      G
    Todo mi ser, lo que soy,
     Am         A#    G
    nunca cese de adorar

    CORO I
     C          Am       F         G
    Cante al Señor toda la creación
     C         Am        F            G
    Honra y poder, majestad sea al Rey
    Am      G         F
    Incomparables promesas me das
       Am  G  F  Am  G  F
    Señor

    VERSO
    C   G Am G  F
    C F G Am A# G
    C   G Am G  F
    C F G Am A# G

    CORO I y II
     C          Am       F          G
    Cante al Señor toda la creación
    C         Am         F             G
    Honra y poder, majestad sea al Rey
     Am        G        F
    Montes caerán y el mar rugirá,
          G   Am    G
    Al sonar de tu nombre
     C         Am        F            G
    Canto con gozo al mirar tu poder
         C          Am    F        G
    Por siempre yo te amaré y diré
    Am    G           F              Am G F
    Incomparables promesas me das Señor
                       Am  G  F
           son incomparables
                       Am  G  F
           son incomparables
             C    F      G
    Todo mi ser, lo que soy,
     Am           A#  G  Am G F  Am G F
    nunca cese de adorar

    CORO I y II
     C          Am       F          G
    Cante al Señor toda la creación
     C         Am        F             G
    Honra y poder, majestad sea al Rey
     Am        G        F
    Montes caerán y el mar rugirá,

     C          Am       F          G
    Cante al Señor toda la creación
     C         Am        F             G
    Honra y poder, majestad sea al Rey
     Am        G        F
    Montes caerán y el mar rugirá,
          G   Am    G
    Al sonar de tu nombre
     C         Am        F           G
    Canto con gozo al mirar tu poder
         C          Am    F        G
    Por siempre yo te amaré y diré

    FINAL n
    C       F         G
    Incomparables promesas me das
    Am      G         F
    Incomparables promesas me das
    Am      G         F
    Incomparables promesas me das, etc

In the terminal, I run (with a terminal open in the folder where the file is):

Copy

    chordpro --transpose=2 'nombre-de-tu-archivo.txt'

This will create a PDF file:

‘nombre-de-tu-archivo.pdf’

transposed up two semitones

![Generated PDF](images/image_005.webp) Generated PDF

The program adds the chords as a chart:  
![Added chords](images/image_006.webp)

* * *

### Example 2: Convert .txt to .pdf without transposing

To convert a text file to PDF without transposing the chords:

Copy

    chordpro "nombrede tu archivo.txt"

To see all available commands:

Copy

    chordpro --help

from the help.

* * *

### Example 3: Transpose a .txt file to a .txt file itself

I want to lower the key of a song that has its lyrics and chords in a .txt text file and I want the process to give me a text file as a result.

**Solution:**  
I have the file:  
[Para ti Oh Señor (Dm).txt](https://mega.nz/file/ahMnRBrT#7dGYuTPwjrtEC_1Pco332cknCgjLmkrk55Qx9nu9Gow)

![Original file](images/image_007.webp) Original file

In the terminal, I run:

Copy

    chordpro --transpose=-2 'nombre de tu archivo.txt' -o "nombre de tu archivo_transportado.txt"

This creates the file:

“nombre-de-tu-archivo_transportado.txt”

* * *

### Example 4: Convert a `.txt` to ChordPro format

From the terminal using the option:

Copy

    --convert

Example:

Copy

    chordpro --convert "mi cancion.txt"

That will automatically generate:

    mi cancion.cho

or it can also generate `.chopro` depending on the name/configuration.

If you want to specify the output file:

Copy

    chordpro --convert "mi cancion.txt" -o "mi mejor cancion.chopro"

For example, if you have this:

    G           D
    Santo, santo, santo

    C           G
    Dios poderoso

ChordPro will automatically convert it to:

    [G]Santo, santo, [D]santo

    [C]Dios po[G]deroso

And then you can render it to PDF:

Copy

    chordpro cancion.cho

or open it in the GUI:

Copy

    wxchordpro

* * *

## Version R0_975 already compiled and binaries generated

In version R0_975, the compilation produced executable binary files that can be distributed without the need to include the original source code. Download from:  
[R0_975](https://github.com/ChordPro/chordpro/releases/tag/R0_975)  
[R0_977](https://github.com/ChordPro/chordpro/releases/tag/R0_977)

Download exactly these files:  
[chordpro-0.975-linux.tar.gz](https://github.com/ChordPro/chordpro/releases/download/R0_975/chordpro-0.975-linux.tar.gz)  
[chordpro-0.977-linux.tar.gz](https://github.com/ChordPro/chordpro/releases/download/R0_977/chordpro-0.977-linux.tar.gz)

Unzip it, enter the folder and run it from a terminal.

* * *

## Who uses ChordPro, Example

### songselect.ccli.com

The following service uses it:  
[SongSelect](https://songselect.ccli.com/)

![SongSelect](images/image_008.webp) SongSelect

Example song:  
[Amazing Grace](https://songselect.ccli.com/songs/22025/amazing-grace/viewchordsheet)

The downloaded file is a .txt:  
![Amazing Grace ChordPro.txt](images/image_009.webp)

To transform it into PDF, run `wxchordpro` and look for the file. Select “All files”:  
![wxchordpro window](images/image_010.webp)

Click on “Task - Default preview” and it will open in a PDF viewer. Save the file with a name.

If you want the generated PDF:  
![Amazing Grace PDF](images/image_011.webp)

You can convert it to Word with:  
[ILovePDF](https://www.ilovepdf.com/es/pdf_a_word)

![Conversion to Word](images/image_012.webp) Conversion to Word

* * *

### Free chord songbook in .txt text

I have a songbook of worship songs that I have been making:  
[Wachin Cancionero](https://github.com/wachin/Cancionero)

![Songbook](images/image_013.webp) Songbook

Inside the folder:

/Acordes63x110mm

<https://github.com/wachin/Cancionero/tree/main/Acordes63x110mm>

They are also available in .docx and PDF. In the Fonts folder are the fonts used for the .docx documents.

* * *

### Programs that use ChordPro

**ChordSmith** accepts it:  
[Download and use ChordSmith on Linux](https://facilitarelsoftwarelibre.blogspot.com/2023/12/descargar-y-usar-chordsmith-en-linux.html)

![ChordSmith](images/image_014.webp) ChordSmith

* * *

#### Songbook Pro

[Songbook Pro](https://songbook-pro.com/es/docs/manual/editor/chordpro/)  
Spanish translation:  
[Songbook Pro in Spanish](https://songbook--pro-com.translate.goog/es/docs/manual/editor/chordpro/?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=wapp)

Downloads available for:  
[Android, IOS, Windows 10, 11, Fire](https://songbook-pro.com/es/download/)

The Android version supports 12 songs for free. It allows transposing keys.

* * *

#### Worship Tools

[Worship Tools](https://www.worshiptools.com/en-us/docs/69-ch-chordpro)  
Spanish translation:  
[Worship Tools in Spanish](https://www-worshiptools-com.translate.goog/en-us/docs/69-ch-chordpro?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=wapp)

* * *

#### Gig Performer

[Gig Performer](https://gigperformer.com/docs_4_8/UserManualOnline/chordpro.html)  
Translation:  
[Gig Performer in Spanish](https://gigperformer-com.translate.goog/docs_4_8/UserManualOnline/chordpro.html?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=wapp)  
[Official site](https://gigperformer.com/)

* * *

#### Onsong

[Onsong](https://onsongapp.com/docs/features/formats/chordpro/)  
Translation:  
[Onsong in Spanish](https://onsongapp-com.translate.goog/docs/features/formats/chordpro/?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=wapp)  
Only for Apple.

* * *

### REFERENCES

  * How to convert perl modules into deb packages?  
[StackOverflow](https://stackoverflow.com/questions/29170674/how-to-convert-perl-modules-into-deb-packages)

  * Perl FAQ  
[Debian Wiki](https://wiki.debian.org/PerlFAQ)  
Command mentioned: `dh-make-perl --build --cpan Perl::Tidy`

  * ChordPro  
[Linux Magazine](https://www.linux-magazine.com/Issues/2020/236/ChordPro)
