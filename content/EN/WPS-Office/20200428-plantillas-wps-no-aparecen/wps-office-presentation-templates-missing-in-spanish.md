---
description: "How to copy WPS Office presentation templates from the English or Chinese MUI to the es_ES MUI so they appear with the Spanish interface."
tags:
  - wps office
  - presentation templates
  - spanish
  - linux
alternate: ES/WPS-Office/20200428-plantillas-wps-no-aparecen/interfaz-en-espanol
---
# WPS Office Presentation Linux templates do not appear when the interface is set to Spanish

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/01/las-plantillas-wps-office-presentation.html

---

When WPS Office Presentation is in English, the templates do appear to use them in our presentations, but when the program interface is set to Spanish they disappear.  

In the following one with the interface in English while on the "**Design** " tab:  

![](images/image_001.webp)  

you will see that they do appear:  

![](images/image_002.webp)  

but when you change the language of the application, for example to Spanish:  

**How to install WPS Office 2019 (32 and 64 bits), set it to Spanish + Spanish-Spain Spell Check Dictionary on Linux (Ubuntu, Debian, Fedora, OpenSuse, etc.)**  
<https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html>

the themes disappear while on the "**Designs** " tab:  

![](images/image_003.webp)  

**The solution** is to copy them from the [MUI](https://es.wikipedia.org/wiki/Interfaz_de_Usuario_Multiling%C3%BCe) in English and paste them into the MUI we are using. To do that quickly put in the terminal:  

**Install Templates from the en_US MUI** _(US English)_**into the es_ES MUI** _(Spanish Spain)_. The following I was able to do in [WPS Office 2019 v11.1.0.8392](https://facilitarelsoftwarelibre.blogspot.com/2019/10/como-instalar-wps-office-2019-32-y-64.html) :  

     cp -r /opt/kingsoft/wps-office/office6/mui/en_US/templates/presentationdesigns/ ~/.local/share/Kingsoft/office6/mui/es_ES/templates/

**Note:** In the WPS Office 11.1.0.11698 version those templates are not in the English MUI:  

![](images/image_004.webp)

**Install Templates from the zh_CN MUI** _(Chinese_ _Hong Kong)_**into the es_ES MUI**  

    cp -r /opt/kingsoft/wps-office/office6/mui/zh_CN/templates/presentationdesigns/ ~/.local/share/Kingsoft/office6/mui/es_ES/templates/

![](images/image_005.webp)

Restart the application (if you had it open close it and open it again), and now yes, they appear:  

![](images/image_006.webp)  

**Manual installation**  
If you want to do it by browsing manually do it like this  

in your file manager go to:  

/opt/kingsoft/wps-office/office6/mui/en_US/templates/presentationdesigns/  

copy all those files and paste them in:  

.local/share/Kingsoft/office6/mui/es_ES/templates/  

for that you must press "Ctrl + H" (that shortcut for Nautilus and others like Caja, etc., and for Dolphin "Alt + .") to see the hidden files and be able to get there.  

and the same with:  

/opt/kingsoft/wps-office/office6/mui/zh_CN/templates/presentationdesigns/  

and paste them in:  

.local/share/Kingsoft/office6/mui/es_ES/templates/  

**HOW TO USE THE THEMES**  
Here you can see that I have used one:  

![](images/image_007.webp)  

I am going to add a new one   

![](images/image_008.webp)  

it looks like this:  

![](images/image_009.webp)  

right-click on it and there you will be able to choose which of the templates you want to use in such section:  

![](images/image_010.webp)  

God bless you
