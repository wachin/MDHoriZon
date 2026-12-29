---
description: "Cómo compilar VokoscreenNG en MX Linux 19.3 desde el código fuente con git, qmake y make, y lanzarlo sin instalarlo."
tags:
  - vokoscreenng
  - compilar
  - mx linux
  - código fuente
  - grabación de pantalla
alternate: EN/VokoscreenNG/20210301-compilar-vokoscreenng-en-mx/build-vokoscreenng-on-mx-linux-from-source
---
# Compilar VokoscreenNG en MX Linux 19.3 desde código fuente

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/compilar-vokoscreenng-desde-codigo-fuente.html

---

Requisitos:   

    sudo apt install git libgstreamer1.0-dev qt5-default qttools5-dev-tools \  
     libqt5x11extras5-dev qtmultimedia5-dev libqt5multimedia5-plugins libpulse-dev 

Dentro de una carpeta ponga 

    git clone https://github.com/vkohaupt/vokoscreenNG

luego ponga

    cd vokoscreenNG

y allí ponga

    cd src  

luego   

    qmake  

y luego (se demorará algo)

    make  

y allí dentro de esa carpeta src ponga

    ./vokoscreenNG

y se lanzará el programa

![](images/image_001.webp)

**Nota:** Cada vez que lo quiera lanzar deberá entrar en esa carpeta y poner ese ultimo comando para lanzarlo  

**Nota 2:** El desarrollador dice:

![](images/image_002.webp)

> Dado que cada distribución tiene sus propias características, no se admite una instalación make. La integración en la distribución debe ser realizada por cada distribución en sí. Lo mismo se aplica a los metadatos.

Y he buscado como dejarla instalada en el sistema pero no he encontrado el comando necesario, si alguno de ustedes sabe cual es me avisa. 

El programa así como queda instalado aquí queda como si fuera Portable, pero nunca lo mueva de ese lugar.  
