---
description: "Deshabilitar la pantalla de inicio en GRUB con Grub Customizer para ver solo el Kernel y el texto de arranque al iniciar el equipo."
tags:
  - grub
  - grub customizer
  - pantalla de inicio
  - kernel
  - xubuntu
alternate: EN/GRUB/20190101-quitar-pantalla-de-inicio/disable-splash-screen-and-show-kernel-text
---
# ¿Cómo deshabilito la pantalla de inicio y solo muestro el Kernel y el texto de arranque?

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2019/01/como-deshabilito-la-pantalla-de-inicio.html

---

**Instale Grub Customizer**  

Instalar poniendo en la terminal uno por uno estos tres comandos:  

    sudo add-apt-repository ppa:danielrichter2007/grub-customizer
    sudo apt-get update
    sudo apt-get install grub-customizer

luego de instalado búsque entre sus aplicaciones a "Grub Customizer" y ábralo, en mi caso con Xubuntu 16.04 está en:  

![](images/image_001.webp)  
le pedirá poner su contraseña pongasela. Hay que darle clic en la pestaña: "Configuración general"  

![](images/image_002.webp)  

Allí hay que borrar la siguiente línea:  

![](images/image_003.webp)  

Debe quedar así:  

![](images/image_004.webp)  
y hay que guardar, cerrar y luego reiniciar  
