---
description: "Cómo elevar permisos a root en Fedora con su y administrar el sistema con dnf update, dnf upgrade e instalar programas."
tags:
  - fedora
  - dnf
  - root
  - terminal
  - comandos
alternate: EN/Terminal/20200501-comandos-importantes-terminal/important-terminal-commands-in-fedora
---
# Comandos importantes para Terminal en Fedora

**Fuente:** https://facilitarelsoftwarelibre.blogspot.com/2020/05/comandos-importantes-para-terminal-en.html

---

**Elevar permisos a Root**

En Fedora no es como en Ubuntu que se usa sudo, muy posiblemente no venga configurado para usarlo para elevar los permisos (pero si se puede), lo que se hace es poner en la terminal:

    su -

se pone la contraseña de Super Usuario (no la de usuario) con la que lo instaló y allí entrará como usuario Root 

**Actualizar repositorios en Fedora y Actualizar:**

estando como root se pone:

    dnf update

ese para actualizar los repositorios, y el siguiente para aplicar todas las actualizaciones:

    dnf upgrade

Para instalar programas, ejemplo para instalar kate:

    dnf install kate

y al final de usar Root debe poner en la terminal:

    exit

eso cerrar la terminal para que evite usar la terminal como Root, no sea que abra algún programa como Root y edite algún archivo así y luego como usuario normal no lo pueda abrir, o que borre algún archivo del sistema y luego tenga que reinstalar su sistema operativo.
