---
description: "It can happen that when we download an SVG file, sometimes something strange happens: -> we see the drawing, but we cannot edit internal parts, such as keys…"
tags:
  - inkscape
  - svg
alternate: ES/Inkscape/20260204-Qué-hacer-sino-puedo-editar-partes-de-un-SVG/Editar-partes-svg
---
# Why couldn't I edit parts of an SVG file? (And how to fix it)

![](images/Qué-hacer-si-no-pudo-editar-partes-de-un-SVG.webp)

It can happen that when we download an **SVG** file, sometimes something strange happens: -> we see the drawing, but **we cannot edit internal parts**, such as keys, shapes or texts.

That is not a program error. It is because of how the SVG was built.

---

## The problem: the SVG uses "internal templates"

Many SVG files use this structure:

-   `<defs>` → stores drawings as templates
-   `<use href="#algo">` → places a copy of that template in the document

It is like a **stamp** or **mold**.

Simple example:

> You draw a keyboard once, and then the file "reuses" it many times.

### What happens then?

The editor sees that as a **linked object**, not as an independent drawing. That is why:

-   You cannot edit a specific key
-   You cannot delete an internal shape
-   You cannot change texts inside the keyboard

Because in reality **they are not directly there**.

---

## Solution in Inkscape

do this:

### ✅ Steps

1.  Open the SVG file.
2.  Click on the object you cannot edit (for example, a keyboard).
3.  Go to the menu:

```
Edit → Clone → Unlink Clone
```

_(In English: **Edit → Clone → Unlink Clone**)_

1.  Then press several times:

```
Shift + Ctrl + G
```

That is **Ungroup**.

Do it until the pieces separate:

[![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_UUovRhgeDzDmA8sDZxMJkw_BrpgYykeWVOV-KrK5CorjweJKZAKFmGJ-4ityP_oJcQr-Cil0CV8wAzbg-Ce93zfqOE_v3cKWPAqAHm_PdqSxu8avYXxgQnb8PkDiRlmCrAxA8MtO70CkZtNPf7gWVHFfCDMGFfrAi_idbeNSvtY1qb42-LsRZ0MuneI/s16000-rw/Inkscape,%20Edici%C3%B3n%20-%20Clonar%20-%20Desconectar%20clones%20recursivamente.png "Inkscape, Edit - Clone - Unlink clones recursively")](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_UUovRhgeDzDmA8sDZxMJkw_BrpgYykeWVOV-KrK5CorjweJKZAKFmGJ-4ityP_oJcQr-Cil0CV8wAzbg-Ce93zfqOE_v3cKWPAqAHm_PdqSxu8avYXxgQnb8PkDiRlmCrAxA8MtO70CkZtNPf7gWVHFfCDMGFfrAi_idbeNSvtY1qb42-LsRZ0MuneI/s790/Inkscape,%20Edici%C3%B3n%20-%20Clonar%20-%20Desconectar%20clones%20recursivamente.png)
