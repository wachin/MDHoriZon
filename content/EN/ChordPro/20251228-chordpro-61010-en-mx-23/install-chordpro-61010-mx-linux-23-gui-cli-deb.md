---
description: "Installing ChordPro 6.101.0 on MX Linux 23 (Debian 12), using its GUI and command line, and building the deb package."
tags:
  - chordpro
  - mx linux
  - songs
  - chords
  - deb package
alternate: ES/ChordPro/20251228-chordpro-61010-en-mx-23/gui-y-linea-comandos
---
# Installing ChordPro 6.101.0 on MX Linux 23 (Debian 12 base), how to use the GUI and command line + building the deb

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/08/chordpro-instalar-la-interfaz-grafica-de-usuario-en-linux-debian-12.html

---

![](images/image_001.webp)

## Installing ChordPro 6.101.0 on MX Linux 23 (Debian 12 base), how to use the GUI and command line

ChordPro is a notation format designed to make writing, reading and distributing songs easier, especially those that include chords for guitar or other instruments. It was developed in the 1990s and is widely used by musicians and enthusiasts to share songs in a standardized and easy-to-understand way.

### **Prerequisites**

Up-to-date MX Linux 23 system (Debian 12 base), 64-bit or 32-bit:

Copy

    sudo apt update && sudo apt upgrade -y

### **Step 1: Install essential dependencies**

According to the website for compiling on Linux

**Installation on Linux**  
<https://www.chordpro.org/chordpro/chordpro-install-on-linux/>

We will install most of those in the list there. Run these commands to install the necessary compilers and libraries:

Copy

    sudo apt install build-essential cpanminus libssl-dev zlib1g-dev \
            libwx-perl libwxgtk3.2-dev libharfbuzz-dev libpango1.0-dev \
            libobject-pad-perl libpdf-api2-perl libimage-info-perl \
            libjson-pp-perl libjson-xs-perl libfile-homedir-perl \
            libdata-printer-perl libref-util-perl libref-util-xs-perl \
            libclass-std-storable-perl libpod-simple-perl \
            libpod-parser-perl libpod-pom-perl libpod-coverage-perl

From the list on the website, on Debian 12 the following packages are not available:

libstorable-perl libpod-usage-perl

but with the ones I installed it works

* * *

### **Step 2: Install required Perl modules**

Install the critical Perl modules (including `Wx` for the GUI):

Copy

    sudo cpanm Wx Wx::Perl::Packager Data::Printer File::LoadLines HarfBuzz::Shaper \
               JavaScript::QuickJS LWP::Protocol::https Mozilla::CA Pod::Usage \
               Scalar::Util String::Interpolate::Named Text::Layout \
               File::HomeDir Image::Info

### **Step 4: For 32-bit Debian 12 I had to do these steps:**

#### Manually install JavaScript::QuickJS

On Debian 12 the package `libjavascript-quickjs-perl` is not available but it can be installed manually

If you wish, do the following inside a folder for this purpose:

Copy

    wget http://www.cpan.org/authors/id/F/FE/FELIPE/JavaScript-QuickJS-0.21.tar.gz
    tar -xzvf JavaScript-QuickJS-0.21.tar.gz

