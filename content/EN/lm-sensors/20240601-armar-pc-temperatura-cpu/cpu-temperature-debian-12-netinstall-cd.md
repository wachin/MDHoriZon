---
description: "Build a desktop PC with an ASUS LEONITE motherboard and measure CPU temperature on Debian 12 Netinstall with lm-sensors, acpi and psensor."
tags:
  - lm-sensors
  - temperature
  - cpu
  - debian 12
  - psensor
alternate: ES/lm-sensors/20240601-armar-pc-temperatura-cpu/debian-12-netinstall
---
# My cousin Paco gives me a Mainboard, I build a PC and evaluate the CPU temperature on Debian 12 Netinstall CD

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/evaluando-la-temperatura-del-CPU-en-Linux.html

---

My cousin Paco gave me this Mainboard from a computer that was bought in Germany; he took that computer apart and gave me the Mainboard since he replaced it with a better one, so I built a desktop PC with it, and hardinfo2 shows:

![](images/image_001.webp)%20ASUS%20LEONITE%205.00%20(HP%20RR837AA-ABD%20m7794.de-a).png)

This name "**PC ASUS LEONITE 5.00 (HP RR837AA-ABD m7794.de-a)** " includes several parts about the manufacturer, the specific model and the system in which it was originally used:

### Parts of the name:

#### 1. **PC ASUS LEONITE 5.00**

  * **ASUS**: It is the manufacturer of the motherboard. ASUS makes many boards, even for other brands.
  * **LEONITE**: It is the name of the specific model of the motherboard (also known as  _Leonite-GL8E_).
  * **5.00**: It is probably the BIOS version or the board revision.

#### 2. **(HP RR837AA-ABD m7794.de-a)**

  * **HP**: This board was originally part of an HP PC.
  * **RR837AA-ABD**: It is the part number or  _product number_ of the original HP PC.
  * **m7794.de-a**: It is the commercial model of the HP equipment; my cousin Paco bought the CPU with this mainboard in Germany (`.de`).

This name includes information about **the motherboard (ASUS)** and **the original brand-name PC (HP)**. HP usually uses boards made by ASUS (or Foxconn, Pegatron, etc.) and then modifies them and gives them its own names and numbers to sell them as part of its desktop computers. Thus, the long name mixes:

  1. The **actual manufacturer of the board (ASUS)**
  2. The **technical model (LEONITE)**
  3. The **revision or version (5.00)**
  4. The **HP commercial model (m7794.de-a)**
  5. The **HP product number (RR837AA-ABD)**

In the following image Visual Studio Code is open: 

![](images/image_002.webp)

**Measuring the temperature with lm-sensor**

I have installed Debian 12 Netinstall CD and to measure the temperature I install:

    sudo apt install lm-sensor

then I put in the terminal:

    /usr/bin/sensors

and it returns:

    acpitz-acpi-0
    Adapter: ACPI interface
    temp1:       -270.3°C  (crit = +75.0°C)
    coretemp-isa-0000
    Adapter: ISA adapter
    Core 0:       +52.0°C  (high = +80.0°C, crit = +100.0°C)
    Core 1:       +52.0°C  (high = +80.0°C, crit = +100.0°C)

as in the following image:

![](images/image_003.webp)

and I see that in the temperature of temp1 it says it is at -270.3°C, that is, it is below zero, it is not high, and that the maximum is +75.0°C, so I have nothing to worry about. I think it shows less because no ACPI interface is installed (acronym for "Advanced Configuration and Power Interface", in Spanish: Interfaz Avanzada de Configuración y Energía) <https://es.wikipedia.org/wiki/Advanced_Configuration_and_Power_Interface> "it is a standard resulting from the upgrade of APM at the hardware level, which controls the operation of the BIOS and provides advanced mechanisms for energy management and saving." I think that part is not activated  

I install:

    sudo apt install acpi 

and I put:  

    acpi -i

and it returns:

Battery 0: Discharging, 0%, rate information unavailable

![](images/image_004.webp)

"rate information unavailable would mean": "No information available about the degrees"  

Then I install psensor since it has a graphical interface:

    sudo apt install psensor

and I put:

    psensor

and the graphical information window opens and I see the high:  

Sensor Value Min Max  
temp1 -270ºC -270ºC -269ºC

![](images/image_005.webp)

which is the same as the other one, and the program shows no red indicator on its system tray icon, so everything is fine

I also check in:

Psensor - Sensor Preferences

![](images/image_006.webp)

well I don't know what all this really means, but the temperature is not bad, because the red icon of psensor is not being used but the white one:

![](images/image_007.webp)  

God bless you  

**References:**  

What the different hardware temperatures listed in psensor, sensor viewer etc reffer to?  
<https://askubuntu.com/questions/167434/what-the-different-hardware-temperatures-listed-in-psensor-sensor-viewer-etc-re>  

How can I monitor the CPU temperature under linux?  
<https://superuser.com/questions/25176/how-can-i-monitor-the-cpu-temperature-under-linux>  

Where are the sensors experts?  
<https://forums.linuxmint.com/viewtopic.php?t=372791>  
