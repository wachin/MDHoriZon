---
description: "Instalar pandoc en Windows 10 descargando el instalador MSI y reiniciando Cmd o PowerShell y Git Bash para que el comando pandoc funcione."
tags:
  - pandoc
  - windows 10
  - instalación
  - git bash
  - powershell
alternate: EN/Pandoc/20251201-pandoc-en-windows-10/how-to-install-pandoc-on-windows-10
---
# Cómo instalar pandoc en Windows 10

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2025/12/como-instalar-pandoc-en-windows-10.html

---

Ir a la página Web:

<https://pandoc.org/installing.html>

![](images/image_001.webp)

allí están las versiones de Windows, Mac (para Linux es facil instalar desde la terminal con sudo apt install pandoc):

![](images/image_002.webp)

yo descargo el msi que es instalable

solo que hay que ser paciente una vez descargado al darle clic al archivo puedes ser desde el navegador donde se ven las descargas o desde el explorador de Windows sólo darle doble clic una vez 

![](images/image_003.webp)

seguir los pasos de instalación

![](images/image_004.webp)

allí dice:

You need to restart Cmd/Powershell Windows before using it

esto significa:

Debe reiniciar Cmd/Powershell Windows antes de usarlo

Es decir, si usted tenía abierto a Cmd/Powershell y también a [Git Bash](https://washingtonindacochea.blogspot.com/2025/09/instalar-git-en-windows-para-usar-un-repositorio-de-linux.html), debe reiniciarlo, o sea cerrarlo y volverlo a abrir para que sea reconocido:

![](images/image_005.webp)

allí en la imagen de arriba puse (después de reiniciar Git Bash):

pandoc --version

Dios les bendiga
