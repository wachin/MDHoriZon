---
description: "Install the Spanish thesaurus dictionary mythes-es and set its path in LyX to use the Thesaurus tool."
tags:
  - lyx
  - thesaurus
  - mythes-es
  - spanish
  - ubuntu
alternate: ES/LyX/20191001-diccionario-sinonimos-espanol/instalar-en-lyx
---
# How to install a Spanish thesaurus dictionary for LyX on Ubuntu, Debian, antiX

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-diccionario-de-sinonimos.html

---

When you want to use the thesaurus dictionary in LyX, this message appears:  

> The path to the thesaurus dictionary has not been specified.
> 
> The dictionary is not functional.
> 
> See section 6.15.1 of the User Guide for
> 
> the configuration instructions.

To install the thesaurus dictionary open Synaptic and search for the package:  

mythes-es  

once installed, in the information about the installed files there is the following path:  

/usr/share/mythes/  

![](images/image_001.webp)  

this path must be copied and pasted into LyX in  

Tools/Preferences/Paths  

there, in the thesaurus path, paste it, it should look like this:  

![](images/image_002.webp)   

Usage  

To use it, select a word and click on the "Thesaurus" button:  

![](images/image_003.webp)  

but the option is also in "Tools/Thesaurus"  

and the following window will appear, there search and choose the Spanish language:  

![](images/image_004.webp)  

and there search for Spanish:  

![](images/image_005.webp)  

**Note:** It is easier to reach the desired language: when you click on the little arrow, type the name of the Spanish language on the keyboard. Oh, by the way, not all words have synonyms  
