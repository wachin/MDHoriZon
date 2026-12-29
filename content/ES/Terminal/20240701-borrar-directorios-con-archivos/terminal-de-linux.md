---
description: "Borrar directorios y todos sus archivos y subdirectorios desde la terminal de Linux con el comando rm -rf, explicando las opciones -r y -f."
tags:
  - terminal
  - rm
  - línea de comandos
  - borrar directorios
alternate: EN/Terminal/20240701-borrar-directorios-con-archivos/how-to-delete-directories-with-their-files-from-the-linux-terminal
---
# Como borrar directorios con sus archivos desde la terminal de Linux

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-borrar-directorios-con-sus-archivos-desde-la-terminal-de-linux.html

---

Para borrar directorios junto con todos sus archivos y subdirectorios desde la terminal de Linux, puedes usar el comando `rm` con las opciones `-r` (recursivo) y `-f` (forzar). Aquí tienes el comando que debes usar:

    rm -rf /ruta/al/directorio

Desglose del comando:

  * `rm`: El comando para eliminar archivos y directorios.
  * `-r` o `--recursive`: Elimina directorios y su contenido de manera recursiva.
  * `-f` o `--force`: Fuerza la eliminación de los archivos sin pedir confirmación.

**Ejemplo:**

Para eliminar un directorio llamado `mi_directorio` en tu directorio de inicio, ejecutarías:

    rm -rf ~/mi_directorio

**Otro Ejemplo:**

Para eliminar el directorio de un driver cuya carpeta está con permisos root:

    sudo rm -rf /usr/src/rts5229-1.07

![](images/image_001.webp)

Ten en cuenta que usar `rm -rf` es muy poderoso y puede ser peligroso si no se usa con cuidado, ya que eliminará todo sin posibilidad de recuperación. Asegúrate de verificar dos veces la ruta del directorio que deseas eliminar antes de ejecutar el comando.
