---
description: "Compress a scanned PDF with LibreOffice Draw so it can be emailed, with the settings used, size tests and a simple proportion calculation."
tags:
  - libreoffice draw
  - pdf compression
  - scanned pdf
  - libreoffice
alternate: ES/LibreOffice/20200328-comprimir-pdf-escaneado/libreoffice-draw
---
# How to compress a (SCANNED) PDF using LibreOffice Draw

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2020/06/como-comprimir-un-pdf-usando.html

---

I want to email a PDF to my friend Oly, but the PDF is 29.9MB and Gmail only allows free accounts to send up to 20MB, so I compressed it using LibreOffice Draw; these are the steps:  

**REQUIREMENTS**  
You need to have LibreOffice installed, which is cross-platform and available for Windows, MAC OS X, and Linux  

<https://es.libreoffice.org/>  

**KEEP IN MIND**  
This PDF I am going to compress was made by scanning a book/booklet and is made up entirely of images, but if you have a PDF that contains "**text + images** " and you want to compress it, I advise you to also remove from that PDF only the pages that are images and compress those separately with LibreOffice, because when a PDF has **"text"** it takes up less space than images and it is not worth compressing a PDF with text with LibreOffice, since instead of reducing its weight you will increase it; I also tell you that extracting parts from a PDF is somewhat complicated (then you would have to join them again), you can use tools such as [PDFSam](https://pdfsam.org/es/) or other tools, or only if there is some program that can compress only the images in a PDF and leave the text intact (I searched and used an online service and it did not work for me). What I do know is that when you make a document in programs such as LibreOffice, WPS Office [these have the option to compress images](https://facilitarelsoftwarelibre.blogspot.com/2020/06/comprimir-las-imagenes-en-un-documento.html), and you must also have Microsoft Office.  

**INSTRUCTIONS**  
Open your PDF in LibreOffice Draw  

![](images/image_001.webp)  

then click on Export As:  

![](images/image_002.webp)  

and by default it looks like this:  

![](images/image_003.webp)  

and according to several tests, for me (in my case) the best was this configuration:  

![](images/image_004.webp)  

now you have to wait, you can see it in the progress bar (it may take more or less depending on the power of your computer):  

![](images/image_005.webp)  

and here I show you the before and after of the PDF:  

![](images/image_006.webp)  

If you look closely, the difference is not that big; it can be read well and sent by email.  

**MY TESTS**  
Here I leave you all the files I obtained from my tests; there is the original one, which is 29.9MB:  

<https://drive.google.com/drive/folders/11rKfsNZ8vGwentaifwy17ydVwvA0E7sw?usp=sharing>  

**CALCULATIONS**  
and I also leave you some calculations; they are not very exact, but they give you some idea  

Original PDF 29.9MB  

In LibreOffice Draw  

compressed to jpg at 83% 150dpi gives 19.1MB  
compressed to jpg at 80% 150dpi gives 17.1MB  
compressed to jpg at 70% 150dpi gives 13.5MB  

**Calculations for other PDFs**  
If in LibreOffice Draw a PDF exported to be compressed to jpg at 83% gives 19.1MB, how many MB will it have if I compress it at 85%?  

**Possible solution**  

PDF jpg 83% --> 19.1MB  
PDF jpg 85% --> X  

x=85x19.1/83  
x=**19.5MB** ANSWER  

but nevertheless, when I converted it the file was 20.3MB, so the size a PDF compressed this way will end up having cannot really be calculated with a simple rule of three, but we can get some idea. Well, I do not know if someone has a better mathematical calculation to do it; let me know if so.  

This method worked for me because it lets me calculate according to what I want to do, unlike the online services I found (I do not know if there is any program that does it).  

God bless you  

**REFERENCE:**  

**compression - How can I reduce the file size of a scanned PDF file? - Ask Ubuntu**  
<https://askubuntu.com/a/786795/145772>
