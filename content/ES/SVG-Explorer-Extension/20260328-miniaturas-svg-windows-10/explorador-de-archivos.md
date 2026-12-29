---
description: "Instalar SVG Explorer Extension en Windows 10 para ver miniaturas de archivos SVG en el Explorador y activar la vista de miniaturas."
tags:
  - svg
  - windows 10
  - explorador de archivos
  - miniaturas
  - svg explorer extension
alternate: EN/SVG-Explorer-Extension/20260328-miniaturas-svg-windows-10/view-svg-thumbnails-in-windows-10-file-explorer
---
# Cómo ver miniaturas de archivos SVG en el Explorador de Windows 10

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2026/02/como-ver-miniaturas-de-archivos-svg-en-windows.html

---

![](images/image_001.webp)

Si en tu Windows los archivos **.svg** se ven solo como un ícono blanco y **no muestran la imagen**, no es un error del archivo: 👉 **Windows no trae visor de miniaturas SVG por defecto:**

![](images/image_002.webp)

* * *

## Qué es un archivo SVG?

SVG significa **Scalable Vector Graphics**. Son imágenes vectoriales (no se pixelan) y se usan para:

  * Logos
  * Iconos
  * Gráficos web
  * Diseños para impresión
* * *

## El problema

En **Windows 10**, al abrir una carpeta con SVG:

  * No aparece vista previa
  * No aparecen miniaturas
  * Todos los archivos se ven iguales

Esto hace difícil encontrar el archivo correcto.

* * *

## La solución: instalar extensión para el Explorador

Existe una extensión gratuita que habilita las miniaturas SVG en el Explorador de Windows:

**SVG Explorer Extension**  
<https://github.com/tibold/svg-explorer-extension>

Este complemento permite que Windows muestre la imagen real del SVG como miniatura.

* * *

## Paso 1 — Descargar

En el proyecto: **SVG Explorer Extension e** n la sección **Releases**, descargar el instalador correcto:

Tu Windows| Archivo  
---|---  
64 bits| `svg_see_x64.exe`  
32 bits| `svg_see_x86.exe`  

⚠️ **Importante:** Si instalas el de 32 bits en un sistema de 64 bits, **NO funcionará** aunque se instale.

* * *

## Paso 2 — Instalar

  1. Ejecuta el archivo `.exe`
  2. Acepta permisos
  3. No hay que configurar nada más

![](images/image_003.webp)

* * *

## Paso 3 — Si NO aparecen miniaturas (solución clave)

A veces Windows tiene desactivadas las miniaturas.

Haz esto:

  1. Abrir menú Inicio
  2. Escribir **Opciones del Explorador de archivos**
  3. Abrirlo
  4. Ir a la pestaña **Ver**
  5. Desmarcar esta opción:

> ❌ **“Mostrar siempre iconos, nunca miniaturas”**

> Aceptar

Aquí unas capturas de pantalla:

**Explorador de Windows - Vista - Opciones**

![](images/image_004.webp)

**Opciones de carpeta - Ver - Configuración avanzada - (X)Mostrar siempre iconos, nunca vista en miniatura**  

![](images/image_005.webp)

* * *

## Paso 4 — Reiniciar Explorador (si aún no salen)

Cierra manualmente todas las instancias del Explorador de Windows y vuelvelo a abrir, o también:

  1. Presiona **Ctrl + Shift + Esc**
  2. Busca **Explorador de Windows**
  3. Clic derecho → **Reiniciar**

* * *

## Resultado

Ahora los archivos SVG se verán como imágenes reales dentro de las carpetas, igual que JPG o PNG.

✔ Más fácil encontrar diseños ✔ Más rápido trabajar con gráficos ✔ Carpeta visualmente organizada

![](images/image_006.webp)

Este tutorial lo hice porque no podìa ver en Windows unas herramientas que he coleccionado para usar con Inkscape y las tengo en mi repositorio:

<https://github.com/wachin/Inkscape-Tools>

* * *

## Extra

Esta extensión **solo agrega miniaturas**, no es un editor. Para editar SVG puedes usar:

  * Inkscape
  * Illustrator
  * Navegadores web

Las imagenes SVG ahora se pueden ver incluso para insertar imagenes en Kdenvlie

![](images/image_007.webp)

* * *

Si trabajas con logos, iconos o material para iglesias, diseño, impresión o web, esto te ahorra muchísimo tiempo
