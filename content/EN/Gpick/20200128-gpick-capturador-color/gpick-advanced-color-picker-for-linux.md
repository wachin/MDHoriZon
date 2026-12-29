---
description: "Gpick, an advanced color picker for Linux: how to capture a color from the desktop, read its RGB and alpha values and use it in Inkscape."
tags:
  - gpick
  - color picker
  - color
  - inkscape
  - linux
alternate: ES/Gpick/20200128-gpick-capturador-color/mint-ubuntu-debian-fedora
---
# Gpick, an advanced color picker for Linux (Mint, Ubuntu, Debian, Fedora, Deepin, etc.)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/gpick-capturador-avanzado-de-color.html

---

Gpick is used to capture the colors from some part of the desktop, for example a photo we are editing in Gimp, an interface of some application, or a part of something we see in a web browser and want to know its value to enter it into, for example: Inkscape, Gimp, WPS Office, LibreOffice, etc  
![](images/image_001.webp)  

Gpick - an advanced color picker  
<http://www.gpick.org/>  

**INSTALLATION:**  
Enter in a terminal:   

    sudo apt-get install gpick

**HOW TO USE**  
In the following example I have a photo that I have opened in Gimp:  

![](images/image_002.webp)  

and I want to know what color the trunk of a tree is; to find out, in the image above I put an arrow for you:  

![](images/image_003.webp)  

and that is how it will have captured the color from the image (to exit capture mode press ESC or press the button again)  

![](images/image_004.webp)  

now I right-click so it shows me the options in which it will give me the values:  

![](images/image_005.webp)  

and this is what it gives me:  

#704D31  

of these numbers you should know that the first two are **Red**, the two in the middle **Green**, and the last two **Blue**, like this:  

70 = **Red**  
4D = **Green**  
31 = **Blue**  

this I can enter in Inkscape. In the following image I will double-click on that option:  

![](images/image_006.webp)  

there you see that at the end there are two more values; those are the Alpha (transparency) ones, like this:  

![](images/image_007.webp)  

and now pasting the value:  

![](images/image_008.webp)  

and you will see that two ff are automatically added at the end:  

![](images/image_009.webp)  

that is, if we take it from there it will be:  

#704D31ff  

these two hexadecimal numbers may or may not be necessary in some program, so you can omit them if that is the case  

God bless you  
