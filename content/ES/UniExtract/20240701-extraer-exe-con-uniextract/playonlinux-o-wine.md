---
description: "Cómo extraer ejecutables .exe de Windows en Linux con UniExtract dentro de PlayOnLinux o Wine, con los pasos para instalarlo y usarlo."
tags:
  - uniextract
  - wine
  - playonlinux
  - archivos exe
  - extracción
alternate: EN/UniExtract/20240701-extraer-exe-con-uniextract/extract-windows-exe-with-uniextract
---
# Extrayendo ejecutables .exe de Windows en Linux con UniExtract en PlayOnLinux o Wine

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/extrayendo-ejecutables-de-windows-exe-conuniextract-en-linux-en-playonlinux-o-wine.html

---

Este programa se puede abrir usando PlayOnLinux o Wine (investigue en su distribución Linux como instalarlos)

**Descargar UniExtract desde:**

<https://github.com/Bioruebe/UniExtract2/releases/tag/v2.0.0-rc.3>

![](images/image_001.webp)

Luego descomprimir el archivo

### Abrir con PlayOnLinux

Debe usted de tener alguna aplicación instalada y hacer lo siguiente:

en PlayOnLinux clic en la aplicación instalada ejem [e-Sword](https://facilitarelsoftwarelibre.blogspot.com/2019/12/instalar-e-sword-en-linux-con-playonlinux.html) y luego en la Tuerca

![](images/image_002.webp)

y elegir la unidad virtual de la aplicación y luego la aplicación y luego clic en:

Ejecutar un archivo .exe en esta unidad virtual

![](images/image_003.webp)

y allí buscarlo al archivo:

UniExtract.exe

![](images/image_004.webp)

y clic en Abrir:

![](images/image_005.webp)

y elija la **Carpeta** de destino y de clic en **Aceptar**

y se extraerá el ejecutable en una carpeta al lado del ejecutable que usted extraiga

### Para Wine

Para Wine es más fácil, si desea en una terminal escriba:

wine

deje un espacio y arrastre allí el archivo:

UniExtract.exe

![](images/image_006.webp)

en mi caso me queda así:

![](images/image_007.webp)

o si en su sistema operativo Linux está bien integrado Wine solo dele clic derecho y abrir con wine

Dios les bendiga
