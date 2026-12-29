---
description: "Cómo poner 75 Hz de frecuencia de actualización a la pantalla de una laptop o a un monitor externo en Linux con xrandr y gtf, con un script."
tags:
  - xrandr
  - monitor externo
  - frecuencia de actualización
  - gtf
alternate: EN/xrandr/20230828-monitor-externo-75-hz/set-75-hz-refresh-rate-on-an-external-monitor
---
# Cómo poner 75 Hz frecuencia de actualización ( Refresh Rate ) desde una laptop a un monitor externo en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-poner-75-hz-al-monitor-usando-linux.html

---

Tutorial en construcción   

Este tutorial es para monitores externos conectados a una laptop, o para la pantalla de una laptop

## Poner 75 Hz a la pantalla de una laptop Dell Inspiron 1750  

Primero es necesario explicar que para el 2023 se que hay pantalla que aceptan hasta 144 Hz así que esas me supongo no necesitan esto 

Requisitos

- Una laptop con una pantalla de 17" (es en la única laptop que he probado, en la mía, una Dell Inspiron 1750)

Primero necesito saber el nombre del monitor externo, coloco en la terminal

resolución por defecto de la pantalla de la laptop Dell Inspiron 1750  

<https://dl.dell.com/manuals/all-products/esuprt_laptop/esuprt_inspiron_laptop/inspiron-1750_setup%20guide_en-us.pdf>

![](images/image_001.webp)

xrandr

y me da:

Screen 0: minimum 320 x 200, current 1600 x 900, maximum 8192 x 8192

LVDS-1 connected primary 1600x900+0+0 (normal left inverted right x axis y axis) 382mm x 215mm

1600x900 60.08*+ 59.99 59.94 59.95 59.82 

1440x900 59.89 

1400x900 59.96 59.88 

1440x810 60.00 59.97 

1368x768 59.88 59.85 

1360x768 59.80 59.96 

1280x800 59.99 59.97 59.81 59.91 

1152x864 60.00 

1280x720 60.00 59.99 59.86 59.74 

1024x768 60.04 60.00 

960x720 60.00 

928x696 60.05 

896x672 60.01 

1024x576 59.95 59.96 59.90 59.82 

960x600 59.93 60.00 

960x540 59.96 59.99 59.63 59.82 

800x600 60.00 60.32 56.25 

840x525 60.01 59.88 

864x486 59.92 59.57 

800x512 60.17 

700x525 59.98 

800x450 59.95 59.82 

640x512 60.02 

720x450 59.89 

700x450 59.96 59.88 

640x480 60.00 59.94 

720x405 59.51 58.99 

684x384 59.88 59.85 

680x384 59.80 59.96 

640x400 59.88 59.98 

576x432 60.06 

640x360 59.86 59.83 59.84 59.32 

512x384 60.00 

512x288 60.00 59.92 

480x270 59.63 59.82 

400x300 60.32 56.34 

432x243 59.92 59.57 

320x240 60.05 

360x202 59.51 59.13 

320x180 59.84 59.32 

VGA-1 disconnected (normal left inverted right x axis y axis)

DP-1 disconnected (normal left inverted right x axis y axis)

Dice allí:

LVDS-1 connected primary 1600x900+0+0

Esto significa que el monitor de la laptop se llama:

LVDS-1

**Que resolución de la lista anterior debo usar?**

Yo he probado varias de la lista anterior, y la que me da mejor resultado es la siguiente:

gtf 1360 768 75

el resultado es:

# 1360x768 @ 75.00 Hz (GTF) hsync: 60.15 kHz; pclk: 108.75 MHz

Modeline "1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

Copio todo después de la segunda línea donde dice "Modeline", es decir esto:

"1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

y al principio le pongo:

xrandr --newmode

y la unión debe quedar así:

xrandr --newmode "1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

luego añado las siguientes lineas con los datos 1280x768_75.00, así

xrandr --addmode LVDS-1 "1360x768_75.00" 

xrandr --output LVDS-1 --mode "1360x768_75.00"

Entonces esto es lo que pondré en el script que debo hacer para ejecutarlo en un archivo y no tener que siempre andar teniendo que poner esas tres lineas:

---------------------------------------------------------

xrandr --newmode "1600x900_75.00" 152.28 1600 1704 1880 2160 900 901 904 940 -HSync +Vsync

xrandr --addmode LVDS-1 "1600x900_75.00"

xrandr --output LVDS-1 --mode "1600x900_75.00"

-------------------------------------------------------------

Adaptado para Ubuntu de:

http://www.arunviswanathan.com/node/53

find quickly refresh rate online

## Instrucciones para una pantalla externa ViewSonic VA1931wa-LED

Tengo un monitor :

VA1931wa-LED

<https://www.viewsonic.com/es/products/sheet/VA1931wa-LED>

del cual la resolución optima es según dice:

![](images/image_002.webp)
