---
description: "Cómo deshacer la bifurcación (fork) de un repositorio en GitHub importándolo en un repositorio nuevo y eliminando después el original."
tags:
  - github
  - fork
  - repositorios
  - git
alternate: EN/git/20240701-deshacer-fork-en-github/how-to-undo-a-repository-fork-on-github
---
# Cómo desacer una bifurcación de un repositorio en GitHub

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2024/07/como-desacer-una-bifurcacion-de-un-repositorio-de-github.html

---

Puede duplicar el repositorio bifurcado en un repositorio nuevo (sin la dependencia de la bifurcación) desde la interfaz de usuario de GitHub y luego eliminar el bifurcado original:

  1. Iniciar sesión en GitHub
  2. Seleccione el signo + en la esquina superior derecha y seleccione Importar repositorio.
  3. Importa tu repositorio bifurcado (lea y siga las instrucciones):   

![](images/image_001.webp)  

El nuevo repositorio no tendrá la dependencia de la bifurcación  

  4. Elimine el repositorio bifurcado original en la configuración del repositorio.

NOTA: Este enfoque no preservará los problemas ni las solicitudes de extracción.

**Según:**

Delete fork dependency of a GitHub repository  
<https://stackoverflow.com/questions/16052477/delete-fork-dependency-of-a-github-repository>
