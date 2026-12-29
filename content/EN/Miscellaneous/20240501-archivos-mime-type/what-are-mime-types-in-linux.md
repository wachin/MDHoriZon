---
description: "Explanation of what MIME types are on Linux, the files that define them, and how to check them with file and associate them with xdg-mime."
tags:
  - mime types
  - mime.types
  - xdg-mime
  - file associations
alternate: ES/Varios/20240501-archivos-mime-type/explicacion-en-linux
---
# What are MIME type files on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/que-son-los-archivos-mime-type-en-linux.html

---

MIME files (Multipurpose Internet Mail Extensions) on Linux are a type of standard used to describe the content of various types of files and to define how these files should be handled in different applications. MIME types specify the nature and format of a file or content and are essential for the correct interpretation and management of data both in emails and in file transfers over the web.

### Components of MIME Types

A MIME type is made up of two main parts:

  1. **Main type**: Indicates the general category of the content (for example, `text`, `image`, `audio`, `video`, `application`).
  2. **Subtype**: Defines the specific format within the category (for example, `html`, `plain` for `text`; `jpeg`, `png` for `image`).

An example of a MIME type is `text/html`, which indicates that the content is an HTML document.

### MIME files on Linux

On Linux systems, MIME files are mainly used for the following purposes:

  1. **File Type Identification**: They determine the type of file and its content, which allows applications to properly handle different types of files. For example, a file with the MIME type `image/png` will be recognized as a PNG image.
  2. **Default Application Configuration**: They make it easy to configure default applications to open certain types of files. This means that a PDF file (`application/pdf`) will open automatically with a configured PDF reader.
  3. **Web Server and File Transfer**: Web servers use MIME types to indicate the type of content they are serving to browsers. This is crucial for the correct interpretation and display of the files by the web browser.

### Common MIME files on Linux

  1. **/etc/mime.types**: This file contains a list of MIME types and their associated file extensions. It is used by various applications to identify the content type based on the file extension.
  2. **~/.local/share/mime/packages/**: Similar to `/etc/mime.types`, but specific to the user. It allows the user to customize MIME associations for their account.
  3. **/usr/share/mime/packages/**: Directory that contains detailed descriptions of MIME types and is used by the file system to determine the type of a file based on its content and not only on its extension.

### Example Content of a mime.types File

The content of a mime.types file could be something like this:

    # Tipo MIME     Extensiones de archivo
    text/html       html htm
    image/jpeg      jpeg jpg
    application/pdf pdf

Copy

### Practical Use

#### Checking the MIME Type

You can use the `file` command with the `--mime-type` option to check the MIME type of a file:

    file --mime-type archivo.txt

Copy

I created a file with the name and extension archivo.txt and inside I wrote something, I saved it and closed it, and I opened a terminal there and put the command:

![](images/image_001.webp)

**Note:** Image in MX Linux 21

it returned:

    archivo.txt: text/plain

Copy

#### Configuring Default Applications

For this explanation we must have a file and one or some programs that can open it, I will choose a PDF and I have Okular and Evince installed, also we need to install the following package:

    sudo apt install libfile-mimeinfo-perl

you can also install it directly in Synaptic, and there you see two applications it has:

![](images/image_002.webp)

Use the `xdg-mime` command to associate a MIME type with a default application:

    xdg-mime default evince.desktop application/pdf

Copy

This configures `evince` as the default application to open PDF files.

### Conclusion

MIME files on Linux are essential for the correct identification and management of files and their content. They facilitate interoperability between different applications and systems, ensuring that files open with the appropriate applications and are interpreted correctly both on the desktop and in the web environment.

**REFERENCES**

**MIME type**  
<https://htmlcss.fandom.com/wiki/MIME_type>

**MIME types**  
<https://help.dreamhost.com/hc/es/articles/216736088--Tipos-MIME>

**MIME**  
<https://wiki.debian.org/MIME>

**MimeTypesSupport**  
<https://wiki.debian.org/MimeTypesSupport>

**Complete list of MIME types**  
<https://developer.mozilla.org/es/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types>
