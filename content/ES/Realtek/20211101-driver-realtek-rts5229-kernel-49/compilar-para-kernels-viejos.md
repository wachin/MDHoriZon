---
description: "Compila e instala el driver RealTek RTS5229 del lector de tarjetas SD en Kernels 4.9 y anteriores, con dkms y make, y cómo elegir un kernel anterior."
tags:
  - realtek
  - rts5229
  - lector de tarjetas
  - kernel
  - dkms
alternate: EN/Realtek/20211101-driver-realtek-rts5229-kernel-49/compile-realtek-rts5229-driver-for-older-kernels
---
# Compilando el Driver del Lector de Tarjetas RealTek RTS5229 para Kernel 4.9 y anteriores (ejemplo para Laptop Dell Inspiron 1750)

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2021/11/compilando-el-driver-del-lector-de.html

---

(**Nota**: Este tutorial es para el Kernel 4.9 y anteriores, si usted tenga un Kernel 5.3 y posterior vea la siguiente [entrada](https://facilitarelsoftwarelibre.blogspot.com/2021/11/compilando-el-driver-lector-de-tarjetas-RealTeck-RTS5229-para-Kernel-5.3.html))

Tengo una Laptop Dell Inspiron 1750 y he instalado MX Linux 19 y si bien me funcionaba al principio bien el Lector de Tarjetas SD con el paso del tiempo dejó de funcionar, pero siguiendo estos pasos pude instalar el Driver original y funcionó correctamente otra vez 

**Nota:** Muchas laptops de diferentes fabricantes usan hardware RealTek para sus lectores de tarjetas, si alguno de ustedes en su ordenador necesitaran instalar este driver pueden probarlo a ver si les funciona (si en la busqueda que han hecho llegan hasta aquí es porque el número modelo podría funcionar). También si es que no encuentran (si es que este Driver RealTek RTS5229 no es) que busquen en inglés para el driver de su laptop pues en español hay poco, ejemplo: _"hp laptop modelo tal driver card reader linux"_  

## REQUISITOS

Un Linux que tenga el Kernel 4.9 (Este tutorial sirve para los Kernles hasta antes del 5.3)  

e instale git   

    sudo apt install git

## INSTRUCCIONES

Pon en la terminal uno por uno estos comandos

    git clone https://github.com/Zibri/Realtek-rts5229-linux-driver.git  
    sudo mkdir /usr/src/rts5229-1.07  
    sudo cp Realtek-rts5229-linux-driver/* /usr/src/rts5229-1.07  
    cd /usr/src/rts5229-1.07

Luego ponga lo siguiente:

    sudo su

Ahora ponga uno por uno lo siguiente:  

    dkms install -m rts5229 -v 1.07  
    make  
    make install  
    depmod 

Ahora debe:  

Reiniciar

## Usar el Kernel y el Driver instalado

Este Driver que hemos instalado se instalará sólo en el Kernel que usted esté usando. Para saber cual kernel está usando ponga:

    uname -r

a mi me aparece así:

![](images/image_001.webp)

Anote el Kernel que ustéd está usando. Si luego le envíen alguna actualización del Kernel y usted lo instala o se instala al actualizar el sistema, tendrá que otra vez hacer todo este procedimiento para instalar el Driver en el nuevo Kernel

Pero si usted desea puede elegir el Kernel anterior:   

## Elegir un kernel anterior al encender el ordenador

Es posible también que si han enviado un nuevo kernel y se ha instalado poder escoger el anterior (en el cual instaló el driver) al iniciar el ordenador eligiendo la opción avanzada, ejemplo en MX Linux 19.3 al iniciar el ordenador por defecto aparece:

![](images/image_002.webp)

**Nota:** En estas imágenes yo tengo instalado en mi ordenador dos tipos de Linux y Windows.  

al dar clic en avanzado:

![](images/image_003.webp)

se puede elegir el anterior o anteriores instalados:

![](images/image_004.webp)

uno de ellos puede ser el anterior en el cual funcionaba bien su tarjeta lectora, ejemplo eligiendo una versión anterior del kernel instalado:

![](images/image_005.webp)

## Usando Grub-Customizer para usar un Kernel anterior

Si usted desea puede usar Grub-Customizer para no tener que elegir el kernel manualmente cada vez que inicia el ordenador. En los Linux del 2021 debería de estar disponible en los repositorios Grub-customizer pero sino si es en Ubuntu y derivados se puede instalar desde PPA (hace tiempo hice un tutorial de cómo hacer [eso](https://facilitarelsoftwarelibre.blogspot.com/2018/10/instalar-grub-customizer-en-ubuntu-1604.html). Pero también buscando en Google encontrará cómo instalarlo). 

Bueno una vez instalado usted lo abre y allí selecciona el Kernel que quiera usar, ejemplo en MX Linux 21 se ve así:

![](images/image_006.webp)

pero:

![](images/image_007.webp)

se puede subir un kernel (después de haberlo seleccionado) dando clic varias veces al botón arriba:

![](images/image_008.webp)

y guardar los cambios:

![](images/image_009.webp)

y esperar hasta que se actualice la configuración  

al reiniciar aparecerá así (y nomás dar enter o esperar se entrará con ese Kernel que hayamos escogido):

![](images/image_010.webp)

la única dificultad es que cuando en el futuro se instale otro Kernel se desordenará todo y habrá que abrir otra vez a grub-customizer y ordenar otra vez como uno quiere que aparezca

Dios les bendiga  
