---
description: "This manual systematically covers the tools, techniques, and workflows in **Inkscape**—along with their counterparts in **Adobe Illustrator** for addressing the same requirements—so that they can be utilized in VectorCraft."
tags:
  - inkscape
  - illustrator
  - vectorcraft
  - graphic design
alternate: ES/vectorcraft/20261215-Manual-de-uso-de-Inkscape-a-Illustrator-para-vectorcraft/manual-illustrator
---
# Master Manual: From Inkscape to Adobe Illustrator (Basic, Intermediate, and Advanced) to learn VectorCraft

This manual systematically covers the tools, techniques, and workflows in **Inkscape**—along with their counterparts in **Adobe Illustrator** for addressing the same requirements—so that they can be utilized in VectorCraft.

![](images/licensed-image.webp)
---

## 1. Complete map: Inkscape tools and functions to Illustrator

| Need / Function in Inkscape | In Inkscape | In Adobe Illustrator | Shortcut / Location in Illustrator |
| --- | --- | --- | --- |
| **Select and transform** | Select (`F1` / `S`) | **Selection** | `V` |
| **Edit nodes and curves** | Nodes (`F2` / `N`) | **Direct Selection** / **Anchor Point** | `A` / `Shift + C` |
| **Add or delete nodes** | Double-click / `Del` in Nodes | **Add Anchor Point** / **Delete Anchor Point** / **Pen** | `+` / `-` / `P` |
| **Draw freehand curves** | Freehand Pencil (`F6` / `P`) | **Pencil** | `N` |
| **Draw Bézier curves and straight lines** | Bézier Pen (`B` / `Shift + F6`) | **Pen** / **Curvature Pen** | `P` / `Shift + ~` (or in the toolbar) |
| **Rectangle / Square** | Rectangle (`F4` / `R`) | **Rectangle** | `M` |
| **Ellipse / Circle / Arc / Sector** | Circles/Ellipses (`F5` / `E`) | **Ellipse** + radius and angle handles | `L` |
| **Polygon / Star** | Stars and polygons (`*`) | **Polygon** / **Star** | Geometric shapes menu |
| **Spiral** | Spiral (`F9` / `I`) | **Spiral** | Geometric shapes menu |
| **Grid / Reticle** | *Render > Grid* / Guides | **Rectangular Grid Tool** / **Polar Grid** | Line/grid tools menu |
| **Free, area, and path text** | Text (`F8` / `T`) + *Put on Path* | **Type**, **Area Type**, **Type on a Path** | `T` |
| **Diagram connector** | Diagram Connector (`o`) | Lines/arrows + **Align** / **Smart Guides** (`Ctrl + U`) | `Ctrl + U` |
| **Bounded fill / Bucket** | Bounded Fill (`Shift + F7` / `U`) | **Shape Builder** / **Live Paint Bucket** | `Shift + M` / `K` |
| **Gradient** | Mesh / Gradient (`Ctrl + F1` / `G`) | **Gradient** (linear, radial, freeform) | `G` |
| **Color mesh / gradient mesh** | Mesh Tool | **Mesh Tool** | `U` |
| **Eyedropper** | Eyedropper (`F7` / `D`) | **Eyedropper** | `I` |
| **Erase paths / shapes** | Eraser (`Shift + E` / `E`) | **Eraser** / **Knife** / **Scissors** | `Shift + E` |
| **Clone / repeat objects** | *Edit > Clone* / *Create Tiled Clones* | **Symbols**, **Repeat** (*Object > Repeat*), and **Transform** | *Object > Repeat* / `Shift + F3` |
| **Path effects (LPE)** | *Path > Path Effects* | **Effects**, **Appearance panel**, and **Dynamic Objects** | *Effect* menu / `Shift + F6` |
| **Boolean operations** | *Path > Union / Difference / etc.* | **Pathfinder** and **Shape Builder** | *Window > Pathfinder* / `Shift + M` |
| **Clipping and mask** | *Object > Clip* / *Mask* | **Clipping Mask** (`Ctrl + 7`) / **Transparency panel** | *Window > Transparency* |
| **Pages / Sheets** | Pages tool | **Artboards** | `Shift + O` |
| **Layers and Z-order** | *Layers and Objects* / `PgUp` `PgDn` | **Layers panel** / *Object > Arrange* | `F7` / `Ctrl + [` `Ctrl + ]` |

