---
description: "Cómo ver en gráfico el volumen de varios mp3 con easyMP3Gain y corregir con Audacity los que suenan bajo, y consejos sobre el kernel de baja latencia."
tags:
  - easymp3gain
  - audacity
  - volumen
  - mp3
  - audio
alternate: EN/easyMP3Gain/20240301-volumen-mp3-easymp3gain/view-mp3-volume-graphically-easymp3gain-audacity
---
# Cómo ver en gráfico el volumen de varios mp3 con easyMP3Gain para saber cuales de ellos debo arreglar con Audacity

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/como-ver-en-grafico-el-volumen-de-varios-mp3-con-easymp3gain-para-corregirlos.html

---

El siguiente tutorial está hecho con Audacity 2.4.2 Tengo una colección de varios mp3 y deseo saber a cuales de ellos debo arreglarles el volumen pues quiero que todos tengan el mismo volumen (a veces me ha sucedido que estoy escuchando una colección de audios de diferentes fuentes y algunos de ellos tienen el sonido muy bajo), generalmente puede ser que el volumen esté muy bajo en algunos de ellos o muy alto rara vez. Para hacerlo en MX Linux 21 en los repositorios está disponible easyMP3Gain, en la sig imagen visto ya instalado en Synaptic:

![](images/image_001.webp)

luego lo abro. En la siguiente imagen voy a arrastrar una carpeta donde tengo mi colección de mp3 desde Thunar hacia easyMP3Gain:

![](images/image_002.webp)

y me queda así:

![](images/image_003.webp)

ordenando el volumen de los audios en easyMP3Gain:

![](images/image_004.webp)

en la siguiente imagen estoy abriendo:

Yo quiero más de ti

con Thunar:

![](images/image_005.webp)

la siguiente es la onda de Yo quiero más de ti:

![](images/image_006.webp)

le he puesto unas lineas rojas con Ksnip a la imagen de abajo, para mi el volumen real de un audio es eso, lo que está allí:

![](images/image_007.webp)

A continuación le subiré el volumen, en al versión 2.4.2 primero seleccionar todo con Ctrl + A y luego:

Efecto - Amplificar

![](images/image_008.webp)

queda así:

![](images/image_009.webp)

**Nota:** Pueden ponerle 1, o 2, o 1,5 o más o incluso -1, o -2 y así, deberán ver que valor necesiten.

la onda resultante me queda así:

![](images/image_010.webp)

está bien para mi en relación a los otros audios, este es el volumen que necesito (ustedes podrán con el paso del tiempo saber cual volumen es el mejor para ustedes según sus gustos - sería bueno también que siempre tuvieran abierto un audio de referencia para que vean su onda y se puedan basar en él para ponerle el volumen a los demás audios, esto pues Audacity puede abrir varios a la vez-)

Luego doy clic en:

**Archivo - Exportar - Exportar como MP3**

y busco el lugar donde está el original y lo reescribo  

**Nota**: Tal vez usted se pregunte porque no uso easyMP3Gain para hacer esto en vez de Audacity, lo que pasa es que para mi es mejor Audacity por ser más exacto pues es visualmente que observo lo de en medio que les explico que para mí es el volumen, y ademas puedo recortar los inicios o finales si hubiera mucho espacio sin usar, y además de poder a los intros hacerlos que vayan de menos a más o sea fade in o también fade out.

## Aconsejo usar un Kernel de baja latencia

Cuando le doy play a un audio al menos en mi laptop y en un ordenador que armé gracias a que mi primo Paco me regaló una Mainboard, Audacity tiene un retardo mientras doy clic en Play y luego al escuchar y así no se puede trabajar, y la única solución al menos en estos ordenadores que son viejos donde yo uso 32 bit, es usar un Kernel de baja latencia, aquí en MX Linux de 32 bit yo he instalado y configurado a JACK, vea la siguiente entrada:

**Instalar Kernel Realtime desde los repositorios Debian, o el Kernel AV Linux en MX Linux, 21 antiX 21, para usar con Jack Audio Connection Kit (JACK) + Ardour y sus plugins**  
<https://facilitarelsoftwarelibre.blogspot.com/2020/10/instalar-realtime-kernel-en-mx-linux.html>

pero hacer esto es bastante complicado, siustedes usan un Sistema Operativo de 64 bit pueden usar [Ubuntu Studio](https://ubuntustudio.org/) o [AV Linux](https://www.bandshed.net/) y se les facilitará todo, solo tendran que abrir QjackCtl darle Play y luego abrir Audacity y elegir JACK Audio Connection Kit:

![](images/image_011.webp)

Dios les bendiga
