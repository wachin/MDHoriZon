---
description: "Tutorial to install and use tuttut, which converts a MIDI file into guitar or bass tablature, using Python, pip3 and PATH."
tags:
  - tuttut
  - midi
  - tablature
  - guitar
  - linux
alternate: ES/Tuttut/20240128-midi-a-tablatura-guitarra/conversion-con-tuttut
---
# Convert a MIDI file into guitar tablature (or any fretted string instrument such as the bass) with tuttut

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/convierte-un-archivo-midi-en-tablaturas.html

---

Tuttut converts a MIDI file into guitar tablature or any fretted string instrument such as a bass, and others

<https://github.com/natecdr/tuttut>

### Tested on

MX Linux 21

### Install dependencies

To install it, install some dependencies:

    sudo apt install python3-pip python3-dev python3-tk libboost-numpy-dev

then install some python packages using pip3

**Note:** If you use a Linux operating system that asks you to create a python virtual environment, see [this tutorial](https://facilitarelsoftwarelibre.blogspot.com/2024/08/pip-no-me-deja-instalar-paquetes-de-python-en-debian-12.html), because you will have to activate it.

    pip3 install --upgrade pip

![](images/image_001.webp)

`then install the following package:`

    pip3 install eel

![](images/image_002.webp)

`and now install tuttut with the following command:`

    pip3 install tuttut

![](images/image_003.webp)

this part takes quite a while

`the program will be installed in:`

`  
`

`~/.local/bin`

`  
`

`we can launch it as follows by going there from a terminal:`

`  
`

`

    cd ~/.local/bin

`

`  
`

`[![](images/image_004.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgf4JXgV1Ns2fS3SndPcR3TSFUENBFiGJIzLroNB1z3PQbjkQpqH0Mynw0b0YZYIM_8hlIMkkzMJ2Ogl2k9Cx0qhOi-6bZj8FOmXfaEcj3kIJMtnPnT65gr7r1QAT-n71OIknDbi3boe8U1ViANWAw6GRi08I86y3Eyfffxk55Da1BqTl1VIdenLtZULro/s734/20240719-234400%20local%20bin.png)`

`  
`

`and launching it:`

`  
`

`

    tuttut

`

`  
`

`[![](images/image_005.webp)](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwIaeVpVbv7-ZcIzqVftOHCfRxyL5nmvyMArhHjueUW8et37a7fQtsdmAYI95C1xJI3cbCS2tQh4YqhtwxsiONqlXdSze5-Z7jRUe2V102VdhECF547BJTfwmpwOpIJjhlALHBT-KHc4IXx2BDmnbupKz417hlJRqK1Fhcza8Ado_OT8EuQ9nawbDExhE/s734/20240719-234605%20tuttut%20lanzado.png)`

`  
`

### Adding the executable to PATH

I want the operating system to recognize the place where the executable is located so I can launch it from the terminal from any location in the terminal without having to go there, that is, as if it were any other installed program that can be launched from the terminal; to do this I need to add the path:

~/.local/bin

to PATH; to do this, I must, with some text editor, open the hidden file in HOME:

.bashrc 

to see hidden files Ctrl + H and copy the following line at the end there:

export PATH=$PATH:~/.local/bin

and paste it at the end of the .bashrc file and Save and close

![](images/image_006.webp)

If you want that change to take effect right away, you can put that line in the terminal:

    export PATH=$PATH:~/.local/bin

and it will remain in the session's memory that PATH is loaded, until you log out and log in again or reboot, and then it will already be loaded

After adding it to PATH, the next time you turn on the computer you will not have to put anything again, only:

tuttut

**Note:** If you use a Linux operating system that asks you to create a python virtual environment, see [this tutorial](https://facilitarelsoftwarelibre.blogspot.com/2024/08/pip-no-me-deja-instalar-paquetes-de-python-en-debian-12.html), because you will have to activate it before typing tuttut.

To see that the system already recognizes it, put in a terminal:

    printenv PATH

there it will be shown added to PATH.

### Loading a MIDI into tuttut

`

Now you must select a MIDI with a single line / track / instrument track **(it must not have several instruments because otherwise it does not work)**:  
`

` `

`  
`

![](images/image_007.webp)

`  
`

`  
`

look for the file:

![](images/image_008.webp)

be careful, it gets confusing when looking for the file:

![](images/image_009.webp)

let me explain that my MIDI file is this one:

<https://github.com/wachin/midisaya.com-Dev-Pack/blob/main/midisaya.com%20(Artistas)/Danilo%20Montero/Eres%20todo%20poderoso%20-%20Danilo%20Montero%20(MIDI%20desconocemos).MID>

I opened it on Linux using QjackCtl (you can use [Ubuntu Studio](https://ubuntustudio.org/), [AV Linux](https://www.bandshed.net/) or configure JACK[ yourself](https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html)), and after turning on QjackCtl and clicking Play I opened Qsynth and chose a SoundFont (you must use [one](https://facilitarelsoftwarelibre.blogspot.com/search/label/SoundFonts)), and I opened Muse and there I loaded the MIDI and removed the tracks except the bass, and then I opened it with MuseScore so that it recognizes the bass well and adapts it properly, and then I exported it to MIDI, and that is the one I will use in tuttut (Note: this one can also be opened in TuxGuitar):  

![](images/image_010.webp)

Select the folder where it will be exported:

![](images/image_011.webp)

Press Tabify (to tabify).  

You can change the tuning in the settings, gear icon in the upper right corner

there are even presets for common instruments:  

![](images/image_012.webp)`

guitar

ukulele

bass  

### Expected results  

This is the kind of result you expect to get:

    G |||--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|--------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|--------------------|----------------------|---------------------|------2-------2-------|------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|------1-------1-------|---------------------|------4-------4-------|--------------------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|--------------------|-----------------||  
    D |||--------------------|------------------|--------------------|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|--------------------|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|--------------------|------------------|0------0------0-----|------------------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|-----2-------2------|------4-------4-------|------0-------0------|0--0-----0------------|------------------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|----------------------|------2-------2------|2--2-----2------------|-----4-------4------|--------------------|------------------|--------------------|------------------|--------------------|------------------|--------------------|--------------------|-----------------||  
    A |||2------2---------0--|2------2----------|2------2---------0--|2------2----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0--0--0--0--------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2------2---------0--|2------2----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0------0----------|2------2------2--0--|------------------|--------------------|0--0--0--0--------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0-------0-----------|2--2-----2---------0--|---------------------|----------------------|0--0--0--0--------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4--4-----4---------2--|0--0-----0-----------|-------------------0--|2-------2-----------|4------4---------2--|4------4----------|4------4---------2--|4------4----------|4------4---------2--|4------4----------|4------4---------2--|4------4---------2--|4----------------||  
    E |||--------------2-----|------------------|--------------2-----|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|--------------2-----|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|--------------------|3------3----------|-----------------3--|------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|--------------------|----------------------|3--3-----3-----------|-------------------3--|------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|----------------------|---------------------|----------------------|--------------------|--------------4-----|------------------|--------------4-----|------------------|--------------4-----|------------------|--------------4-----|--------------4-----|-----------------||

But whichever text editor you choose must be used without line wrapping; for example, for the Gedit text editor at first it looks like this:

``

![](images/image_013.webp)

open the Preferences:

![](images/image_014.webp)

and when you disable text wrapping:

![](images/image_015.webp)

it looks like this:  

![](images/image_016.webp)

`

### To see the tablature properly in Kate

You must configure Kate with a monospaced font, and when opening the tablature it will look like this:

![](images/image_017.webp)

to fix it go to:

> Preferences > Configure Kate > Appearance > General

and there uncheck:

Dynamic word wrap

![](images/image_018.webp)

and there it does:

![](images/image_019.webp)

God bless you  

### REFERENCES:

**ERROR: Could not build wheels for scipy which use PEP 517 and cannot be installed directly**  
<https://stackoverflow.com/questions/61365790/error-could-not-build-wheels-for-scipy-which-use-pep-517-and-cannot-be-installe>

**Eel**  
[https://pypi.org/project/Eel/ ](https://pypi.org/project/Eel/)  

**tuttut**  
<https://github.com/natecdr/tuttut>

**How to set your $PATH variable in Linux**  
<https://opensource.com/article/17/6/set-path-linux>
