---
description: "Cómo poner el nombre del mantenedor del kernel de Linux editando el archivo control de la carpeta debian para que aparezca en Synaptic."
tags:
  - kernel de linux
  - mantenedor
  - debian
  - synaptic
  - paquetes
alternate: EN/Kernel/20241028-mantenedor-del-kernel/set-linux-kernel-maintainer-name
---
# Una manera de poner el nombre del mantenedor del Kernel de Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/03/ponga-su-nombre-de-mantenedor-en-el-kernel.html

---

En algunos Kernel Linux está disponible la carpeta debian y allí se puede editar el nombre del mantenedor, para hacerlo entrar carpeta debian entrar (pero si no aparece la carpeta debian omita este paso)

![](images/image_001.webp)

hay un archivo llamado control, abralo:

![](images/image_002.webp)

a mi me queda así:

![](images/image_003.webp)

esto es para que en Synaptic cuando uno revise uno de los paquetes allí aparecerá su nombre y correo. Guarde el archivo y cierre. Pero sino desea poner su nombre puede poner el nombre del desarrollador o la distribución  
