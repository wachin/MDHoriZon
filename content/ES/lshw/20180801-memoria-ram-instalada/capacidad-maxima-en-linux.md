---
description: "Cómo ver la memoria RAM instalada, sus módulos y la capacidad máxima que admite una laptop en Linux con lshw y dmidecode."
tags:
  - memoria ram
  - lshw
  - dmidecode
  - hardware
alternate: EN/lshw/20180801-memoria-ram-instalada/installed-ram-info-and-maximum-capacity-in-linux
---
# Información de la memoria RAM instalada y su capacidad máxima en Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2018/08/informacion-de-la-memoria-ram-instalada.html

---

**¿Cuánta memoria tiene de RAM?**  
Para saberlo vamos a instalar el programa lshw, ponga en la terminal:  

    sudo apt-get install lshw lshw-gtk

una vez instalado puede buscar este nombre "lshw-gtk" donde están todas sus aplicaciones pues allí debe aparecer, y allí debe dar clic en actualizar:  

![](images/image_001.webp)  

luego doble clic en la memoria del sistema:  

![](images/image_002.webp)  

y allí aparece la memoria del sistema:  

![](images/image_003.webp)  

como se ve tiene dos memorias instaladas, cada una con una velocidad de 800 MHz por lo tanto la velocidad total de la memoria es de 16 MHz  

**Información detallada de la memoria**  
Si alguna vez quiere saber cual es la capacidad máxima de la memoria de su ordenador instale el siguiente programa (aunque podría estar ya instalado):  

    sudo apt-get install dmidecode

luego ponga en al terminal así:

    sudo dmidecode -t 16

y a mi me sale este resultado:  

![](images/image_004.webp)  

Como importante información allí dice que la maxima capacidad que yo le puedo poner a esta laptop es de 8GB por lo cual dado que tiene dos memorias (Number Of Devices: 2) yo podría comprarme dos memorias de 4 GB cada una y reemplazar las dos que tiene mi Laptop Dell Inspiron 1750 y así aumentarle la memoria hasta 8GB  

pero si quiere más detalles de la memoria ponga en la terminal así:  

    sudo dmidecode -t 17

y da:

![](images/image_005.webp)

**Agradecimientos.-** A mi amigo el Ing. Sistemas Christian Jacho por darme la idea para el post y explicarme los significados de los números  

Dios les bendiga

**CONSULTAS:**

How can I see in Lubuntu what RAM modules I have? - Ask Ubuntu

<https://askubuntu.com/questions/448518/how-can-i-see-in-lubuntu-what-ram-modules-i-have>

Linux / Unix: Find Out Maximum RAM Supported By The Server BIOS and Motherboard - nixCraft

<https://www.cyberciti.biz/faq/whatis-maximum-ram-supported-by-linux-server-computer-system/>
