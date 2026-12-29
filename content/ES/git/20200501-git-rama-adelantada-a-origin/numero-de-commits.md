---
description: "Cómo resolver el aviso de Git «Tu rama está adelantada a 'origin/master' por n commits» borrando los commits locales con git reset --hard."
tags:
  - git
  - git reset
  - commits
  - control de versiones
  - origin/master
alternate: EN/git/20200501-git-rama-adelantada-a-origin/git-branch-ahead-of-origin-master
---
# Git: "Tu rama está adelantada a 'origin/master' por n(números) de commits"

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/git-tu-rama-esta-adelantada.html

---

El otro día se cortó la luz y esta haciendo un push y era de bastantes archivos, pero se cortó la luz y quedaron a la mitad más o menos, pero luego los traté de enviar y no me dió el tiempo y sali de la tarminal antes de poder enviarlos, y bueno por todo ya como desde un mes atrás y no los he podido enviar los archivos y ahora me aparece así:  

![](images/image_001.webp)  

pero el problema es que en uno de esos Commit se fue un archivo que era más grande de lo que Git me permite subir sin tener que comprar más capacidad, es decir, estoy usando la cuenta gratuita de Git, y lo mejor para mi en este caso será borrar todos esos 12 commits (en mi caso) claro primero ya he sacado el archivo que no me permitía subir. Bien para resolverlo debo poner así en la terminal:  

### **SOLUCIÓN**

    git reset --hard HEAD~12

esto significa que git reseteará esos 12 commits  

Así es como se ve en la terminal:  

![](images/image_002.webp)  

si ahora pongo:  

    git status

me aparece así:  

![](images/image_003.webp)  

y eso es todo, se solucionó el problema.  

### OTRO EJEMPLO

Quiero hacer push y no puedo y me aparece en la termina:   

![](images/image_004.webp)  

### **SOLUCIÓN**

    git reset --hard HEAD~8

**CONSULTA:**  

**git: Removing the last commit**  
<https://gist.github.com/CrookedNumber/8964442>  

![](images/image_005.webp)
