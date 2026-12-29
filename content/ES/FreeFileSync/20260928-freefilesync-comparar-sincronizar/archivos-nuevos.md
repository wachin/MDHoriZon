---
description: "Usa FreeFileSync para comparar dos carpetas y enviar solo los archivos nuevos de una a otra, con vista previa y sincronización segura."
tags:
  - freefilesync
  - sincronización
  - comparar carpetas
  - copias de seguridad
  - archivos nuevos
alternate: EN/FreeFileSync/20260928-freefilesync-comparar-sincronizar/freefilesync-compare-sync-send-new-files
---
# FreeFileSync para comparar sincronizar los archivos de dos directorios, enviar sólo los nuevos de un lado al otro

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2026/01/freefilesync-para-comparar-sincronizar-para-enviar-los-nuevos-archivos-a-la-carpeta-principal.html

---

FreeFileSync es una de las mejores herramientas libres para mantener dos carpetas **idénticas** (ideal para tus respaldos en Linux, macOS o Windows). 

### Descargar

[Download the Latest Version - FreeFileSync](https://freefilesync.org/download.php)

# 1. Qué hace FreeFileSync

FreeFileSync compara dos carpetas y detecta:

Situación| Ejemplo  
---|---  
Archivo nuevo| Existe solo en una carpeta  
Archivo modificado| Mismo nombre, distinto contenido  
Archivo borrado| Ya no existe en un lado  
Conflicto| Cambió en ambos lados  

Luego tú decides qué hacer con cada uno.

# Recomendación 

Antes de hacer algo con este programa con:

  * backups en USB o disco externo
* * *

# 2. Elegir las carpetas a comparar

En este tutorial explico que yo tengo dos carpetas, la principal donde tengo varios archivos de músicas de alabanzas en mp3 y tengo varias alabanzas, y tengo otra en la que tengo nuevas, pero hay algunos archivos que pueden estar repetidor por lo cual, todos los archivos que sean nuevos los enviaré con este programa a la carpeta principal, para hacer esto

  1. Abro **FreeFileSync**
  2. Hay dos paneles:

     * **Izquierda** → Carpeta origen (en mi caso una carpeta principal)
     * **Derecha** → Carpeta destino (carpeta que contiene nuevos archivos)

  3. clic en **Browse** (icono de carpeta) en cada lado  
Ejemplo:

         Izquierda:  C:\Users\wachi\OneDrive\Música\Volumen de fe
         Derecha:    C:\Users\wachi\OneDrive\Música\Adoración

![](images/image_001.webp)

* * *

# 3. Configura para sólo enviar archivos nuevos desde la derecha a la izquierda

Ahora abro la tuerca y doy clic en:

"Copy new item to right"

![](images/image_002.webp)

hasta que me quede en:

"Do nothing"

y me queda así:

![](images/image_003.webp)

y doy clic en Ok y luego 

# 4. Comparar las carpetas

Pulsa el botón grande:

> **Compare**

FreeFileSync analizará ambas carpetas.

con esta configuración me mostrará los archivos nuevos a la derecha a los cuales si doy clic en el botón Synchronize los enviará a la izquierda

* * *

# 5. Ejecutar la sincronización

Cuando estoy seguro de estar listo:

Pulsar:

> **Synchronize**

Aparece una ventana de confirmación

clic en **Start**

FreeFileSync comenzará a copiar archivos.

* * *

# 6. Seguridad: simulación antes de copiar

Antes de tocar archivos reales puedes usar:

> **Synchronize → Show Preview**

Así ves exactamente qué va a hacer sin riesgo.

* * *
