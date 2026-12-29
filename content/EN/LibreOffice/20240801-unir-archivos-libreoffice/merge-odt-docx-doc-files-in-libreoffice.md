---
description: "How to insert and merge several .odt, .docx or .doc files into a single LibreOffice Writer document using a document master and sections."
tags:
  - libreoffice
  - writer
  - odt
  - docx
  - documents
alternate: ES/LibreOffice/20240801-unir-archivos-libreoffice/odt-docx-doc
---
# How to insert / merge several .odt .docx .doc document files in LibreOffice into a single file

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/Insertar-varios-archivos-odt-docx-doc-de-documentos-en-libreoffice-en-un-solo-archivo.html

---

## Inserting several document files into one LibreOffice document

The following is a way to merge several **.odt** or **.docx** or **.doc** files into a single one using LibreOffice. To do it, first you have to have several **.odt** or **.docx** or **.doc** files ready and then in LibreOffice Writer you have to click:

**1.)File > New > Master Document**. 

![](images/image_001.webp)

There a window called **Navigator** appears and by default **Text**, and you select it with a left click and then right-click and select **Insert > File**

![](images/image_002.webp)

and browse to the place where the documents are and choose all the ones you want to add; it can be with "Ctrl + A" to select all or "Ctrl + click on the ones you want to add"

![](images/image_003.webp)

Then, click **Insert** and they will be added to the **Master Document**.

**2.)** Next, close the **Navigator** window

![](images/image_004.webp)

and click on the menu **Edit > External Links**...

![](images/image_005.webp)

and by default one of the files will be selected, and press "Ctrl + A" 

![](images/image_006.webp)

to select all the documents in the list 

![](images/image_007.webp)

and click on the **Unlink** button, and a confirmation appears that says: "Are you sure you want to remove the selected link?" and say yes and click "**Close** "

## Break the section links and remove the section bookmarks.

When you insert several **.odt** or **.docx** or **.doc** files into a LibreOffice master document, each inserted file becomes a separate section of the document. These sections are delimited by some "boxes", which are actually section bookmarks.

This is not convenient if, for example, you wanted to give the whole document two columns (although you can if you first configure the master document with two columns "Format > Columns..." before inserting the files); that cannot be done, because two columns will only be applied in the section of the document where the cursor is (current selection), not to the whole document. To solve this and be able to apply the two-column format (or any other format) to the whole document, you need to break the section links and delete the section bookmarks. Here are the steps to do it:

**1.)** In the LibreOffice menu go to **Format > Sections**

![](images/image_008.webp)

**2.)** In the dialog that appears, by default one of the inserted files will be selected; click on that file 

![](images/image_009.webp)

and press "Ctrl + A" or "Ctrl + click on the files"

**3.)** (Uncheck the "**Link** " and "**Protect** " boxes if they are checked).

**4.)** Click the "**Remove** " button and "**OK** "

![](images/image_010.webp)

What we have done is completely remove the sections and the section bookmarks while keeping the content.

After doing this, your document should behave like a normal document without sections. Now you will be able to apply the two-column format (or any other format) to the whole document at once.

Remember that by doing this, you will be turning the master document into a normal document, losing the ability to update the individual subdocuments. 

### Export to **.odt**

Now you only have to export the document. Click on:

**File > Export**

by default "**ODF Text Document (odt)** " is selected as the output format and click on "**Export** " (PDF and HTML are also available)

**Note:** If you want to have the file as .docx or .doc, afterwards you must open the document and it will open as a normal LibreOffice file (no longer as a master document) and there you can save it with another format

God bless you

### **Reference:**

**Writer Guide - Chapter 16 - Master Documents**  
<https://documentation.libreoffice.org/assets/Uploads/Documentation/es/WG73/WG7316-PatronesDeDocumentos.pdf>

**LibreOffice - Documentation in Spanish**  
<https://documentation.libreoffice.org/es/documentacion-en-espanol/>

**How to merge several files together into my Document**  
<https://ask.libreoffice.org/t/como-unir-varios-archivos-juntos-a-mi-documento/58142>
