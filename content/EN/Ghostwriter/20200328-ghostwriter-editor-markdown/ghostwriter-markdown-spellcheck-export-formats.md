---
description: "Install Ghostwriter on MX Linux with cmark, pandoc and hunspell, enable spell checking and export to HTML, EPUB, PDF, Word and other formats."
tags:
  - ghostwriter
  - markdown
  - spell checker
  - document export
  - pandoc
alternate: ES/Ghostwriter/20200328-ghostwriter-editor-markdown/corrector-y-exportacion
---
# Ghostwriter Markdown editor + spell checker + enable export to HTML, HTML5, Open Document Text (Flat XML Format), Rich Text Format, Word Document, PDF, EPUB, LaTeX, others

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-ghostwriter-editor-de-markdown--corrector-ortografico.html

---

This program can be installed from the MX Linux repositories, like many Linux programs

## Update the repositories

    sudo apt update

## **Install Ghostwriter from the terminal + dictionary**  

To install from the terminal:   

    sudo apt install ghostwriter cmark pandoc libtext-multimarkdown-perl hunspell-es

the packages next to ghostwriter are so that this message does not appear:

"pandoc" process timed out and cannot be used.  
QProcess: Destroyed while process ("pandoc") is still running.  
Command "multimarkdown" is not available.  
Command "cmark" is not available

![](images/image_001.webp)

once they are installed, you can export to several files

File --> Export

![](images/image_002.webp)

**cmark** available formats:

![](images/image_003.webp)

HTML  
LaTeX  
man page  

**pandoc** available formats

![](images/image_004.webp)

HTML  
HTML5  
Open Document Text  
Open Document Text Flat XML Format  
Rich Text Format  
Word Document  
PDF (LaTeX)  
PDF (ConTeXt)  
PDF (wkhtmltopdf)  
EPUB v2 Book  
EPUB v3 Book  
Fiction2Book e-Book  
LaTeX  
groff man page

and also others

pandoc main menu, other sub-formats  

![](images/image_005.webp)

**MultiMarkdown** available formats: 

![](images/image_006.webp)

HTML  
OpenDocument Flat XML Format  
LaTeX   
memoir  
LyX  

**Install Ghostwriter from synaptic + dictionaries**

Look for it in synaptic; if you did not have it installed, install it like this:

    sudo apt install synaptic

and look for the package:

ghostwriter  

right-click it and install 

hunspell-es

but you can also see that there are other dictionaries for other languages and you can install them if you would need them, since all the available hunspell ones are there**

![](images/image_007.webp)

In the following image I show you how it appears ready to correct or add to the dictionary words marked in red:   

![](images/image_008.webp)

## Install nice monospaced fonts

I advise you, for example, to install:

iosevka  
<https://github.com/be5invis/Iosevka>   

Also see if one of the following entries guides you:

<https://facilitarelsoftwarelibre.blogspot.com/search?q=fuentes>   

God bless you
