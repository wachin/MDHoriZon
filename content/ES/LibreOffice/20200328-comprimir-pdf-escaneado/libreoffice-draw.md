---
description: "Pasos para comprimir un PDF escaneado con LibreOffice Draw y poder enviarlo por correo, con pruebas de tamaño y un cálculo por regla de tres."
tags:
  - libreoffice draw
  - compresión de pdf
  - pdf escaneado
  - libreoffice
alternate: EN/LibreOffice/20200328-comprimir-pdf-escaneado/compress-a-scanned-pdf-with-libreoffice-draw
---
# Cómo comprimir un PDF(ESCANEADO) usando LibreOffice Draw

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/06/como-comprimir-un-pdf-usando.html

---

Quiero enviar por correo un PDF a mi amiga Oly pero el PDF tiene 29,9MB y Gmail sólo permite en la versión gratuita enviar máximo 20MB, así que lo he comprimido usando LibreOffice Draw, estos son los pasos:  

**REQUERIMIENTOS**  
Necesitas tener instalado LibreOffice el cual es multiplataforma y está disponible para Windows, MAC OS X, y Linux  

<https://es.libreoffice.org/>  

**A TENER EN CUENTA**  
Este PDF que voy a comprimir está hecho de escanear un libro/folleto y está compuesto en su totalidad de imágenes, pero si ustedes tienen un PDF que contiene "**texto + imagenes** " y quieren comprimirlo yo les aconsejo que aparte le quiten a ese PDF sólo las hojas que son de imagenes y aparte las compriman con LibreOffice pues cuando un PDF tiene **"texto"** éste ocupa menos espacio que las imagenes y no vale que a un PDF con texto lo compriman con LibreOffice pues en vez de reducir el peso se lo van a aumentar; también les digo que extraerle a un PDF las partes es algo complicado(luego tendrían que volverlo a unir), se pueden usar herramientas como [PDFSam](https://pdfsam.org/es/) u otras herramientas, o solo que haya algún programa que pueda comprimir en PDF sólo las imagenes y dejar intacto el texto (busqué y usé un servicio online y no me sirvió). Lo que si se es que cuando uno hace un documento en programas como LibreOffice, WPS Office [estos tienen la opción para comprimir las imágenes](https://facilitarelsoftwarelibre.blogspot.com/2020/06/comprimir-las-imagenes-en-un-documento.html), y debe tener también Microsoft Office.  

**INSTRUCCIONES**  
Abra su PDF desde LibreOffice Draw  

![](images/image_001.webp)  

luego clic en Exportar a:  

![](images/image_002.webp)  

y por defecto aparece así:  

![](images/image_003.webp)  

y según varias pruebas para mi (en mi caso) lo mejor fue esta configuración:  

![](images/image_004.webp)  

ahora hay que esperar, se puede ver en la barra de prograso (puede demorar más o menos depende de la potencia de su ordenador):  

![](images/image_005.webp)  

y aquí les pongo el antes y el después del PDF:  

![](images/image_006.webp)  

Si observan, no es tanta la diferencia, si se puede leer bien, y enviar por correo.  

**MIS PRUEBAS**  
Aquí les dejo todos los archivos que obtuve de mis pruebas, allí está el original que tiene 29,9MB:  

<https://drive.google.com/drive/folders/11rKfsNZ8vGwentaifwy17ydVwvA0E7sw?usp=sharing>  

**CALCULOS**  
y también les dejo unos calculos, si bien no son tan exactos pero para tener algo una idea  

PDF Original 29,9MB  

En LibreOffice Draw  

comprimido en jpg a 83%25 150dpi da 19,1MB  
comprimido en jpg a 80%25 150dpi da 17,1MB  
comprimido en jpg a 70%25 150dpi da 13,5MB  

**Calculos para otros PDF**  
Si en LibreOffice Draw un PDF exportado para comprimirlo en jpg a 83% da 19,1MB, ¿Cuántos MB tendrá si lo voy a comprimir al 85%?  

**Solución posible**  

PDF jpg 83% --> 19,1MB  
PDF jpg 85% --> X  

x=85x19,1/83  
x=**19,5MB** RESPUESTA  

pero sin embarlo cuando lo convertí el archivo tenía 20,3MB, o sea no se puede calcular del todo bien con una regla de tres simple el tamaño que llegará a tener un PDF comprimido así, pero si podrémos tener algo de idea. Bueno, no se si alguien tenga algún mejor calculo matemático para hacerlo, me avisan si es así.  

Este método me sirvió porque me permite a mi calcular según lo que yo quiero hacer, en cambio los servicios en linea que encontré no (no se si haya algún programa que lo haga).  

Dios les bendiga  

**CONSULTA:**  

**compression - How can I reduce the file size of a scanned PDF file? - Ask Ubuntu**  
<https://askubuntu.com/a/786795/145772>
