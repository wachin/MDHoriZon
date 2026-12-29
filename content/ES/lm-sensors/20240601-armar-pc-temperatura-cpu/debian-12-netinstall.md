---
description: "Armar una PC de escritorio con una placa ASUS LEONITE y medir la temperatura del CPU en Debian 12 Netinstall con lm-sensors, acpi y psensor."
tags:
  - lm-sensors
  - temperatura
  - cpu
  - debian 12
  - psensor
alternate: EN/lm-sensors/20240601-armar-pc-temperatura-cpu/cpu-temperature-debian-12-netinstall-cd
---
# Mi primo Paco me regala Mainboard y armo PC y evaluando la temperatura del CPU en Debian 12 Netinstall CD

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/06/evaluando-la-temperatura-del-CPU-en-Linux.html

---

Mi primo Paco me regaló esta Mainboard de un ordenador que se compró en Alemania, ese ordenador lo desbarató y me regaló la Mainboard pues se la cambió por una mejor, entonces yo armé una PC de escritorio con esa, y hardinfo2 muestra:

![](images/image_001.webp)%20ASUS%20LEONITE%205.00%20(HP%20RR837AA-ABD%20m7794.de-a).png)

Este nombre "**PC ASUS LEONITE 5.00 (HP RR837AA-ABD m7794.de-a)** " incluye varias partes sobre el fabricante, el modelo específico y el sistema en el que se usó originalmente:

### Partes del nombre:

#### 1. **PC ASUS LEONITE 5.00**

  * **ASUS**: Es el fabricante de la placa base. ASUS fabrica muchas placas, incluso para otras marcas.
  * **LEONITE**: Es el nombre del modelo específico de la placa base (también conocida como  _Leonite-GL8E_).
  * **5.00**: Probablemente es la versión del BIOS o de la revisión de la placa.

#### 2. **(HP RR837AA-ABD m7794.de-a)**

  * **HP**: Esta placa fue originalmente parte de un PC HP.
  * **RR837AA-ABD**: Es el número de parte o  _product number_ del PC HP original.
  * **m7794.de-a**: Es el modelo comercial del equipo HP, mi primo Paco compró la CPU con esta mainboard en Alemania (`.de`).

Este nombre incluye información de **la placa base (ASUS)** y del **PC original de marca (HP)**. HP suele usar placas hechas por ASUS (o Foxconn, Pegatron, etc.) y luego las modifica y les pone nombres y números propios para venderlas como parte de sus equipos de escritorio. Así, el nombre largo mezcla:

  1. El **fabricante real de la placa (ASUS)**
  2. El **modelo técnico (LEONITE)**
  3. La **revisión o versión (5.00)**
  4. El **modelo comercial de HP (m7794.de-a)**
  5. El **número de producto HP (RR837AA-ABD)**

En la siguiente imagen está abierto Visual Studio Code: 

![](images/image_002.webp)

**Midiendo la temperatura con lm-sensor**

He instalado Debian 12 Netinstall CD y para medir la temperatura instalo:

    sudo apt install lm-sensor

luego pongo en la terminal:

    /usr/bin/sensors

y me devuelve:

    acpitz-acpi-0
    Adapter: ACPI interface
    temp1:       -270.3°C  (crit = +75.0°C)
    coretemp-isa-0000
    Adapter: ISA adapter
    Core 0:       +52.0°C  (high = +80.0°C, crit = +100.0°C)
    Core 1:       +52.0°C  (high = +80.0°C, crit = +100.0°C)

así como en la siguiente imagen:

![](images/image_003.webp)

y veo que en la temperatura de temp1 dice que está a -270.3°C o sea es a menos, no está elevada, y que lo maximo es +75.0°C, o sea no tengo de qué preocuparte. Pienso que da menos porque no está instalado ninguna interface ACPI (siglas de "Advanced Configuration and Power Interface", en español: Interfaz Avanzada de Configuración y Energía) <https://es.wikipedia.org/wiki/Advanced_Configuration_and_Power_Interface> "es un estándar resultado de la actualización de APM a nivel de hardware, que controla el funcionamiento del BIOS y proporciona mecanismos avanzados para la gestión y ahorro de la energía." Creo que no está activada esa parte  

Instalo:

    sudo apt install acpi 

y pongo:  

    acpi -i

y me devuelve:

Battery 0: Discharging, 0%, rate information unavailable

![](images/image_004.webp)

"rate information unavailable significaría": "No disponible información sobre los grados"  

Luego instalo psensor pues tiene interfaz gráfica:

    sudo apt install psensor

y pongo:

    psensor

y se abre le ventana de información gráfica y veo el alto:  

Sensor Value Min Max  
temp1 -270ºC -270ºC -269ºC

![](images/image_005.webp)

lo cual es lo mismo que el otro, y el programa no muestra ningun indicador en rojo en su icono de la bandeja del sistema o sea está todo bien

además reviso en:

Psensor - Sensor Preferences

![](images/image_006.webp)

bueno no se qué signifique bien todo esto pero no está mal la temperatura, por que el icono rojo de psensor no está siendo usado sino el blanco:

![](images/image_007.webp)  

Dios les bendiga  

**Consultas:**  

What the different hardware temperatures listed in psensor, sensor viewer etc reffer to?  
<https://askubuntu.com/questions/167434/what-the-different-hardware-temperatures-listed-in-psensor-sensor-viewer-etc-re>  

How can I monitor the CPU temperature under linux?  
<https://superuser.com/questions/25176/how-can-i-monitor-the-cpu-temperature-under-linux>  

Where are the sensors experts?  
<https://forums.linuxmint.com/viewtopic.php?t=372791>  
