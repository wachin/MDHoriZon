---
description: "Si alguna vez has necesitado tomar capturas de pantalla de LibreOffice Draw en inglés para un tutorial, un artículo o simplemente porque prefieres…"
tags:
  - libreoffice
  - terminal
  - idiomas
alternate: EN/LibreOffice/20261130-Launch-LibreOffice-Draw-in-English-from-Terminal/LibreOffice-Draw-in-English
---
# Cómo lanzar LibreOffice Draw en inglés desde la terminal (y por qué te será útil)

![](images/Portada.webp)

Si alguna vez has necesitado tomar capturas de pantalla de LibreOffice Draw en inglés para un tutorial, un artículo o simplemente porque prefieres trabajar con la interfaz en otro idioma, seguramente te habrás encontrado con que cambiar el idioma de toda la suite es un proceso tedioso.

La buena noticia es que **no necesitas cambiar la configuración global de LibreOffice**. Puedes lanzar Draw en inglés directamente desde la terminal con un solo comando.

## La solución rápida

Abre una terminal y ejecuta:

```bash
LANG=en_US.UTF-8 libreoffice --draw
```

O, si prefieres forzar el idioma sin importar la configuración del sistema:

```bash
LC_ALL=en_US.UTF-8 libreoffice --draw
```

Eso es todo. Se abrirá LibreOffice Draw con los menús, barras de herramientas y diálogos en inglés, mientras el resto de tu sistema permanece en español.

---

## ¿Qué hace cada parte del comando?

| Parte | Significado |
|-------|-------------|
| `LANG=` o `LC_ALL=` | Variables de entorno que le dicen al programa qué idioma usar solo para esta ejecución. |
| `en_US.UTF-8` | El locale de inglés de Estados Unidos con codificación UTF-8. |
| `libreoffice` | El ejecutable de la suite de oficina. |
| `--draw` | Indica que abra directamente el módulo **Draw** (dibujo vectorial), saltándose el menú de inicio. |

---

## Otras variantes útiles

### 1. Usando `env` (más explícito)
```bash
env LANG=en_US.UTF-8 libreoffice --draw
```

### 2. Con la opción interna de LibreOffice
En algunas versiones también puedes probar:
```bash
libreoffice --draw -env:Lang=en-US
```

### 3. Si `en_US.UTF-8` no está instalado
Prueba con:
```bash
LANG=en_US libreoffice --draw
```
O incluso con el locale genérico:
```bash
LANG=C libreoffice --draw
```

> **Tip:** Para ver qué locales tienes disponibles en tu sistema, ejecuta:
> ```bash
> locale -a | grep en_US
> ```

---

## Casos de uso prácticos

### 📸 Tutoriales y capturas de pantalla
Si estás escribiendo un tutorial (como yo, por ejemplo, documentando iconos de LibreOffice para un programa en PyQt6), tener la interfaz en inglés permite que las capturas sean universales y fáciles de entender para una audiencia internacional.

### 🆘 Soporte técnico
Cuando necesitas seguir una guía oficial de LibreOffice que está en inglés, tener el programa en el mismo idioma facilita encontrar los menús exactamente como aparecen en la documentación.

### 🧪 Desarrollo y pruebas
Si desarrollas extensiones, macros o scripts que interactúan con LibreOffice, lanzar la aplicación en un idioma específico te ayuda a probar que todo funciona correctamente sin depender de la configuración regional del usuario.

---

## Cómo dejarlo permanente (opcional)

Si siempre quieres que LibreOffice se abra en inglés, puedes agregar esta línea a tu `~/.bashrc` o `~/.profile`:

```bash
export LANG=en_US.UTF-8
```

Luego reinicia la terminal o ejecuta:
```bash
source ~/.bashrc
```

Aunque personalmente te recomiendo usarlo solo cuando lo necesites, para no afectar otros programas del sistema.

