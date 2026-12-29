---
description: "Set 75 Hz on a laptop screen or an external monitor in Linux with xrandr and gtf, with a script and a ViewSonic screen example."
tags:
  - xrandr
  - external monitor
  - refresh rate
  - gtf
alternate: ES/xrandr/20230828-monitor-externo-75-hz/configurar-refresh-rate
---
# How to set 75 Hz refresh rate ( Refresh Rate ) from a laptop to an external monitor on Linux

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-poner-75-hz-al-monitor-usando-linux.html

---

Tutorial under construction   

This tutorial is for external monitors connected to a laptop, or for the screen of a laptop

## Setting 75 Hz on the screen of a Dell Inspiron 1750 laptop  

First it is necessary to explain that by 2023 I know there are screens that accept up to 144 Hz, so I suppose those do not need this 

Requirements

- A laptop with a 17" screen (it is the only laptop I have tested, on mine, a Dell Inspiron 1750)

First I need to know the name of the external monitor, I put in the terminal

default resolution of the Dell Inspiron 1750 laptop screen  

<https://dl.dell.com/manuals/all-products/esuprt_laptop/esuprt_inspiron_laptop/inspiron-1750_setup%20guide_en-us.pdf>

![](images/image_001.webp)

xrandr

and it gives me:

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

It says there:

LVDS-1 connected primary 1600x900+0+0

This means that the laptop screen is called:

LVDS-1

**Which resolution from the list above should I use?**

I have tested several from the list above, and the one that gives me the best result is the following:

gtf 1360 768 75

the result is:

# 1360x768 @ 75.00 Hz (GTF) hsync: 60.15 kHz; pclk: 108.75 MHz

Modeline "1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

I copy everything after the second line, the one that says "Modeline", that is, this:

"1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

and at the beginning I add:

xrandr --newmode

and the joined result should be like this:

xrandr --newmode "1360x768_75.00" 108.75 1360 1440 1584 1808 768 769 772 802 -HSync +Vsync

then I add the following lines with the 1280x768_75.00 data, like this

xrandr --addmode LVDS-1 "1360x768_75.00" 

xrandr --output LVDS-1 --mode "1360x768_75.00"

So this is what I will put in the script I have to make to run it from a file and not have to keep typing those three lines all the time:

---------------------------------------------------------

xrandr --newmode "1600x900_75.00" 152.28 1600 1704 1880 2160 900 901 904 940 -HSync +Vsync

xrandr --addmode LVDS-1 "1600x900_75.00"

xrandr --output LVDS-1 --mode "1600x900_75.00"

-------------------------------------------------------------

Adapted for Ubuntu from:

http://www.arunviswanathan.com/node/53

find quickly refresh rate online

## Instructions for a ViewSonic VA1931wa-LED external screen

I have a monitor :

VA1931wa-LED

<https://www.viewsonic.com/es/products/sheet/VA1931wa-LED>

whose optimal resolution is, according to the manual:

![](images/image_002.webp)