this package “JavaScript-QuickJS-x.xx.tar.gz” if you wish you can upload it to virustotal.com due to the latest known attacks “[Internet Was Weeks Away From Disaster and Nobody Knew It](https://youtu.be/a62HpQpVBh8?si=C8HGbGIVzLK24Nod)”, “[GITHUB HACKED!](https://youtu.be/NapghLlS2I0?si=aNdr_b-3dSSNm4zE)” (I checked it, it is clean)

then I enter the version I downloaded:

Copy

    cd JavaScript-QuickJS-0.21

**Note:** Change the path if you use another version.

Configure and compile manually

Copy

    perl Makefile.PL

if the following message appears it is not an error:

Copy

    Checking if your kit is complete...
    Looks good
    Warning: prerequisite Test::Deep 0 not found.
    Warning: prerequisite Test::FailWarnings 0 not found.
    Warning: prerequisite Test::Fatal 0 not found.
    Generating a Unix-style Makefile
    Writing Makefile for JavaScript::QuickJS
    Writing MYMETA.yml and MYMETA.json

rather warnings about optional test dependencies (Test::Deep, Test::FailWarnings, Test::Fatal). The configuration process (Makefile.PL) completed successfully and generated the files needed for compilation, just continue

Copy

    make && sudo make install

Verify that the modules are installed, put in the terminal:

Copy

    perl -MJavaScript::QuickJS -e 'print "Módulo instalado\n"'

if it was installed, it will say:

Copy

    Módulo instalado

close this terminal instance

* * *

#### Manually install libquickjs-dev from source code

**On Debian 12 `libquickjs-dev` is not available, install it from source code**:

but if you want to review it first, go to:

<https://github.com/bellard/quickjs>

and download the source code with the green button:

<>Code

and upload it to <https://www.virustotal.com/>

then do put (put this in a folder for this purpose):

Copy

    # Instalar QuickJS desde el repositorio oficial
    git clone https://github.com/bellard/quickjs.git
    cd quickjs
    make && sudo make install

and it will be installed (close this terminal instance)

* * *

### **Step 5: Download and compile ChordPro**

**1.-** Download the source code version from GitHub of “App-Music-ChordPro-6.070.7.tar.gz” (in a folder for that purpose):

<https://github.com/ChordPro/chordpro/releases/R6.101.0/>

download the package in a folder for that purpose:

App-Music-ChordPro-6.101.0.tar.gz

Upload it to virustotal

**2.-** Enter the decompressed folder from a terminal

**3.-** Generate the `Makefile` and compile:

Copy

    perl Makefile.PL
    make

**4.-** Install on the system:

Copy

    sudo make install

and they were installed:

    chordpro
    wxchordpro

two programs

* * *

### **Step 6: Verify the installation**

#### **For the CLI version** (command line):

Copy

    chordpro --version

It should show:

Copy

    chordpro --version
    Non-constant field initialiser expression is experimental and may be changed or removed without notice at /usr/local/share/perl/5.36.0/ChordPro/Chords/Transpose.pm line 19.
    This is ChordPro core 6.101.0

For the help:

Copy

    chordpro --help

and there see with which terminal commands to use it

–

#### **For the GUI (Graphical User Interface)**:

Copy

    wxchordpro

The graphical interface should open correctly!

![](images/image_002.webp)

in `Help` and `About Chordpro` you can see the program version

* * *

### **Step 7: Shortcut (optional)**

If you want a launcher in the applications menu, for this process I recommend Gedit, if you don't have it install it:

**1.-** Create a `.desktop` file:

Copy

    sudo gedit /usr/share/applications/wxchordpro.desktop

**2.-** Paste this content:

    [Desktop Entry]
    Name=wxChordPro
    Comment=ChordPro GUI Editor
    Exec=wxchordpro
    Icon=music
    Terminal=false
    Type=Application
    Categories=Audio;Music;

save and close

**3.-** Update the menu, optional, since most likely it is already there:

Copy

    sudo update-desktop-database

* * *
* * *

# Main Features of ChordPro:

  1. **Simplicity and Clarity**: The ChordPro format places the chords directly above the song lyrics, which makes it easy to see when specific chords should be played while singing or playing.
  2. **Use of Tags and Commands**: ChordPro uses specific tags to mark different parts of the song, such as titles, chorus sections, and other structural elements. Some common tags include:

     * `{title: Título de la Canción}`
     * `{artist: Nombre del Artista}`
     * `{chorus}` to mark the beginning of a chorus and `{end_of_chorus}` to mark the end.
  3. **Chords in Brackets**: Chords are written in square brackets and placed on the line of the song lyrics where they should be played. For example:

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

  * **Standardization**: It allows musicians to share and read songs in a uniform and consistent way.
  * **Ease of Use**: Chords placed directly above the lyrics make it easy for musicians to follow the structure of the song.
  * **Technological Support**: Many music editors and applications can process and display ChordPro files, offering additional features such as chord transposition, chord diagram generation and more.

In summary, ChordPro is a powerful and simple tool for song notation, ideal for both beginners and experienced musicians.

* * *

## Example of using ChordPro from the command line to convert a PDF into ChordPro format for some guitar chords

By the way, the files to convert must not contain brackets “[ ]” or curly braces “{ }” because they cannot be converted, since ChrodPro uses these symbols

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

In the terminal, I run (from a terminal located where the file is):

Copy

    chordpro --transpose=2 'nombre-de-tu-archivo.txt'

This will create a PDF file:

‘nombre-de-tu-archivo.pdf’

transposed up two semitones

![Generated PDF](images/image_003.webp) Generated PDF

The program adds the chords as a chart:  
![Added chords](images/image_004.webp)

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

### Example 3: Transpose a .txt file to a .txt file

I want to lower the key of a song that has its lyrics and chords in a .txt text file and I want the process to give me a text file as a result.

**Solution:**  
I have the file:  
[Para ti Oh Señor (Dm).txt](https://mega.nz/file/ahMnRBrT#7dGYuTPwjrtEC_1Pco332cknCgjLmkrk55Qx9nu9Gow)

![Original file](images/image_005.webp) Original file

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

ChordPro will convert it automatically to:

    [G]Santo, santo, [D]santo

    [C]Dios po[G]deroso

And then you can render it to PDF:

Copy

    chordpro cancion.cho

or open it in the GUI:

Copy

    wxchordpro

and it will launch

* * *

## Who uses ChordPro, Example

### songselect.ccli.com

The following service uses it:  
[SongSelect](https://songselect.ccli.com/)

![SongSelect](images/image_006.webp) SongSelect

Example song:  
[Amazing Grace](https://songselect.ccli.com/songs/22025/amazing-grace/viewchordsheet)

The downloaded file is a .txt:  
![Amazing Grace ChordPro.txt](images/image_007.webp)

To transform it to PDF, run `wxchordpro` and look for the file. Select “All files”:  
![wxchordpro window](images/image_008.webp)

Click on “Task - Default preview” and it will open in a PDF viewer. Save the file with a name.

If you want the generated PDF:  
![Amazing Grace PDF](images/image_009.webp)

You can convert it to Word with:  
[ILovePDF](https://www.ilovepdf.com/es/pdf_a_word)

![Conversion to Word](images/image_010.webp) Conversion to Word

* * *

### Free chord songbook in .txt text

I have a songbook of worship songs that I have been making:  
[Wachin Cancionero](https://github.com/wachin/Cancionero)

![Cancionero](images/image_011.webp) Cancionero

Inside the folder:

/Acordes63x110mm

<https://github.com/wachin/Cancionero/tree/main/Acordes63x110mm>

They are also available in .docx and PDF. In the Fonts folder are the fonts used for the .docx documents.

* * *

### Programs that use ChordPro

**ChordSmith** accepts it:  
[Download and use ChordSmith on Linux](https://facilitarelsoftwarelibre.blogspot.com/2023/12/descargar-y-usar-chordsmith-en-linux.html)

![ChordSmith](images/image_012.webp) ChordSmith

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

# How to build the deb

We need to have installed:

Copy

    sudo apt install dh-make-perl libtest-more-utf8-perl libtemplate-perl libjson-relaxed-perl

Debian 12 ships old versions in its repositories, so you need to update them from CPAN.

Install them like this:

Copy

    sudo cpanm PDF::API2
    sudo cpanm Object::Pad
    sudo cpanm JSON::Relaxed::Parser

then have a folder created so that the deb is created inside it, it is not necessary to be in any specific folder since everything necessary will be downloaded, then there put:

Copy

    dh-make-perl --build --cpan App::Music::ChordPro

and if it asks, write:

yes

and then:

sudo

and the .deb file will be created

## deb created but the terminal does not advance

After a while the deb has been created:

libapp-music-chordpro-perl_6.101.0-1_all.deb

but the terminal has remained without advancing at:

Copy

    Installing /home/wachin/AppsLinux/Chordpro/chordpro-deb/App-Music-ChordPro-6.101.0/debian/libapp-music-chordpro-perl/usr/bin/ttc
    Installing /home/wachin/AppsLinux/Chordpro/chordpro-deb/App-Music-ChordPro-6.101.0/debian/libapp-music-chordpro-perl/usr/bin/chordpro
    make[1]: se sale del directorio '/home/wachin/AppsLinux/Chordpro/chordpro-deb/App-Music-ChordPro-6.101.0'
       dh_installdocs
       dh_installchangelogs
       dh_installexamples
       dh_installman
       dh_perl
       dh_link
       dh_strip_nondeterminism
       dh_compress
       dh_fixperms
       dh_missing
       dh_installdeb
       dh_gencontrol
       dh_md5sums
       dh_builddeb
    dpkg-deb: construyendo el paquete `libapp-music-chordpro-perl' en `../libapp-music-chordpro-perl_6.101.0-1_all.deb'.
    make: se sale del directorio '/home/wachin/AppsLinux/Chordpro/chordpro-deb/App-Music-ChordPro-6.101.0'
    --- Done
    Leyendo lista de paquetes... Hecho
    Creando árbol de dependencias... Hecho
    Leyendo la información de estado... Hecho
    *** Notice ***
    Some of the modules in the newly created package are already present
    in other packages.

      PDF::API2 is in 'libpdf-api2-perl' (APT)

It is not hung due to a serious error. That message is a **warning** from `dh-make-perl`.

It is telling you that the package you just created contains modules that also exist in other Debian packages, for example:

    PDF::API2 is in 'libpdf-api2-perl' (APT)

Since the `.deb` has already been created, you can stop with:

    Ctrl + C

Then verify:

Copy

    cd ~/AppsLinux/Chordpro/chordpro-deb
    ls -lh *.deb

To install it:

Copy

    sudo apt install ./libapp-music-chordpro-perl_6.101.0-1_all.deb

And test:

Copy

    chordpro --version
    wxchordpro

That warning is normal because ChordPro brings/uses Perl modules and some already exist on the system.

* * *

### 📌 **Additional notes**

– **Updates**: To update, repeat steps 5 and 6 with the new version.  
– **Documentation**:

Check the help in the interface at:

Help > ChordPro File Format

Check the built-in help (optional from the terminal):

Copy

    chordpro --manual

God bless you
