---
description: "Tutorial para instalar ExifTool en Linux y consultar los metadatos de archivos como docx, xlsx, PDF, png o jpg desde la terminal."
tags:
  - exiftool
  - metadatos
  - línea de comandos
  - formatos de archivo
alternate: EN/ExifTool/20191101-ver-metadatos-con-exiftool/view-file-metadata-from-terminal-with-exiftool
---
# Cómo ver metadatos desde la terminal, de archivos: docx, xlsx, PDF, png, jpg, etc en Linux con ExifTool

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/11/como-ver-metadatos-de-archivos-docx.html

---

Si por ejemplo necesitemos ver qué programa fue el que creó un PDF, esta es la solución. Puede ser usada para saber quién creó archivos como  

**INSTRUCCIONES:**  
Para instalar ExifTool poner en la terminal:  

    sudo apt-get install libimage-exiftool-perl

este paquete visto en Synaptic:  

![](images/image_001.webp)

**MODO DE USO**  

En una terminal ubíquese en la ruta donde el archivo (si no sabe vea esta [entrada](https://facilitarelsoftwarelibre.blogspot.com/2017/11/como-llegar-un-directorio-especifico.html)) que usted quiere verificar y ponga así:  

exiftool mi_archivo.pdf  

y el siguiente un ejemplo del archivo que yo quería saber qué programa lo hizo:  

![](images/image_002.webp)  

en ese ejemplo el archivo en su nombre no tenía espacios, pero si los tubiera ejemplo:  

Las Cronicas de Narnia.pdf  

usted debe poner en la terminal así:  

    exiftool "Las Cronicas de Narnia.pdf"

y en la salida le dará los resultados  

## Tipos de archivos soportados

ExifTool puede Leer, Escribir y Crear archivos en los siguientes formatos. También se enumeran los niveles de soporte para EXIF, IPTC, XMP, ICC_Profile y otros tipos de metadatos para cada formato de archivo

File Type| Support| Description| [EXIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)| [IPTC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/IPTC.html)| [XMP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/XMP.html)| [ICC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ICC_Profile.html)1| Other  
---|---|---|---|---|---|---|---  
3FR| R| Hasselblad RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R| R| R| R| -  
3G2, 3GP2| R/W| 3rd Gen. Partnership Project 2 a/v ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
3GP, 3GPP| R/W| 3rd Gen. Partnership Project a/v ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[A](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#AR)| R| Unix static library code Archive| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#AR)  
[AA](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Audible.html)| R| Audible Audiobook| -| -| -| -| R [Audible](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Audible.html)  
AAE| R| Apple edit information (XML [PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)-based)| -| -| -| -| R [PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)  
AAX| R/W| Audible Enhanced Audiobook ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[ACR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DICOM.html)| R| American College of Radiology ACR-NEMA (DICOM-like)| -| -| -| -| R [DICOM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DICOM.html)  
[AFM, ACFM, AMFM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| Adobe [Composite/Multiple Master] Font Metrics| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
AI, AIT| R/W| Adobe Illustrator [Template] ([PS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PostScript.html) or [PDF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PDF.html))| R/W/C4| R/W/C4| R/W/C5| R/W/C4| R/W/C [PDF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PDF.html) [PostScript](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PostScript.html), R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
[AIFF, AIF, AIFC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/AIFF.html)| R| Audio Interchange File Format [Compressed]| -| -| -| -| R [AIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/AIFF.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html)  
[APE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/APE.html)| R| Monkey's Audio| -| -| -| -| R [APE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/APE.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html)  
ARQ| R/W| Sony Alpha Pixel-Shift RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Sony](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html) [SonyIDC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/SonyIDC.html)  
ARW| R/W| Sony Alpha RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Sony](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html) [SonyIDC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/SonyIDC.html)  
[ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)| R| Microsoft Advanced Systems Format| -| -| R| -| R [ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)  
AVI| R| Audio Video Interleaved ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[BMP, DIB](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/BMP.html)| R| Windows BitMaP / Device Independent Bitmap| -| -| -| -| R [BMP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/BMP.html)  
[BPG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/BPG.html)| R| Better Portable Graphics| R| -| R| R| R [BPG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/BPG.html)  
[BTF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)| R| BigTIFF (64-bit Tagged Image File Format)| R| R| R| R| -  
[CHM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#CHM)| R| Microsoft Compiled HTML format| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#CHM)  
COS| R| Capture One Settings (XML-based)| -| -| -| -| R XML  
CR2| R/W| Canon RAW 2 ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based) ([CR2 spec](http://lclevy.free.fr/cr2/))| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Canon](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Canon.html), R/W/C [CanonVRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)2  
CR3| R/W| Canon RAW 3 ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based) ([CR3 spec](https://github.com/lclevy/canon_cr3))| R/W/C| -| R/W/C| -| R/W [Canon](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Canon.html) [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html), R/W/C [CanonVRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)2  
CRM| R/W| Canon RAW Movie ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W/C| -| R/W/C| -| R/W [Canon](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Canon.html) [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[CRW, CIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonRaw.html)| R/W| Canon RAW Camera Image File Format ([CRW spec](https://sno.phy.queensu.ca/~phil/exiftool/canon_raw.html))| -| -| R/W/C| -| R/W [CanonRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonRaw.html), R/W/C [CanonVRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)2  
CS1| R/W| Sinar CaptureShop 1-shot RAW ([PSD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
[DCM, DC3, DIC, DICM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DICOM.html)| R| DICOM - Digital Imaging and Communications in Medicine| -| -| -| -| R [DICOM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DICOM.html)  
DCP| R/W| DNG Camera Profile ([DNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DNG.html)-like)| R/W/C| R/W/C| R/W/C| R/W/C| -  
DCR| R| Kodak Digital Camera RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R| R| R| R| -  
[DFONT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| Macintosh Data Fork Font| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
DIVX| R| DivX media format ([ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)-based)| -| -| R| -| R [ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)  
[DJVU, DJV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DjVu.html)| R| DjVu image (AIFF-like)| -| -| R| -| R [DJVU](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DjVu.html)  
[DNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DNG.html)| R/W| Digital Negative ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| -  
DOC, DOT| R| Microsoft Word Document/Template ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
[DOCX, DOCM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Document [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[DOTX, DOTM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Document Template [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[DPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DPX.html)| R| Digital Picture Exchange| -| -| -| -| R [DPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DPX.html)  
[DR4](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html#DR4)| R/W/C2| Canon DPP version 4 Recipe| -| -| -| -| R/W/C [CanonVRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)2  
[DSS, DS2](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Olympus.html#DSS)| R| Digital Speech Standard [2]| -| -| -| -| R [Olympus](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Olympus.html#DSS)  
[DYLIB](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#MachO)| R| MacOS Mach-O executable and library files| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#MachO)  
[DV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DV.html)| R| Digital Video| -| -| -| -| R [DV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DV.html)  
DVB| R/W| Digital Video Broadcasting ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
DVR-MS| R| Microsoft Digital Video Recording ([ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)-based)| -| -| R| -| R [ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)  
EIP| R| Capture One Enhanced Image Package ([ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)-based)| R| -| -| -| R XML [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[EPS, EPSF, PS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PostScript.html)| R/W| [Encapsulated] PostScript Format| R/W/C| R/W/C| R/W/C| R/W/C| R/W/C [PostScript](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PostScript.html), R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
EPUB| R| Electronic Publication (ZIP/XML-based)| -| -| -| -| R XML [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
ERF| R/W| Epson RAW Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Olympus](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Olympus.html)  
[EXE, DLL](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html)| R| DOS/Windows executable and library files| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html)  
[EXIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)| R/W/C| Exchangeable Image File Format metadata ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| -| -| -| -  
[EXR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OpenEXR.html)| R| Open EXR (Extended Range)| -| -| -| -| R [OpenEXR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OpenEXR.html)  
EXV| R/W/C| Exiv2 metadata file ([JPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JPEG.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| [Supported JPEG Meta Information](https://sno.phy.queensu.ca/~phil/exiftool/#JPEG)  
F4A, F4B, F4P, F4V| R/W| Adobe Flash Player 9+ Audio/Video ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
FFF| R/W| Hasselblad Flexible File Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| -  
[FFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#FFF)| R| FLIR Systems thermal image File Format| -| -| -| -| R [FLIR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#FFF)  
[FITS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FITS.html)| R| Flexible Image Transport System| -| -| -| -| R [FITS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FITS.html)  
FLA| R| Macromedia/Adobe Flash project ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
[FLAC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLAC.html)| R| Free Lossless Audio Codec| -| -| -| -| R [FLAC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLAC.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html)  
[FLIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIF.html)| R/W| Free Lossless Image Format| R/W/C| -| R/W/C| R/W/C| R [FLIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIF.html)  
[FLV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Flash.html#FLV)| R| Flash Video| -| -| R| -| R [Flash](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Flash.html#FLV)  
[FPF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#FPF)| R| FLIR Public image Format| -| -| -| -| R [FLIR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#FPF)  
[FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)| R| FlashPix image| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
[GIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/GIF.html)| R/W| Compuserve Graphics Interchange Format| -| -| R/W/C| R/W/C| R/W/C [GIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/GIF.html)  
GPR| R/W| GoPro RAW ([DNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/DNG.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| -  
[GZ, GZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html#GZIP)| R| GNU ZIP compressed archive| -| -| -| -| R [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html#GZIP)  
HDP, WDP, JXR| R/W| Windows HD Photo / Media Photo / JPEG XR ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| -  
[HDR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Radiance.html)| R| Radiance RGBE High Dynamic-Range| -| -| -| -| R [Radiance](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Radiance.html)  
HEIC, HEIF| R/W| High Efficiency Image Format ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W/C| -| R/W/C| R/W| R/W [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[HTML, HTM, XHTML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/HTML.html)| R| [Extensible] HyperText Markup Language| -| -| -| -| R [HTML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/HTML.html)  
[ICC, ICM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ICC_Profile.html)| R/W/C1| International Color Consortium color profile| -| -| -| R/W/C| -  
[ICS, ICAL](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/VCard.html#VCalendar)| R| iCalendar Schedule| -| -| -| -| R [VCalendar](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/VCard.html#VCalendar)  
IDML| R| Adobe InDesign Markup Language (ZIP/XML-based)| -| -| -| -| R XML [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[IIQ](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PhaseOne.html)| R/W| Phase One Intelligent Image Quality RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [PhaseOne](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PhaseOne.html)  
IND, INDD, INDT| R/W| Adobe InDesign Document/Template| -| -| R/W/C| -| -  
INSV| R| Insta360 Video ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| -| -| R| -| R [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
INX| R| Adobe InDesign Interchange (XML-based)| -| -| R| -| -  
[ISO](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ISO.html)| R| ISO 9660 disk image| -| -| -| -| R [ISO](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ISO.html)  
[ITC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ITC.html)| R| iTunes Cover Flow artwork| -| -| -| -| R [ITC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ITC.html)  
J2C, J2K, JPC| R| JPEG 2000 codestream| R3| R3| R| R| R [Jpeg2000](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Jpeg2000.html) [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)3  
[JP2, JPF, JPM, JPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Jpeg2000.html)| R/W| JPEG 2000 image [Compound/Extended]| R/W/C3| R/W/C3| R/W/C| R| R/W/C [Jpeg2000](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Jpeg2000.html), R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)3  
[JPEG, JPG, JPE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JPEG.html)| R/W| Joint Photographic Experts Group image| R/W/C| R/W/C| R/W/C| R/W/C| [Supported JPEG Meta Information](https://sno.phy.queensu.ca/~phil/exiftool/#JPEG)  
[JSON](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JSON.html)| R| JavaScript Object Notation| -| -| -| -| R [JSON](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JSON.html)  
K25| R| Kodak DC25 RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R| R| R| R| -  
KDC| R| Kodak Digital Camera RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R| R| R| R| R [Kodak](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Kodak.html)  
[KEY, KTH](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html)| R| Apple iWork '09 Keynote presentation/Theme| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
LA| R| Lossless Audio ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[LFP, LFR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Lytro.html)| R| Lytro Light Field Picture| -| -| -| -| R [Lytro](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Lytro.html)  
[LNK](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/LNK.html)| R| Microsoft Shell Link (Windows shortcut)| -| -| -| -| R [LNK](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/LNK.html)  
LRV| R/W| Low-Resolution Video ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[M2TS, MTS, M2T, TS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/M2TS.html)| R| MPEG-2 Transport Stream (used for AVCHD video)| -| -| -| -| R [M2TS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/M2TS.html) [H264](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/H264.html)  
M4A, M4B, M4P, M4V| R/W| MPEG-4 Audio/Video ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
MAX| R| 3D Studio MAX ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
MEF| R/W| Mamiya (RAW) Electronic Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| -  
[MIE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MIE.html)| R/W/C| Meta Information Encapsulation ([MIE specification](https://sno.phy.queensu.ca/~phil/exiftool/MIE1.1-20070121.pdf))| R/W/C| R/W/C| R/W/C| R/W/C| R/W/C [MIE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MIE.html)  
[MIFF, MIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MIFF.html)| R| Magick Image File Format| R| R| R| R| R [MIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MIFF.html) [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
[MKA, MKV, MKS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Matroska.html)| R| Matroska Audio/Video/Subtitle| -| -| -| -| R [Matroska](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Matroska.html)  
[MOBI, AZW, AZW3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html)| R| Mobipocket electronic book ([Palm](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html)-based)| -| -| -| -| R [Palm](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html) [MOBI](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html#MOBI)  
MODD| R| Sony Picture Motion metadata (XML [PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)-based)| -| -| -| -| R [PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)  
[MOI](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MOI.html)| R| MOD Information file| -| -| -| -| R [MOI](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MOI.html)  
[MOS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Leaf.html)| R/W| Creo Leaf Mosaic ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R [Leaf](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Leaf.html)  
[MOV, QT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)| R/W| Apple QuickTime Movie| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[MP3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html#Audio)| R| MPEG-1 layer 3 audio| -| -| -| -| R [MPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html) [APE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/APE.html)  
MP4| R/W| Motion Picture Experts Group version 4 ([QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)-based)| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[MPC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPC.html)| R| Musepack Audio| -| -| -| -| R [MPC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPC.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html) [APE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/APE.html)  
[MPEG, MPG, M2V](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html)| R| Motion Picture Experts Group version 1 or 2| -| -| -| -| R [MPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html)  
MPO| R/W| Extended Multi-Picture format ([JPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JPEG.html) with [MPF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPF.html) extensions)| R/W/C| R/W/C| R/W/C| R/W/C| [Supported JPEG Meta Information](https://sno.phy.queensu.ca/~phil/exiftool/#JPEG)  
[MQV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)| R/W| Sony Mobile QuickTime Video| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[MRW](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MinoltaRaw.html)| R/W| Minolta RAW| R/W/C| R/W/C| R/W/C| R/W/C| R/W [MinoltaRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MinoltaRaw.html) [Minolta](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Minolta.html)  
[MXF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MXF.html)| R| Material Exchange Format| -| -| -| -| R [MXF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MXF.html)  
NEF| R/W| Nikon (RAW) Electronic Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Nikon](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Nikon.html) [NikonCapture](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/NikonCapture.html)  
[NMBTEMPLATE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html)| R| Apple iWork '09 Numbers Template| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
NRW| R/W| Nikon RAW (2) ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Nikon](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Nikon.html) [NikonCapture](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/NikonCapture.html)  
[NUMBERS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html)| R| Apple iWork '09 Numbers spreadsheet| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[O](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#ELF)| R| Unix compiled code Object| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#ELF)  
ODB, ODC, ODF, ODG,  
ODI, ODP, ODS, ODT| R| Open Document Database/Chart/Formula/Graphics/  
Image/Presentation/Spreadsheet/Text (ZIP/XML-based)| -| -| -| -| R XML [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
OFR| R| OptimFROG audio ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[OGG, OGV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Ogg.html)| R| Ogg bitstream container| -| -| -| -| R [FLAC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLAC.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html) [Theora](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Theora.html) [Vorbis](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Vorbis.html)  
[OPUS](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Opus.html)| R| Ogg Opus audio| -| -| -| -| R [FLAC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLAC.html) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html) [Opus](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Opus.html) [Vorbis](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Vorbis.html)  
ORF| R/W| Olympus RAW Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Olympus](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Olympus.html)  
[OTF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| Open Type Font| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
PAC| R| Lossless Predictive Audio Compression ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[PAGES](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html)| R| Apple iWork '09 Pages document| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/iWork.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[PCD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PhotoCD.html)| R| Kodak Photo CD Image Pac| -| -| -| -| R [PhotoCD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PhotoCD.html)  
[PCX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PCX.html)| R| PC Paintbrush| -| -| -| -| R [PCX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PCX.html)  
[PDB, PRC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html)| R| Palm Database| -| -| -| -| R [Palm](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Palm.html)  
[PDF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PDF.html)| R/W| Adobe Portable Document Format| R3| R3| R/W/C| R3| R/W/C [PDF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PDF.html), R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
PEF| R/W| Pentax (RAW) Electronic Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Pentax](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Pentax.html)  
[PFA, PFB](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| PostScript Font ASCII/Binary| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
[PFM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| Printer Font Metrics| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
[PGF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PGF.html)| R| Progressive Graphics File| -| -| -| -| R [PGF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PGF.html) [PNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PNG.html)  
[PICT, PCT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PICT.html)| R| Apple Picture file| -| -| -| R| R [PICT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PICT.html) [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
[PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)| R| Apple Property List (binary and XML formats)| -| -| -| -| R [PLIST](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PLIST.html)  
[PMP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html#PMP)| R| Sony DSC-F1 Cyber-Shot image| -| -| -| -| R [Sony](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html#PMP)  
[PNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PNG.html), [JNG, MNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MNG.html)| R/W| Portable/JPEG/Multiple-image Network Graphics| R/W/C3| R/W/C3| R/W/C| R/W/C| R/W/C [PNG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PNG.html)  
PPM, PBM, PGM| R/W| Portable Pixel/Bit/Gray Map| -| -| -| -| R PPM, R/W/C Comment  
PPT, PPS, POT| R| PowerPoint Presentation/Slideshow/Template ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
[POTX, POTM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Presentation Template [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[PPAX, PPAM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Presentation Addin [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[PPSX, PPSM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Presentation Slideshow [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[PPTX, PPTM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Presentation [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[PSD, PSB, PSDT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)| R/W| PhotoShop Document / Large Document / Template| R/W/C| R/W/C| R/W/C| R/W/C| R [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html)  
[PSP, PSPIMAGE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PSP.html)| R| Paint Shop Pro| R| -| -| -| R [PSP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PSP.html)  
[QTIF, QTI, QIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)| R/W| QuickTime Image File| R/W3| R/W3| R/W/C| -| R/W/C [QuickTime](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/QuickTime.html)  
[R3D](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Red.html)| R| Redcode RAW video| -| -| -| -| R [Red](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Red.html)  
[RA](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html#Audio)| R| Real Audio| -| -| -| -| R [Real](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html#Audio) [ID3](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ID3.html)  
[RAF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FujiFilm.html#RAF)| R/W| FujiFilm RAW Format| R/W/C| R/W/C| R/W/C| R/W/C| R/W [FujiFilm](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FujiFilm.html)  
[RAM, RPM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html#Metafile)| R| Real Audio/Plug-in Metafile| -| -| -| -| R [Real](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html#Metafile)  
[RAR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html#RAR)| R| RAR Archive| -| -| -| -| R [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html#RAR)  
[RAW](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/KyoceraRaw.html)| R| Kyocera Contax N Digital RAW| -| -| -| -| R [KyoceraRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/KyoceraRaw.html)  
[RAW](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html)| R/W| Panasonic RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [PanasonicRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html) [Panasonic](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Panasonic.html)  
[RIFF, RIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)| R| Resource Interchange File Format| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[RM, RV, RMVB](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html)| R| Real Media/Video [Variable Bitrate]| -| -| -| -| R [Real](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Real.html)  
[RSRC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RSRC.html)| R| Mac OS Resource| -| -| -| -| R [RSRC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RSRC.html) [Photoshop](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Photoshop.html) [PostScript](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PostScript.html) [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
[RTF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RTF.html)| R| Rich Text Format| -| -| -| -| R [RTF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RTF.html)  
[RW2](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html)| R/W| Panasonic RAW 2 ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [PanasonicRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html) [Panasonic](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Panasonic.html)  
[RWL](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html)| R/W| Leica RAW ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [PanasonicRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/PanasonicRaw.html) [Panasonic](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Panasonic.html)  
[RWZ](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Rawzor.html)| R| Rawzor compressed image| R| R| R| R| R [Rawzor](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Rawzor.html)  
[SEQ](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#AFF)| R| FLIR Systems image Sequence| -| -| -| -| R [FLIR](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FLIR.html#AFF)  
SKETCH| R| Sketch design file| -| -| -| -| R [JSON](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JSON.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[SO](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#ELF)| R| Unix ELF executable and Shared Object files| -| -| -| -| R [EXE](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXE.html#ELF)  
SR2| R/W| Sony RAW 2 ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Sony](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html)  
SRF| R| Sony RAW Format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R| R| R| R| R [Sony](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sony.html)  
SRW| R/W| Samsung RAW format ([TIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)-based)| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Samsung](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Samsung.html)  
[SVG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/XMP.html#SVG)| R| Scalable Vector Graphics (XML-based)| -| -| -| -| R [SVG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/XMP.html#SVG)  
[SWF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Flash.html)| R| Shockwave Flash| -| -| R| -| R [Flash](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Flash.html)  
THM| R/W| Thumbnail image ([JPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/JPEG.html))| R/W/C| R/W/C| R/W/C| R/W/C| [Supported JPEG Meta Information](https://sno.phy.queensu.ca/~phil/exiftool/#JPEG)  
[THMX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Theme| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[TIFF, TIF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/EXIF.html)| R/W| Tagged Image File Format| R/W/C| R/W/C| R/W/C| R/W/C| R/W/C [GeoTIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/GeoTiff.html)1, R/W [Trailers](https://sno.phy.queensu.ca/~phil/exiftool/#Trailers)  
[TTF, TTC](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)| R| True Type Font/Collection| -| -| -| -| R [Font](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Font.html)  
[TORRENT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Torrent.html)| R| BitTorrent description file| -| -| -| -| R [Torrent](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Torrent.html)  
[TXT](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Text.html)| R| Text files| -| -| -| -| R [Text](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Text.html)  
[VCF, VCARD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/VCard.html)| R| Virtual Card| -| -| -| -| R [VCard](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/VCard.html)  
VOB| R| Video Object ([MPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html)-based)| -| -| -| -| R [MPEG](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/MPEG.html)  
[VRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)| R/W/C2| Canon DPP Recipe Data| -| -| R/W/C| -| R/W/C [CanonVRD](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/CanonVRD.html)2  
VSD| R| Microsoft Visio Drawing ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
WAV| R| Windows digital audio WAVeform ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
WEBM| R| Google Web Movie ([Matroska](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Matroska.html)-based)| -| -| -| -| R [Matroska](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Matroska.html)  
WEBP| R| Google Web Picture ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
WMA, WMV| R| Windows Media Audio/Video ([ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)-based)| -| -| R| -| R [ASF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ASF.html)  
[WTV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/WTV.html)| R| Windows recorded TV show| -| -| -| -| R [WTV](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/WTV.html)  
WV| R| WavePack lossless audio ([RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)-based)| R3| -| R| -| R [RIFF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/RIFF.html)  
[X3F](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/SigmaRaw.html)| R/W| Sigma/Foveon RAW| R/W/C| R/W/C| R/W/C| R/W/C| R/W [Sigma](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/Sigma.html), R [SigmaRaw](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/SigmaRaw.html)  
[XCF](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/GIMP.html)| R| GIMP native image format| R| R| R| R| R [GIMP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/GIMP.html)  
XLS, XLT| R| Microsoft Excel Spreadsheet/Template ([FPX](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)-like)| -| -| R| R| R [FlashPix](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/FlashPix.html)  
[XLSX, XLSM, XLSB](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Spreadsheet [Macro-enabled/Binary]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[XLTX, XLTM](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html)| R| Office Open XML Spreadsheet Template [Macro-enabled]| -| -| -| -| R [XML](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/OOXML.html) [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
[XMP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/XMP.html)| R/W/C| Extensible Metadata Platform sidecar file| -| -| R/W/C| -| -  
[ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)| R| ZIP archive| -| -| -| -| R [ZIP](https://sno.phy.queensu.ca/~phil/exiftool/TagNames/ZIP.html)  
1 Block write only, 2 Block create only, 3 Non-standard format, 4 Only writable for PostScript-format file type, 5 Only writable for PDF-format file type  
**Nota**: Esta tabla la copié de aquí:  

ExifTool by Phil Harvey  
<https://sno.phy.queensu.ca/~phil/exiftool/>  

Para la **edición de los metadatos** encontré la siguiente información:  

ExifTool, lee o manipula los metadatos de tus archivos desde Ubuntu  
<https://ubunlog.com/exiftool-manipula-metadatos-ubuntu/>  

**OTRAS CONSULTAS:**  

Linux: Command to View/Delete Metadata in Image Files  
<http://xahlee.info/img/metadata_in_image_files.html>  

ExifTool Command-Line Examples  
<https://owl.phy.queensu.ca/~phil/exiftool/examples.html>
