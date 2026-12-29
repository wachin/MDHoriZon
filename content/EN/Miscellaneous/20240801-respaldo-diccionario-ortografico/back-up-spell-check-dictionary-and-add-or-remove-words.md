---
description: "How to back up and edit the personal spell-check dictionary on Linux for Chrome, Firefox, LibreOffice, Ghostwriter, Kate, Inkscape and VNote."
tags:
  - spell-check dictionary
  - hunspell
  - aspell
  - enchant
  - backup
alternate: ES/Varios/20240801-respaldo-diccionario-ortografico/anadir-quitar-palabras
---
# Back up the Spell-Check Dictionary and remove or add words, for LibreOffice, Firefox, Chrome or Chromium, Kate, Ghostwriter, Inkspace, Vnote

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/respaldar-diccionarios-de-correccion-ortografica-en-linux-de-editores-de-texto.html

---

Can you imagine, after two years of using spell checkers and having added several words, having to format the system and losing all that? Well, all the content can be backed up; to do this:

### Chrome or Chromium

Viewing hidden files and folders with Ctrl +H in the file manager, the location of the Google Chrome or Chromium dictionary on Linux is:

Chrome: ~/.config/google-chrome/Default/Custom Dictionary.txt

Chromium: ~/.config/chromium/Default/Custom Dictionary.txt

![](images/image_001.webp)

back up those files.

### Firefox

For Firefox click on:

1. Open your user profile folder: 

Click the menu button with the **three little lines** ≡, in **Help** and select **More Troubleshooting Information**. 

The **Troubleshooting Information** tab will open. 

In the **Application Basics** section in **Profile Directory**

![](images/image_002.webp)

You can also click on **Open Directory**, but since it is not safe to know which program it will open with, it is best that you copy the path; for example, for me it shows:

/home/wachin/.mozilla/firefox/e9hei8dc.default-esr

I can copy that path in the file manager with "**Ctrl + L** " and paste it there with "**Ctrl + V** " and back up the persdict.dat file 

![](images/image_003.webp)

you can open that file with a right-click and edit it with some text editor, adding words or removing them if you don't want any of them.  

### LibreOffice

View hidden files and go to the path:

~/.config/libreoffice/4/user/

when you add a word to the dictionary, a folder called the following will appear:   

workbook

then the full path, if you need it, will be:

~/.config/libreoffice/4/user/workbook

there back up the file:

standard.dic

![](images/image_004.webp)

you can open that file with a right-click and edit it with some text editor, adding words or removing them if you don't want any of them.

### Ghostwriter

To back up the dictionary, go into the following directory and there is the file:

~/.config/ghostwriter/dictionaries/personal

that file named:

personal

![](images/image_005.webp)

you can open it with a right-click and edit it with some text editor, adding words or removing them if you don't want any of them.  

### Kate

In my case, in my user's root:

~/.hunspell_es

~/.hunspell_es_EC

### Inkscape

Inkscape uses the personal dictionary files of the Aspell it uses, which the new version 12 or higher includes in Debian 12 systems (MX Linux 23), new Ubuntu versions ([see this tutorial to install aspell](https://facilitarelsoftwarelibre.blogspot.com/2019/09/instalar-ortografica-para-inkscape.html)). They are in:

~/.config/enchant

![](images/image_006.webp)

Examples:

~/.config/enchant/en_US.dic

~/.config/enchant/es_EC.dic

~/.config/enchant/es_EC.exc   

Inkscape 1.2 and other programs that use Aspell usually store their personal dictionaries inside the .config/enchant directory, which is located in the user's HOME directory.

This is something important to keep in mind, since the location of the personal dictionary can vary depending on the Linux distribution being used. It is possible that there are some Linux distributions where it is in another path, such as directly in the root of HOME, for example:

~/.aspell.en.pws

right-click the .dic file and edit it to add or remove words. Also the .pws  

### VNote

VNote uses Hunspell for spell-check dictionaries, [click here](https://facilitarelsoftwarelibre.blogspot.com/2025/05/como-instalar-el-correcctor-ortografico-en-vnote-editor-de-markdown.html) to install, and when you choose a language and when you **add** a new word (with right-click > Spelling "dic" > Add to Dictionary) that word will be added to the dictionary in your HOME; for example, for Ecuadorian Spanish the file will be created:

~/.hunspell_es_EC

the following image shows the hidden file (Ctrl + H) created when adding a word to VNote's dictionary:

![](images/image_007.webp)

to manually add words to the dictionary or remove them, right-click the dictionary file and open it with some text editor and edit it.

God bless you

### Search keywords   

Keywords and synonyms that can help more people find this tutorial:

### Main keywords:

  * Back up Linux dictionaries 
  * Copy spell-check dictionaries 
  * Save custom words Linux 
  * Recover program dictionaries Linux 
  * Custom dictionaries Linux 

### Synonyms and related terms:

  * Backup Linux dictionaries 
  * Export spell-check dictionaries 
  * Restore Chrome, Firefox, LibreOffice dictionaries 
  * Hunspell, Aspell, Enchant dictionaries 
  * Save added words in Linux 
  * Custom spelling backup 
  * Recover personal dictionary Ghostwriter, Kate, VNote 
  * Location of program dictionaries Linux 
  * Edit dictionaries manually Linux 
  * Migrate dictionaries between installations 

### Program-specific searches:

  * Back up Chrome Linux dictionary 
  * Copy Custom Dictionary.txt Chromium 
  * Save persdict.dat Firefox 
  * Backup standard.dic LibreOffice 
  * Ghostwriter Linux personal dictionary 
  * Hunspell_es in Kate 
  * Enchant dic Inkscape 
  * Aspell Ubuntu vs Debian 
  * Add words VNote Hunspell 

### Technical and alternative terms:

  * Linux spell-check dictionaries 
  * Spell-check dictionaries backup 
  * Personal word list Linux 
  * Linux custom dictionary location 
  * How to save added words in Linux apps 

### Tags

To improve its visibility in search engines:  
**#Linux #Dictionaries #Backup #Spelling #Hunspell #Aspell #Enchant** " 

### REFERENCES

**Recover important data from a previous profile**  
<https://support.mozilla.org/es/kb/recuperar-datos-importantes-desde-un-perfil-anteri#w_diccionario-personal>

**Google Chrome Dictionary Location**  
<https://superuser.com/questions/280181/google-chrome-dictionary-location>

**Where are words stored when using the "Add word to dictionary" feature within a text editor?**  
<https://askubuntu.com/questions/817770/where-are-words-stored-when-using-the-add-word-to-dictionary-feature-within-a>

**How to export or get a copy of the dictionary with the new words added there. I am using hunspell in terminal**  
<https://stackoverflow.com/questions/72637031/how-to-export-or-get-a-copy-of-the-dictionary-with-the-new-words-added-there-i>
