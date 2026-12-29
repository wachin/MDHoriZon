---
description: "Install and use spell checking in Inkscape 1.3 with aspell dictionaries; also install the Spanish dictionary for Inkscape 0.92."
tags:
  - inkscape
  - spell checking
  - aspell
  - dictionary
alternate: ES/Inkscape/20190128-correccion-ortografica-inkscape/instalar-diccionario
---
# Install spell-check dictionary for Inkscape 1.2, 1.3, 0.92

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/instalar-ortografica-para-inkscape.html

---

## How to install and use spell checking in Inkscape 1.3

Open Synaptic and search for (if it is already installed, skip this step):

aspell

![](images/image_001.webp)

I installed:

aspell-es (Spanish)  

and install the languages you need:

aspell-eu Basque (Euskera) dictionary for aspell  
aspell-am Amharic dictionary for GNU Aspell  
aspell-de German dictionary for aspell  
aspell-eo Esperanto dictionary for aspell  
aspell-ar Arabic dictionary for aspell  
aspell-bg Bulgarian dictionary for aspell  
aspell-ca Catalan dictionary for GNU Aspell  
aspell-es Spanish dictionary for GNU Aspell  
aspell-et Estonian dictionary for Aspell  
aspell-fo Faroese dictionary for aspell  
aspell-fr French dictionary for aspell  
aspell-he Hebrew dictionary for aspell  
aspell-hu Hungarian dictionary for aspell  
aspell-ku Kurdish dictionary for aspell  
aspell-lv Latvian dictionary for Aspell  
aspell-nl Dutch dictionary for Aspell  
aspell-pl Polish dictionary for aspell  
aspell-ru Russian dictionary for Aspell  
aspell-kk Kazakh dictionary for GNU Aspell  
aspell-sl Slovenian dictionary for GNU Aspell  
aspell-cs Czech dictionary for GNU Aspell  
aspell-cy Welsh dictionary for GNU Aspell  
aspell-el Greek dictionary for GNU Aspell  
aspell-eo-cx7 Esperanto dictionary for aspell, "cx" 7bit encoding  
aspell-fa Persian dictionary for GNU Aspell  
aspell-hr Croatian dictionary for GNU Aspell  
aspell-hy Armenian dictionary for GNU Aspell  
aspell-is Icelandic dictionary for GNU Aspell  
aspell-it Italian dictionary for GNU Aspell  
aspell-It Lithuanian (LT) dictionary for aspell  
aspell-ro Romanian dictionary for GNU aspell  
aspell-sk Slovak dictionary for GNU Aspell  
aspell-sv Swedish dictionary for GNU aspell  
aspell-tl Tagalog dictionary for GNU Aspell  
aspell-uk Ukrainian dictionary for GNU Aspell  
aspell-uz Uzbek dictionary for GNU Aspell  
aspell-ar-larg Large Arabic dictionary for aspell  
aspell-br Breton dictionary for GNU Aspell  
aspell-en English dictionary for GNU Aspell  
aspell-hi Hindi (hi) dictionary for GNU aspell  
aspell-hsb Upper Sorbian dictionary for GNU Aspell  
aspell-mr Marathi (mr) dictionary for GNU Aspell  
aspell-no Norwegian dictionary for aspell  
aspell-pa Punjabi (pa) dictionary for GNU aspell  
aspell-ta Tamil (ta) dictionary for GNU aspell  
aspell-te Telugu (te) dictionary for GNU aspell  
aspell-bn Bengali (bn) dictionary for GNU aspell  
aspell-da The comprehensive Danish dictionary (DSDO), aspell  
aspell-de-190 Traditional German dictionary for aspell  
aspell-ga Irish (Gaeilge) dictionary for GNU aspell  
aspell-gl-min Aspell dictionary for Galician (minimos)  
aspell-kn Kannada (kn) dictionary for GNU aspell  
aspell-or Oriya (or) dictionary for GNU aspell  
aspell-gu Gujarati (gu) dictionary for GNU aspell  
aspell-pt Portuguese dictionary for GNU aspell (old package)  
aspell-ml Malayalam (ml) dictionary for GNU aspell  
aspell-pt-br Brazilian Portuguese dictionary for GNU Aspell  
aspell-pt-pt European Portuguese dictionary for GNU Aspell  

then, if you had Inkscape 1.3 open, close it and open it again, and to select the language you need click on:

**Text - Check Spelling ...**

![](images/image_002.webp)

and there choose the one you need; I ended up installing two:

aspell-es

aspell-de

click where the following image explains, because there are variations for the countries:  

![](images/image_003.webp)

you can select other dictionaries depending on which ones you have installed.:

![](images/image_004.webp)

**Note:** You must close and reopen Inkscape so that it recognizes the newly installed dictionaries (if you install any).

**Additional settings** are in:

**Edit - Preferences - Spelling**

![](images/image_005.webp)

And to correct a misspelled text, click the button:**Start**

![](images/image_006.webp)

and there choose the suggestion shown to you, as you need, and click**Accept** and repeat the process

### **For Inkscape 0.92**

For this version 0.92, check whether the spell checker is installed, here:  

![](images/image_007.webp)  

if nothing appears:  

![](images/image_008.webp)  

you must install the following packages for the Spanish language:  

aspell  
aspell-es  

I use Synaptic to install things on Linux. If you don't have it installed, put this in the terminal:

    sudo apt-get install synaptic

Mark the packages:  

![](images/image_009.webp)  

apply the changes:  

![](images/image_010.webp)  

Now the Spanish language will appear in Inkscape:  

![](images/image_011.webp)  

Right, if you want to use the English spell checker you must install the package:  

aspell-en  

If you install it, you will notice that several options appear:  

![](images/image_012.webp)  

this is because there are several variants for that language.  

If you install it, I recommend you configure it like this:  

![](images/image_013.webp)  

Spanish first and then English, or the other way around if you want, depending on which one you will use more  

**Note:** If you had the program open when doing this, you must close it and open it again.  

Now when you have a text written in a paragraph, you must click on the text:  

![](images/image_014.webp)  

and there click on the option  

![](images/image_015.webp)  

and there on the right it will show:  

![](images/image_016.webp)  

and if I click on the other one, it will show the other:  

![](images/image_017.webp)  

God bless you
