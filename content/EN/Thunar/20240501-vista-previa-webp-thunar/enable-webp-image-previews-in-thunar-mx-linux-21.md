---
description: "Enable webp image previews in Thunar on MX Linux 21 with the webp thumbnailer, libwebp6, tumbler and Gedit."
tags:
  - thunar
  - webp
  - thumbnails
  - mx linux 21
  - tumbler
alternate: ES/Thunar/20240501-vista-previa-webp-thunar/habilitar-en-mx-21
---
# How to enable previews for Google webp images in Thunar on MX Linux 21

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/05/como-habilitar-la-vista-previa-para-las-imagenes-webp.html

---

Google has developed the [webp](https://es.wikipedia.org/wiki/WebP) format, which is an image compression format better than jpg, to which they have also added support for transparency like png, and the image takes up less space than the latter; however, on MX Linux 21 based on Debian 11 the preview of these images is not shown in Thunar; these are the steps to add that support. I don't know if it works on another Linux or if in the future they will add webp image previews to Thunar by default in the new versions of MX Linux

![](images/image_001.webp)

### Dependencies

On MX Linux 21 the following dependencies come already installed, but if they are not on your Linux, install:

    sudo apt install libwebp6 tumbler gedit

`  
`

**Note:** If it is not in your Linux operating system, check whether there is a package just named libwebp. And I have added the Gedit text editor to the installation to open text files with it, but you can replace it with another one

To integrate it into Thunar

Put in a terminal:

    sudo gedit /usr/share/thumbnailers/webp.thumbnailer

`  
when the file opens in Gedit, add the following:`

`  
`

`

    [Thumbnailer Entry]
    Version=1.0
    Encoding=UTF-8
    Type=X-Thumbnailer
    Name=webp Thumbnailer
    MimeType=image/webp;
    Exec=/usr/bin/convert -thumbnail %s %i %o

Save and close

`

`  
`

Restart

#### BASED ON

WebP Thumbnail Images in Thunar  
<https://spacebums.co.uk/thunar-webp-thumbnails/>