---

## 2. Advanced techniques: How to handle complex tasks in Illustrator

### 2.1. Inkscape's Path Effects (LPE) vs. Appearance + Effects in Illustrator

In Inkscape you use **Path Effects** to add rounded corners, patterns along a path, mirroring or symmetry, offsets, and distortions to a live path.

In Illustrator, the most powerful equivalent is combining the **Appearance panel (`Shift + F6`)** with the **Effect** menu:

* **Non-destructive rounded corners:** Select the object or specific points and go to *Effect > Stylize > Round Corners*. Unlike dragging the corner handle directly, you can edit or remove the effect later from *Appearance*.
* **Live path offset (*Offset Path*):** In Inkscape you use *Path > Dynamic/Linked Offset* or the *Offset* LPE. In Illustrator you can use *Object > Path > Offset Path* (creates a new fixed path) or *Effect > Path > Offset Path* (keeps it editable in *Appearance*).
* **Multiple fills and strokes on a single object:** In Inkscape you sometimes duplicate objects or use *Fill and Stroke* with limitations; in Illustrator, open **Appearance**, click the **Add New Fill** or **Add New Stroke** icon at the bottom, and drag each fill/stroke layer above or below the effects.
* **Live repeated transformation:** Go to *Effect > Distort & Transform > Transform* to create scaled, rotated, or offset copies parametrically and editably.

### 2.2. Symmetry, patterns, repetitions, and clones

In Inkscape you usually use *Edit > Clone > Create Tiled Clones* or the *Symmetry* LPE. In Illustrator you have three complementary mechanisms depending on the goal:

1. **Radial, grid, or mirror repeat (*Object > Repeat*):**
* **Radial repeat:** Ideal for mandalas, wheels, flowers, or dials. Select the object, go to *Object > Repeat > Radial*, and adjust the number of instances, angle, and radius with the on-screen controls.
* **Grid repeat:** Create quick matrices while keeping real-time editing of the original element.
* **Mirror repeat:** Reflect the drawing across an axis that can be adjusted in real time.


2. **Symbols (*Window > Symbols* / `Shift + F11`):**
* They work similarly to linked clones: you save a graphic as a **Symbol** and place multiple instances. If you edit the symbol definition, all instances update; you can also use the **Symbol Sprayer tool (`Shift + S`)** and its sibling tools (shift, rotate, scale, tint symbol).


3. **Seamless motifs / patterns (*Object > Pattern > Make*):**
* In Inkscape you create tiles or patterns with clones/patterns. In Illustrator, select your design and go to *Object > Pattern > Make* to open the **Pattern Options**, where you see the repetition in real time, change the tile type (*Grid*, *Brick by Row*, *Hex by Row*), and adjust spacing before saving the swatch in **Swatches**.



### 2.3. Color meshes, advanced gradients, and blends

* **Gradient mesh (`U`):** Similar to meshes in Inkscape. With the **Mesh Tool**, click on a closed shape to create rows and columns of mesh points; then select points or intersections with **Direct Selection (`A`)** or **Mesh (`U`)** and assign different colors from **Swatches** or the **Color Picker**.
* **Freeform Gradient:** In the **Gradient** panel, choose *Freeform Gradient* to place loose color points or color lines inside a shape and achieve smooth transitions without creating a rigid grid.
* **Blend Tool (`W`):** Lets you create intermediate transitions between two or more shapes or open paths (for example, shape morphing, intermediate lines between two curves, or stepped shading). Select the objects, go to *Object > Blend > Blend Options* to choose *Specified Steps* or *Smooth Color*, and press `Ctrl + Alt + B` (`Cmd + Option + B`) to create the blend.

### 2.4. Distortions, envelopes, and path cutting

* **Envelope distortion (*Object > Envelope Distort*):**
* **Make with Mesh (`Ctrl + Alt + M`):** Generates a grid over text or vectors to curve them organically.
* **Make with Top Object (`Ctrl + Alt + C`):** Places a closed shape on top of your text or group and makes it adopt its contour.
* **Make with Warp:** Applies editable arc, flag, wave, or fisheye templates.


