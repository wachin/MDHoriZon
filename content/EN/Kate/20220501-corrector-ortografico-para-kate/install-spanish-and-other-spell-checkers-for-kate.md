---
description: "How to install the Spanish and other language spell checker for the Kate text editor with hunspell, sonnet-plugins and hspell."
tags:
  - kate
  - spell checker
  - hunspell
  - sonnet
  - hspell
alternate: ES/Kate/20220501-corrector-ortografico-para-kate/sonnet-y-hunspell
---
# Install the Spanish and other language spell checker for the Kate text editor with sonnet-plugins and hunspell

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2022/05/instalar-corrector-ortografico-idioma-espanol-en-kate.html

---

On a Linux Operating System that is not KDE, Kate will not come installed, and if you install it, it will not have the spell checker, but you can install it like this:   

## Installation

### From Synaptic

I think it is good to use Synaptic because when you search for hunspell, other dictionaries are shown there:

![](images/image_001.webp)   

the translation of what it says there is:

> This is the Spanish dictionary to use with the hunspell spell checker. Hunspell is a spell checking library and program and morphological analyzer, designed for languages with rich morphology and complex word compounding or character encoding. It is based on MySpell and has a terminal interface similar to Ispell that uses the Curses library, an Ispell pipe interface and a LibreOffice UNO module. 

from there I have installed for the Spanish language, and there are also many other languages that you might need

### Installation from the terminal

You can install it from the terminal like this:   

    sudo apt install hunspell-es sonnet-plugins

now if you had Kate open, close it and open it again   

## Enable the spell checker   

If you want, you can enable "Automatic spell checking", click on:

Tools / Check spelling / Automatic spell checking

![](images/image_002.webp)

or you can just check the spelling:

![](images/image_003.webp)

### In case you need a spell checker for Hebrew, install hspell

Hspell is a spell checker for Hebrew. It checks writing without nikkud (Ktiv Male) and follows the rules established by the Academy of the Hebrew Language; install it like this:

    sudo apt install hspell

**REFERENCE**  

**unity - Missing dictionaries for spell-checking with kate and kile - Ask Ubuntu**  
<https://askubuntu.com/a/589698/145772>  
