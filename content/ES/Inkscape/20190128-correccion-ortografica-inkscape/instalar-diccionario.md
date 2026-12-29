---
description: "Instalar y usar la corrección ortográfica de Inkscape 1.3 con diccionarios aspell; también instalar el diccionario español para Inkscape 0.92."
tags:
  - inkscape
  - corrección ortográfica
  - aspell
  - diccionario
alternate: EN/Inkscape/20190128-correccion-ortografica-inkscape/install-spell-check-dictionary-inkscape
---
# Instalar diccionario de corrección ortográfica para Inkscape 1.2, 1.3, 0.92

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/09/instalar-ortografica-para-inkscape.html

---

## Cómo instalar y usar la Corrección ortográfica en Inkscape 1.3

Abra synaptic y busque (si ya está instalado omita este paso):

aspell

![](images/image_001.webp)

yo instalé:

aspell-es (Español)  

e instale los idiomas que necesite:

aspell-eu Basque (Euskera) dictionary for aspell  
aspell-am Diccionario de amhárico para Aspell de GNU  
aspell-de German dictionary for aspell  
aspell-eo Diccionario de esperanto para aspell  
aspell-ar Diccionario de árabe para aspell  
aspell-bg Bulgarian dictionary for aspell  
aspell-ca Diccionario de catalán para Aspell de GNU  
aspell-es Diccionario de español para Aspell de GNU  
aspell-et Estonian dictionary for Aspell  
aspell-fo Faroese dictionary for aspell  
aspell-fr Diccionario de francés para aspell  
aspell-he Diccionario de hebreo para aspell  
aspell-hu Diccionario de húngaro para aspell  
aspell-ku Diccionario de kurdo para aspell  
aspell-lv Diccionario de letón para Aspell  
aspell-nl Dutch dictionary for Aspell  
aspell-pl Diccionario de polaco para aspell  
aspell-ru Diccionario de ruso de Aspell  
aspell-kk Kazakh dictionary for GNU Aspell  
aspell-sl Slovenian dictionary for GNU Aspell  
aspell-cs Diccionario de checo para Aspell de GNU  
aspell-cy Diccionario de galés para aspell de GNU  
aspell-el Diccionario de griego para aspell de GNU  
aspell-eo-cx7 Esperanto dictionary for aspell, "cx" 7bit encoding  
aspell-fa Diccionario de persa para Aspell de GNU  
aspell-hr Croatian dictionary for GNU Aspell  
aspell-hy Diccionario de armenio para aspell de GNU  
aspell-is Diccionario de islandés para aspell de GNU  
aspell-it Italian dictionary for GNU Aspell  
aspell-It Diccionario de lituano (LT) para aspell  
aspell-ro Romanian dictionary for GNU aspell  
aspell-sk Slovak dictionary for GNU Aspell  
aspell-sv Swedish dictionary for GNU aspell  
aspell-tl Diccionario de tagalo para aspell de GNU  
aspell-uk Diccionario de ucraniano para aspell de GNU  
aspell-uz Uzbek dictionary for GNU Aspell  
aspell-ar-larg Large Arabic dictionary for aspell  
aspell-br Breton dictionary for GNU Aspell  
aspell-en English dictionary for GNU Aspell  
aspell-hi Hindi (hi) dictionary for GNU aspell  
aspell-hsb Upper Sorbian dictionary for GNU Aspell  
aspell-mr Marathi (mr) dictionary for GNU aspell  
aspell-no Diccionario de noruego para aspell  
aspell-pa Punjabi (pa) dictionary for GNU aspell  
aspell-ta Tamil (ta) dictionary for GNU aspell  
aspell-te Telugu (te) dictionary for GNU aspell  
aspell-bn Bengali (bn) dictionary for GNU aspell  
aspell-da El diccionario exhaustivo de danés (DSDO), aspell  
aspell-de-190 Traditional German dictionary for aspell  
aspell-ga Diccionario de irlandés (Gaeilge) para aspell de GNU  
aspell-gl-min Aspell dictionary for Galician (minimos)  
aspell-kn Kannada (kn) dictionary for GNU aspell  
aspell-or Oriya (or) dictionary for GNU aspell  
aspell-gu Gujarati (gu) dictionary for GNU aspell  
aspell-pt Diccionario de portugués para aspell de GNU (paquete antiguo)  
aspell-ml Malayalam (ml) dictionary for GNU aspell  
aspell-pt-br Diccionario de portugués brasileño para Aspell de GNU  
aspell-pt-pt Diccionario de portugués europeo para Aspell de GNU  

después, si tenía abierto Inkscape 1.3 cierrelo y vuelvalo a abrir y para seleccionar el lenguaje que usted necesite clic en:

**Texto - Comprobar ortografía ...**

![](images/image_002.webp)

y allí elegir el que necesite, yo terminé instalando dos:

aspell-es

aspell-de

de clic donde explica la siguiente imagen, pues hay variaciones para los paises:  

![](images/image_003.webp)

puedes seleccionar otros diccionarios según hayas instalado.:

![](images/image_004.webp)

**Nota:** Debe de cerrar y volver a abrir Inkscape para que reconozca los nuevos diccionarios instalados (si los instala).

**Configuraciones adicionales** están en:

**Edición - Preferencias - Comprobación Ortográfica**

![](images/image_005.webp)

Y para corregir un texto mal escrito dar clic en el botón:**Iniciar**

![](images/image_006.webp)

y allí elija la sugerencia que le muestran, según usted necesite y de clic en**Aceptar** y repita el proceso

### **Para Inkscape 0.92**

Para esta versión 0.92 revise si está instalado el corrector, aquí:  

![](images/image_007.webp)  

si no aparece nada:  

![](images/image_008.webp)  

debe instalar los siguientes paquetes para el idioma español:  

aspell  
aspell-es  

Yo uso synaptic para instalar las cosas en Linux. Si no lo tiene instalado ponga en la terminal:

    sudo apt-get install synaptic

Marque los paquetes:  

![](images/image_009.webp)  

aplique los cambios:  

![](images/image_010.webp)  

Ahora si en Inkscape aparecerá el idioma en español:  

![](images/image_011.webp)  

Cierto, si usted quiere usar la corrección en inglés debe instalar el paquete:  

aspell-en  

Si lo instala se dará cuenta que aparecerán varias opciones:  

![](images/image_012.webp)  

esto es porque hay varias variantes para ese idioma.  

Si lo instala le recomiendo que le configure así:  

![](images/image_013.webp)  

Primero el español y luego el inglés, o si quiere al revés, depende de cual manejará más  

**Nota:** Si al hacer esto tenía abierto el programa, debe cerrarlo y volverlo a abrir.  

Ahora cuando usted tenga un texto escrito en un párrafo, debe de darle clic al texto:  

![](images/image_014.webp)  

y de allí dar clic a la opción  

![](images/image_015.webp)  

y allí a la derecha aparecerá:  

![](images/image_016.webp)  

y si le doy clic al otro aparecerá del otro:  

![](images/image_017.webp)  

Dios les bendiga