* **Cut and divide paths:**
* **Scissors (`C`):** Cuts a path at a specific point or intersection to open it.
* **Knife:** Cuts closed shapes or groups freehand or in a straight line (hold `Alt` for a straight cut) and separates the resulting pieces.
* **Pathfinder > Divide:** Very useful for cutting illustrations along overlapping lines or shapes and extracting exact pieces.



### 2.5. Clipping masks and opacity masks

* **Clipping Mask (`Ctrl + 7`):** Clips using the opaque silhouette of a top object (usually equivalent to *Object > Clip > Make*). To release: *Object > Clipping Mask > Release* (`Ctrl + Alt + 7`).
* **Opacity mask (Transparency panel):** Equivalent in spirit to using a **Mask** in Inkscape where white reveals, black hides, and shades of gray give gradual transparency. Select the object, open **Window > Transparency**, click **Make Mask**, and edit the mask (not the artwork) to paint with white, black, or gradients.

---

## 3. Advanced workflows: Layers, typography, color, and output

### 3.1. Layers, smart selection, and organization

* **Layers panel (`F7`):** Unlike Inkscape, where an object can be on a layer and grouped with another, in Illustrator each layer can contain sublayers and individual objects. Drag the right-hand circle of a layer or sublayer to select all its contents at once.
* **Selection by attributes (*Select > Same*):** If in Inkscape you use *Select Same* (fill, stroke, stroke style), in Illustrator go to *Select > Same > Appearance / Fill Color / Stroke Color / Stroke Weight / Blending Mode* to instantly select all matching elements in the document.
* **Guides and grids:** Enable **Smart Guides (`Ctrl + U`)** to align on the fly with centers, edges, and intersections, and **Grid (`Ctrl + "`)** or **Snap to Grid (`Shift + Ctrl + "`)** when you need grid precision.

### 3.2. Advanced typography

* **Character (`Ctrl + T`) and Paragraph (`Ctrl + Alt + T`) panels:** Control kerning, tracking, leading, horizontal/vertical scale, indents, hyphenation, and alignment.
* **Glyphs (*Window > Type > Glyphs*):** Access ligatures, small caps, fractions, old-style figures, and special characters from the active typeface.
* **Paragraph and character styles:** Essential in multi-artboard documents or editorial pieces to maintain typographic consistency and update styles from a single place.

### 3.3. Color management and recoloring

* **Document color modes:** *File > Document Color Mode > RGB Color* (screens, web, interfaces) or *CMYK Color* (printing).
* **Global Swatches:** When creating a swatch in the **Swatches** panel, check **Global**. If you later edit that global swatch, all objects using it update automatically (very handy for brand palettes).
* **Recolor Artwork:** Select an illustration and open the recolor dialog to try color harmonies, limit the number of inks, or reassign entire colors without losing the artwork's structure.

### 3.4. Exporting, packaging, and delivery

* **Package (*File > Package*):** Gathers the `.ai` file, linked images, and (when the license allows) the fonts used into one folder to deliver a complete project.
* **Export for Screens (`Ctrl + Alt + E`):** Export multiple artboards or selected assets in **PNG, JPG, SVG, PDF** and different resolutions (`1x`, `2x`, `3x`, `4x`) in a single batch.
* **Save as PDF / EPS / SVG:** Use **PDF** (with *Preserve Illustrator Editing Capabilities*) for reviews and printing, and **SVG** when you need interoperability with web tools or to reopen in Inkscape (keeping in mind that certain advanced Illustrator effects may be expanded or rasterized when exporting to SVG).

---

## 4. Key habits to avoid stumbling when switching between Inkscape and Illustrator

1. **Always check which tool is active:** In Inkscape the *Nodes* tool lets you do many things; in Illustrator **Selection (`V`)** transforms the whole set and **Direct Selection (`A`)** edits individual points and segments.
2. **Distinguish between live effects and expanded geometry:** Many effects in Illustrator are non-destructive until you use *Object > Expand* or *Outline Stroke*. Keep effects editable while designing and expand only when the workflow or export requires it.
3. **Use Isolation Mode (`double-click`) instead of ungrouping everything:** Entering and leaving groups or masks with double-click and `Esc` keeps the object and layer hierarchy clean.
4. **Rely on `Ctrl + U` (Smart Guides):** It replaces much of the manual eyeballing and speeds up precise geometric construction.
