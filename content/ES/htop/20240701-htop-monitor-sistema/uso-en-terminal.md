---
description: "htop es un monitor del sistema interactivo para la terminal: muestra procesos, CPU, memoria y swap, y permite buscar, filtrar y matar procesos."
tags:
  - htop
  - monitor del sistema
  - terminal
  - procesos
alternate: EN/htop/20240701-htop-monitor-sistema/htop-linux-system-monitor-terminal
---
# Monitor del Sistema de Linux para Terminal htop

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/monitores-del-sistema-de-linux-para-terminal.html

---

`**htop**` es un programa interactivo de monitorización del sistema para sistemas Unix, incluyendo Linux. Proporciona una interfaz de usuario en terminal para ver en tiempo real los procesos que se están ejecutando en el sistema. Aquí hay un resumen de sus características principales:

  1. **Interfaz Interactiva**: A diferencia de la herramienta `top`, `htop` permite una interacción más amigable y visual con la información del sistema. Puedes desplazarte y seleccionar procesos para ver más detalles o realizar acciones específicas.
  1. **Visualización de Procesos**: Muestra una lista jerárquica de los procesos en ejecución, organizada por la utilización de recursos como CPU y memoria. También permite ver el árbol de procesos para entender mejor las relaciones entre ellos.
  1. **Uso de Recursos**: Proporciona gráficos de barras para la carga de CPU (dividida por núcleo), uso de memoria y swap, facilitando la identificación rápida de cuellos de botella en el rendimiento del sistema.
  1. **Acciones sobre Procesos**: Permite enviar señales a los procesos (como terminar o matar un proceso), cambiar la prioridad de los procesos (nice value) y más, todo desde la misma interfaz.
  1. **Personalización**: Ofrece una amplia gama de opciones de configuración para ajustar la visualización según tus preferencias, incluyendo colores, columnas visibles, y más.
  1. **Búsqueda y Filtrado**: Incluye funcionalidades de búsqueda y filtrado que permiten encontrar y enfocarse en procesos específicos rápidamente.
  1. **Atajos de Teclado**: Utiliza atajos de teclado para realizar tareas de forma rápida y eficiente, como matar procesos, cambiar prioridades, y navegar por la lista de procesos.

En resumen, `htop` es una herramienta poderosa y flexible para la monitorización del sistema, ideal para administradores de sistemas y usuarios avanzados que necesitan una forma eficiente de gestionar y diagnosticar el rendimiento de su sistema.

Para instalarla:

    sudo apt install htop

y para usarla ponga allí mismo en la terminal:

    htop

![](images/image_001.webp)

en mi caso 0 y 1 son los dos procesadores de mi ordenador, luego está la Memoria Ram y la Swap, y de allí para abajo lo que ocupan las aplicaciones

Dios les bendiga
