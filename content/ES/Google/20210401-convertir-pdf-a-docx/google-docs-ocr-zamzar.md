---
description: "Tutorial para convertir PDF a .docx, .odt, .rtf, .txt, .html o .epub con Google Docs (incluido OCR) y comparación de calidad con pdf2doc y Zamzar."
tags:
  - google docs
  - pdf
  - docx
  - ocr
  - conversión de archivos
alternate: EN/Google/20210401-convertir-pdf-a-docx/convert-pdf-to-docx-with-google-docs-ocr
---
# Convertir PDF a .docx con Google Docs (incluye OCR) online y comparación con pdf2doc.com, zamzar.com

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/04/convertir-pdf-a-docx-odt-rtf-txt-html-epub-con-google-docs.html

---

**20260825 Actualización.- He hecho algunas pruebas en<https://www.ilovepdf.com/es/pdf_a_word> y este servicio ahora es superior a Google Drive.**

Tengo un PDF que lo quiero convertir a docx y se puede convertir a ese y otros formatos con Google Docs

## REQUERIMIENTOS

  * Un documento PDF (contexto incrustado o PDF de libro escaneado el cual no contiene texto incrustado sino sólo imagenes)  
  * Una cuenta en Google   

## LIMITACIONES

  * 80 paginas por cada PDF (Si sube un archivo PDF de más páginas no aparecerán las demás)
  * Sobre el peso del PDF, he subido desde muy pequeños a 6.7 MB, y se puede subir más pesados, hasta 38MB yo he subido de un libro escaneado el cual cada pagina era una imagen sin texto incrustado, pero se demora bastante el Reconocimiento Optico de carácteres OCR y a veces se crean algunos archivos de mas, pero si me ha funcionado.
  * Para que se conviertan los textos de las imagenes a texto (OCR) las letras deben tener al menos 10 pixeles de alto, o sea debe tener buena calidad cada página escaneada.  

**Nota**: Se puede usar un programa que corte los PDF de acuerdo al peso, y ajustar el numero de paginas, ejemplo con: [pdfsam](https://pdfsam.org/es/) o también extrayendo del PDF varias partes y subiendolas una por una a Google Docs  

**Nota 2:** Además al convertir de PDF a docx con Google Docs se le baja la calidad algo a las imagenes (al final del documento hago una explicación) 

## FORMATOS DISPONIBLES   

También se puede convertir a los siguientes formatos:

.docx   
.odt  
.rtf  
.txt  
.html  
.epub  

## INSTRUCCIONES   

Entrar a Google Drive:

<https://drive.google.com/drive/my-drive>

allí clic en las configuraciones:

![](images/image_001.webp)

allí marcar:

![](images/image_002.webp)

en la siguiente imagen explico que voy a activar la vista de lista, es que así me he acostumbrado:   

![](images/image_003.webp)

ahora voy a subir el documento:

![](images/image_004.webp)

**En el siguiente ejemplo v** oy a subir un documento importante de Eastern Virginia Medical School sobre el Covid-19: [evms.edu/covidcare](https://www.evms.edu/covid-19/covid_care_for_clinicians/)

Dar clic

<https://covid19criticalcare.com/wp-content/uploads/2020/12/FLCCC_Alliance-I-MASKplus-Protocol-ESPANOL.pdf>

Este archivo lo encontré buscando aquí:   

<https://covid19criticalcare.com/treatment-protocols/espanol/>

<https://covid19criticalcare.com/treatment-protocols/>

para subir el archivo a Google Drive clic en (puede ubicarse en alguna carpeta específica si lo desea):  

![](images/image_005.webp)

y esperando que suba el documento:

![](images/image_006.webp)

una vez subido dele clic derecho y abrir con Documentos de Google:

![](images/image_007.webp)

**Nota:** También le puede dar doble clic encima del archivo PDF y aparecerá en medio arriba la opción para abrirlo con Documentos de Google.  

y una vez que se abre en Google Docc luego clic en Archivo:

![](images/image_008.webp)

y clic en Descargar y allí elija el formato sea .docx .odt .rtf .txt .html .epub

![](images/image_009.webp)

## Cuando el PDF es muy pesado  

Si su pdf sea muy grande, es posible que Google Drive no lo acepte, pero puede usar algún programa como ejemplo:

pdfsam 

en Linux Debian, Ubuntu se instala así:

    sudo apt install pdfsam

Para Windows o MAC lo puede descargar desde:

[https://pdfsam.org/es/](https://pdfsam.org/es/)

para cortarlo en pedazos más pequeños ejemplo de 2 MB cada uno o de 4 MB o un poco más cada uno

También es cierto que si no tiene instaladas las fuentes con que fue hecho el documento no se verá bien  

Pero generalmente los programas visores de PDF en propiedades muestran los nombres de las fuentes, ejemplo 

Okular

en:

Archivo / Propiedades

![](images/image_010.webp)

y sabiendo el nombre las puede buscar en internet e instalarlas

tal vez algunos de los siguientes temas le puedan servir sobre instalar fuentes:

[https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes](https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes)

## COMPARACIÓN de calidad de imágenes:

Comparación entre documento PDF original y convertido a docx por Google Docs

![](images/image_011.webp)

### Solución a la baja calidad de las imágenes de la conversión de Google Docs

Puede abrir el PDF con LibreOffice y de allí sacar las imagenes que necesite con buena resolución, pero si el archivo es muy grande y su ordenador no tiene la suficiente potencia se podría quedar congelado, para solucionar eso puede partir el archivo en varias partes con ejemplo pdfsam, y luego abrir la o las hojas que necesite. También puede hacer lo mismo con Inkscape 1.3 en adelante.

## **CONVERSORES ONLINE MEJORES**

Además les cuento que he probado los siguientes servicios convirtiendo PDF a docx y no pierden tanto la calidad de las imagenes de un documento:  

**PDF a DOC – Convertir PDF a Word online**  
<https://pdf2doc.com/>
<https://pdf2docx.com/>

**pdf to Word | Zamzar - Free online file conversion**  
<https://www.zamzar.com/convert/pdf-to-Word/>

Hagan la prueba, suban algún pdf y conviertanlo y comparen la imagen. Pero estos tienen algunas limitaciones como la cantidad de veces que se puede convertir al día y otros pues son de pago.

**CONSULTAS:**  

**Convert PDF into MS Word format using Google Docs**  
<https://www.gtricks.com/docs/convert-pdf-into-ms-word/>

[80-page limit when opening PDF files with Google Docs](https://support.google.com/docs/thread/181641215/80-page-limit-when-opening-pdf-files-with-google-docs?hl=en-au#:~:text=When%20trying%20to%20open%20with,the%20first%2080%20pages%20appear.)

[Limit of the PDF files to be converted to text using google drives image to text feature](https://support.google.com/docs/thread/59838144/limit-of-the-pdf-files-to-be-converted-to-text-using-google-drives-image-to-text-feature?hl=en)

[Convert PDF and photo files to text](https://support.google.com/drive/answer/176692?co=GENIE.Platform%3DDesktop&hl=en&sjid=14758255437312832481-NA)
