---
description: "This script was created by Freebuff (freebuff.com), the AI programming assistant."
tags:
  - linux
  - python
  - pip
  - gimp
alternate: ES/Gimp/20240527-Resolucion-Diferencia-entre-Tamaño-en-píxeles-y-ppp/resources/README
---
# Manual resources: px vs ppp diagrams

This script was **created by [Freebuff](https://freebuff.com)** (freebuff.com), the AI programming assistant.

## What is `generar_diagramas.py`?

It is a Python script that automatically and reproducibly generates the **7 teaching diagrams** that accompany the manual *GIMP: Resolution — Difference Between Pixel Size and ppp*. They all share the same warm color palette and the same style, so the manual has a coherent visual image.

Each diagram is saved **in two formats**:

| Format | Folder | Use |
|---------|---------|-----|
| `.png` | `../images/` | Ready to embed in the manual |
| `.svg` | `resources/` (this folder) | **Vector, to customize with Inkscape** |

## Diagrams it generates

| File | Content |
|---------|-----------|
| `diagrama_lego` | The central analogy: px are your pieces, ppp is how tightly you pack them |
| `diagrama_misma_imagen_distinta_impresion` | The 3000 px example: same image, different printed size |
| `diagrama_escalar_ventana` | GIMP's "Scale Image" window, translated and explained |
| `diagrama_zoom_vs_calidad` | Zoom does not change your image or its print quality |
| `diagrama_ruta_windows_vs_gimp` | Equivalences between what you did in Windows and how it is done in GIMP/Linux |
| `diagrama_decisor` | For screen or for paper? The only question you need to ask yourself |
| `diagrama_iconos_linux` | Why Linux stores several sizes of the same icon |

## How to use it

### Requirements

- Python 3
- The `matplotlib` and `numpy` libraries:

```bash
pip install matplotlib numpy
```

### Execution

From the project root folder (or from anywhere, the script resolves its paths by itself):

```bash
python3 resources/generar_diagramas.py
```

You will see an `OK <path>` line for each generated file. In total it produces **14 files**: 7 PNG in `images/` and 7 SVG in `resources/`.

> ⚠️ Watch out: when you run it, the SVG files are **regenerated from scratch**, so if you had customized them with Inkscape and save the changes to the same file, they will be lost. Save your edited versions under another name (for example `diagrama_lego_editado.svg`) or in another folder.

## Customize the diagrams with Inkscape

The SVG files are vector: you can open them with [Inkscape](https://inkscape.org) and change texts, colors, move elements, etc.

1. Open the SVG with Inkscape (`File → Open`).
2. Make your adjustments (the text is real text, not curves, so it is editable).
3. Save your customized version **under another name** so you do not lose it the next time the script is run.
4. If you want the manual to use your version, export to PNG (`File → Export to PNG`) with a sufficient scale (2× or 300 ppp) and place it in `images/` with the name of the original PNG.

## Modify the script

- The **color palette** is at the beginning of the file (variables `BG`, `INK`, `BLUE`, `ORANGE`, `GREEN`, etc.).
- Each diagram is an independent function (`diag_lego()`, `diag_decisor()`, …) that you can adjust separately.
- The final block `if __name__ == "__main__":` controls which diagrams are generated and in what order.
