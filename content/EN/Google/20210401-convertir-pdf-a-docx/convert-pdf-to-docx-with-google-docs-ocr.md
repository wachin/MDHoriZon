---
description: "Tutorial to convert PDF to .docx, .odt, .rtf, .txt, .html or .epub with Google Docs (including OCR) and quality comparison with pdf2doc and Zamzar."
tags:
  - google docs
  - pdf
  - docx
  - ocr
  - file conversion
alternate: ES/Google/20210401-convertir-pdf-a-docx/google-docs-ocr-zamzar
---
# Convert PDF to .docx with Google Docs (including OCR) online and comparison with pdf2doc.com, zamzar.com

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/04/convertir-pdf-a-docx-odt-rtf-txt-html-epub-con-google-docs.html

---

**20260825 Update.- I have run some tests on <https://www.ilovepdf.com/es/pdf_a_word> and this service is now superior to Google Drive.**

I have a PDF that I want to convert to docx, and it can be converted to that and other formats with Google Docs

## REQUIREMENTS

  * A PDF document (with embedded text or a scanned book PDF that contains no embedded text, only images)  
  * A Google account   

## LIMITATIONS

  * 80 pages per PDF (if you upload a PDF file with more pages, the rest will not appear)
  * Regarding PDF weight, I have uploaded from very small ones to 6.7 MB, and heavier ones can be uploaded; up to 38 MB I uploaded for a scanned book where each page was an image with no embedded text, but Optical Character Recognition (OCR) takes quite a while and sometimes a few extra files are created, but it has worked for me.
  * For the text in the images to be converted to text (OCR), the letters must be at least 10 pixels high, meaning each scanned page must be of good quality.  

**Note**: You can use a program that splits PDFs according to weight and adjust the number of pages, for example [pdfsam](https://pdfsam.org/es/), or also by extracting several parts from the PDF and uploading them one by one to Google Docs  

**Note 2:** Also, when converting from PDF to docx with Google Docs, image quality is lowered somewhat (I explain this at the end of the document) 

## AVAILABLE FORMATS   

It can also be converted to the following formats:

.docx   
.odt  
.rtf  
.txt  
.html  
.epub  

## INSTRUCTIONS   

Go to Google Drive:

<https://drive.google.com/drive/my-drive>

there click on settings:

![](images/image_001.webp)

there check:

![](images/image_002.webp)

in the following image I explain that I am going to enable list view, since that is what I am used to:   

![](images/image_003.webp)

now I am going to upload the document:

![](images/image_004.webp)

**In the following example I** am going to upload an important document from Eastern Virginia Medical School about Covid-19: [evms.edu/covidcare](https://www.evms.edu/covid-19/covid_care_for_clinicians/)

Click

<https://covid19criticalcare.com/wp-content/uploads/2020/12/FLCCC_Alliance-I-MASKplus-Protocol-ESPANOL.pdf>

I found this file by searching here:   

<https://covid19criticalcare.com/treatment-protocols/espanol/>

<https://covid19criticalcare.com/treatment-protocols/>

to upload the file to Google Drive click on (you can place it in a specific folder if you wish):  

![](images/image_005.webp)

and waiting for the document to upload:

![](images/image_006.webp)

once uploaded, right-click on it and open with Google Docs:

![](images/image_007.webp)

**Note:** You can also double-click on the PDF file and the option to open it with Google Docs will appear at the top center.  

and once it opens in Google Docs, then click on File:

![](images/image_008.webp)

and click on Download and there choose the format, whether .docx .odt .rtf .txt .html .epub

![](images/image_009.webp)

## When the PDF is very heavy  

If your PDF is very large, Google Drive may not accept it, but you can use a program such as, for example:

pdfsam 

on Linux Debian, Ubuntu it is installed like this:

    sudo apt install pdfsam

For Windows or MAC you can download it from:

[https://pdfsam.org/es/](https://pdfsam.org/es/)

to split it into smaller pieces, for example 2 MB each or 4 MB or a little more each

It is also true that if you do not have installed the fonts with which the document was made, it will not look right  

But generally PDF viewer programs show the font names in properties, for example 

Okular

in:

File / Properties

![](images/image_010.webp)

and knowing the name you can search for them on the internet and install them

perhaps some of the following topics may be useful to you about installing fonts:

[https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes](https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes)

## COMPARISON of image quality:

Comparison between the original PDF document and the one converted to docx by Google Docs

![](images/image_011.webp)

### Solution to the low image quality of Google Docs conversion

You can open the PDF with LibreOffice and extract from there the images you need with good resolution, but if the file is very large and your computer does not have enough power it could freeze; to solve that you can split the file into several parts with, for example, pdfsam, and then open the sheet or sheets you need. You can also do the same with Inkscape 1.3 and later.

## **BETTER ONLINE CONVERTERS**

I should also mention that I have tried the following services converting PDF to docx and they do not lose as much image quality from a document:  

**PDF to DOC – Convert PDF to Word online**  
<https://pdf2doc.com/>
<https://pdf2docx.com/>

**pdf to Word | Zamzar - Free online file conversion**  
<https://www.zamzar.com/convert/pdf-to-Word/>

Give it a try, upload some PDF, convert it and compare the image. But these have some limitations, such as the number of times you can convert per day, and others are paid.

**REFERENCES:**  

**Convert PDF into MS Word format using Google Docs**  
<https://www.gtricks.com/docs/convert-pdf-into-ms-word/>

[80-page limit when opening PDF files with Google Docs](https://support.google.com/docs/thread/181641215/80-page-limit-when-opening-pdf-files-with-google-docs?hl=en-au#:~:text=When%20trying%20to%20open%20with,the%20first%2080%20pages%20appear.)

[Limit of the PDF files to be converted to text using google drives image to text feature](https://support.google.com/docs/thread/59838144/limit-of-the-pdf-files-to-be-converted-to-text-using-google-drives-image-to-text-feature?hl=en)

[Convert PDF and photo files to text](https://support.google.com/drive/answer/176692?co=GENIE.Platform%3DDesktop&hl=en&sjid=14758255437312832481-NA)
