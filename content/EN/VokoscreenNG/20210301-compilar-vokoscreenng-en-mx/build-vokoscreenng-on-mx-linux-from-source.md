---
description: "How to build VokoscreenNG on MX Linux 19.3 from source code with git, qmake and make, and launch it without installing."
tags:
  - vokoscreenng
  - compiling
  - mx linux
  - source code
  - screen recording
alternate: ES/VokoscreenNG/20210301-compilar-vokoscreenng-en-mx/codigo-fuente
---
# Build VokoscreenNG on MX Linux 19.3 from Source Code

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2021/03/compilar-vokoscreenng-desde-codigo-fuente.html

---

Requirements:   

    sudo apt install git libgstreamer1.0-dev qt5-default qttools5-dev-tools \  
     libqt5x11extras5-dev qtmultimedia5-dev libqt5multimedia5-plugins libpulse-dev 

Inside a folder put

    git clone https://github.com/vkohaupt/vokoscreenNG

then put

    cd vokoscreenNG

and there put

    cd src  

then   

    qmake  

and then (it will take a while)

    make  

and there inside that src folder put

    ./vokoscreenNG

and the program will launch

![](images/image_001.webp)

**Note:** Every time you want to launch it you must enter that folder and run that last command to launch it  

**Note 2:** The developer says:

![](images/image_002.webp)

> Since each distribution has its own characteristics, a make install is not supported. Integration into the distribution must be done by each distribution itself. The same applies to metadata.

And I have looked for how to leave it installed on the system but I have not found the necessary command; if any of you knows what it is, let me know. 

The program as it is installed here remains as if it were Portable, but never move it from that place.  
