---
description: "A manual for people coming from Windows to Linux who run into GIMP: no mysterious numbers."
tags:
  - gimp
  - pixels
  - resolution
alternate: ES/Gimp/20240527-Resolucion-Diferencia-entre-Tamaño-en-píxeles-y-ppp/Manual_GIMP_Pixeles_y_PPP_Facil
---
# 📘 Teaching Guide: Pixels vs Resolution (PPP/PPI) in GIMP

> A manual for people coming from Windows to Linux who run into GIMP: no mysterious numbers.

**GIMP version in the screenshots:** GIMP 2.10. In GIMP 3.x the menus change a little (for example, *Image → Scale Image* changes its name slightly between the Spanish interface of 2.10 and 3.x), but the concepts are exactly the same.

---

# Chapter 0 · The idea in 30 seconds

**Resolution acts as a bridge** between the digital world (pixels) and the physical world (centimeters, inches). It is measured in **ppp** (pixels per inch) or **dpi** (*dots per inch*).

The formula is: **Physical size = Number of pixels ÷ Resolution**

For example, an image **3000 px** wide can be printed:

- at **300 ppp** → 10 inches (**25.4 cm**) wide,
- at **150 ppp** → 20 inches (**50.8 cm**),
- at **72 ppp** → ≈ 41.7 inches (**≈ 105.8 cm**).

On screen, on the other hand, images are always seen **by pixels**: ppp does not paint anything.

![The LEGO analogy: same px, different tightness](images/diagrama_lego.webp)

## Purpose of the reading

By the end of this tutorial the reader will be able to:

- Clearly distinguish between pixels and resolution.
- Calculate the actual print size.
- Understand why on screen ppp does not affect the image.
- Correctly apply these concepts in GIMP.

**Central idea:** a digital image has **TWO independent properties** that are never the same:

1. **Pixel size (px)** → *how many little squares the image has.*
2. **Resolution (ppp / PPI)** → *with what density those little squares are placed when printing.*

---

# Chapter 1 · What is a pixel?

A pixel is the **smallest little square** of a digital image.

![Pixel example](images/diagrama_pixeles.webp)

If an image measures 10 × 10 pixels, it has 100 little squares.

**On screen THIS IS THE ONLY THING THAT MATTERS.**

If you zoom in to 800 % on any image in GIMP you will check it with your own eyes: the little squares get bigger… but we will see that in Chapter 4.

---

# Chapter 2 · What is resolution?

Resolution answers a question:

> How many pixels fit in one physical unit **when printing**?

It can be shown as:

- pixels/mm
- pixels/cm
- pixels/ft
- etc.

> The units mm, cm, ft, etc. are measurements that a person can physically measure with a ruler, a tape measure, etc.

That is the same as saying **PPI** or **PPP**.

## 🖨 Same image, different print

![Print concept](images/diagrama_impresion.webp)

If an image has 1000 pixels:

- At **300 ppp** it prints small and sharp.
- At **150 ppp** it prints larger but with less detail.

But the digital image **DID NOT CHANGE**.

![The example of 3000 px with the three typical resolutions](images/diagrama_misma_imagen_distinta_impresion.webp)

---

# Chapter 3 · PPP, PPI and DPI: the family of acronyms

## 1️⃣ PPP (pixels per inch)

In Spanish we say:

**PPP = Píxeles Por Pulgada**

It is simply the translation of:

**PPI = Pixels Per Inch**

So:

> ✅ PPP = PPI (they are the same, but in a different language)

## 2️⃣ PPI (Pixels Per Inch)

This is the correct technical term when we talk about:

- Screens
- Digital images
- Resolution in programs like GIMP
- Digital photography

It means:

> How many pixels there are in one inch.

Example: **300 PPI** means that 300 pixels fit in 1 inch.

In GIMP, when you see something like `pixeles/mm` or `pixeles/cm`, it is the same as PPI but in another unit.

## 3️⃣ DPI (Dots Per Inch)

Here comes the confusion 👇

**DPI is not exactly the same as PPI**, although many people use them as if they were the same.

DPI means:

> Dots Per Inch

But "dots" are not digital pixels: they are **physical ink dots** that a printer places on paper.

### 📌 Real difference

| Term | Used for | What it actually measures |
| ---- | -------- | ------------------------- |
| PPI | Digital images | Pixels |
| PPP | Same as PPI (in Spanish) | Pixels |
| DPI | Printers | Physical ink dots |

## So… why do people mix them up?

Because:

- To print, you need to convert pixels into ink.
- So 300 PPI is normally printed as 300 DPI.
- In practice, many people say DPI when they really mean PPI.

It is as if everyone said "horsepower" even though they were talking about kilowatts.

## 🖥 And on screen? The "72 ppp" of old monitors

- **72–96 ppp** is usually the "screen historical" value: it is **not** a modern rule. Today what matters on screen are the **px**.
- On screen, **changing ppp changes nothing visible**.

**For the Internet:** almost always you only care about **px**.

## In GIMP

GIMP works with:

- ✔ PPI (although it does not call it that directly)
- ✔ It shows it as pixeles/mm, pixeles/cm, etc.

It does not use the word DPI because GIMP does not control the printer: **it only stores the density information** inside the file (it is the same "Horizontal resolution: 300 dpi" data you saw in the properties of a JPEG in Windows).

---

# Chapter 4 · Screen vs Print: the two sides of a coin

## On screen (web, YouTube, social networks, icons)

- The screen works with **pixels**.
- If your image is **256 × 256 px**, on screen it will look "like" 256 × 256 pixels (depending on zoom/scale).
- Changing ppp normally **changes nothing visible** on screen.

## Zoom is deceptive: zooming in does not change the image

![Zoom only enlarges the little squares on your screen](images/diagrama_zoom_vs_calidad.webp)

If you zoom in to 800 % and see "little squares", the image **was not damaged**: zoom only enlarges the pixels on your screen. The file's px, its size and its print quality **do not change**. Zoom out to 100 % and everything looks sharp again.

## In print (sheets, posters, brochures)

Here resolution does matter:

- If you have few px and want to print very large, it will look **pixelated**.
- If you have many px, you can print larger and with better detail.

**For printing:** you must think in terms of **(px) ÷ (ppp)** to know the size in inches.

## 🔍 Key difference (memorize this table)

| Pixel size (Width and Height) | Resolution (ppp / pixeles/mm…) |
| ----------------------------- | ------------------------------ |
| Changes how it looks on screen | Does not change the screen |
| Changes the file size | Does not change the file size |
| Affects actual quality | Only affects printing |

## The hidden piece of data: ppp lives inside the file

When you save a JPEG, GIMP also saves the resolution as metadata (in Windows you saw it as "Horizontal resolution: 300 dpi" in *Properties → Details*). That number **does not** change how many pixels the file has or how much it weighs: it just waits, patiently, for someone to print.

## Simple rule

- For YouTube, web, icons → use **pixels**.
- For printing → use **centimeters or inches + resolution** (300 ppp recommended).

---

# Chapter 5 · Units in GIMP

When you create a new image (**File → New**) GIMP shows you two groups of different numbers:

![Window: create a new image](images/01-Ventana,-Crear-una-Nueva-Imagen.webp)

## 5.1 Width and Height (canvas size)

![Size units: click on px](images/02-Crear-una-Nueva-Imagen_Tamaño-de-la-imagen_clic-en-px.webp)

They appear exactly like this in GIMP (adjust if your version differs):

```
pixeles
inches
milimeters
points
picas
centimeters
meters
feet
yards
typogr.points
typogr.picas
```

**What does each one mean?**

**pixeles** → actual digital size (the most important for screen).
**inches** → inches (1 inch = 2.54 cm).
**milimeters** → millimeters.
**centimeters** → centimeters.
**meters** → meters.
**feet** → feet.
**yards** → yards.

Now the lesser-known units:

**points** → typographic points (1 point = 1/72 inch).
**picas** → 1 pica = 12 points.
**typogr.points** → traditional typographic points.
**typogr.picas** → traditional typographic picas.

The latter are used in print shops and professional editorial design.

### Why are there so many size units?

They let you define the canvas thinking about the final result:

- If you design something **for a screen** (social networks, web, etc.), the most logical thing is to use **pixels (px)**: you know that an image for Instagram should be, for example, 1080 px wide.
- If you design something **for printing** (a brochure, a photo, a poster), it is much more intuitive to think in **millimeters (mm)** or **centimeters (cm)**: you can create a canvas the exact size of a business card (85 mm × 55 mm) without doing mental calculations.

## 5.2 Resolution X / Y (print density)

![Resolution units: click on pixeles/in](images/03-Crear-una-Nueva-imagen_Opciones-Avanzadas_clic-en-pixeles-in.webp)

They appear exactly like this in GIMP:

```
pixeles/in
pixeles/mm
pixeles/pt
pixeles/pc
pixeles/cm
pixeles/m
pixeles/ft
pixeles/yd
pixeles/tpt
pixeles/tpc
```

These change the **print density**. They answer the question: *"If my image has to measure 10 cm in the real world, how many pixels must I fit inside those 10 cm?"*.

The most important ones:

- **píxeles/in (inch):** the **most famous** unit. It is the **ppp** of all time. Professional print quality: 300 píxeles/in.
- **píxeles/mm (millimeter):** very precise; the numbers are small: **11.81 píxeles/mm = 300 ppp** (because 1 inch = 25.4 mm).
- **píxeles/cm (centimeter):** the "familiar" version of mm: **118.1 píxeles/cm = 300 ppp**.
- **píxeles/m (meter):** for huge projects (tarpaulins, billboards).
- **píxeles/pt and píxeles/pc:** typographic units (1 pt = 1/72 inch; 1 pc = 12 pt). Useful in editorial design and layout.
- **pixeles/ft, pixeles/yd, pixeles/tpt, pixeles/tpc:** imperial and "traditional" typographic versions, for very specific uses.

> 👉 In all cases it is **the same resolution** written with a different rule: **300 ppp = 11.81 pixeles/mm = 118.1 pixeles/cm**.

## 5.3 By default GIMP creates images at 300 ppp

When you create a new image in GIMP, by default it usually comes with **300 ppp**.

Path: **File → New** and then open **Advanced Options**:

![Create new image: advanced options](images/image4.webp)

![Default resolution 300 ppp](images/image5.webp)

Then you can verify it in **Image → Image Properties**:

![Properties: 1920×1080 px and 300 ppp](images/image6.webp)

## 5.4 The trick (do not overcomplicate it)

- If you are going to make something **for printing**: set the size in **centimeters** at the top and, in the advanced options, use **300 pixeles/in** (or its equivalent: 11.81 pixeles/mm / 118.1 pixeles/cm).
- If it is **for screen**: make sure the top unit is **pixels** and forget about resolution: leave it as it is.

---

# Chapter 6 · The numbers on screen: where to look in GIMP

## 6.1 Image properties

In **Image → Image Properties**, GIMP shows (among other things):

- **Pixel size:** the actual digital size.
- **Print size:** how many **mm/cm** it would take up when printed.
- **Resolution:** ppp (pixels per inch) or sometimes pixeles/mm.

### Real example (200 × 200 px)

![Properties: 200×200 px and 150 ppp](images/image2.webp)

In the screenshot you can see:

- **Pixel size: 200 × 200 px** → defines how much information the image has.
- **Resolution: 150 × 150 ppp** → used to calculate the size on paper.

And how big would it measure printed? It is calculated by itself:

- 200 px ÷ 150 ppp = **1.33 inches ≈ 3.39 cm per side**

Think of it like this:

- **px = how many LEGO bricks you have.**
- **ppp = how tightly you pack those LEGO bricks when you print them.**

## 6.2 Are ppp (ppi/dpi) and pixeles/mm the same?

They are the same but in **different units**:

- **ppp / ppi / dpi** = pixels per **inch**.
- **píxeles/mm** = pixels per **millimeter**.

Conversion:

- 1 inch = **25.4 mm**
- So: **ppp = (px/mm) × 25.4**
- And: **px/mm = ppp ÷ 25.4**

Example: if you see **3.543 px/mm**, then 3.543 × 25.4 ≈ **90 ppp** (approx.).

## 6.3 The most important thing: changing ppp does NOT change the pixels

In GIMP there are two different things:

1. **Changing the pixel size** (this does change the file, and you may lose or gain detail).
2. **Changing the resolution (ppp)** without touching the pixels (this only changes the "print data").

**Look at this example.** In GIMP, with an image open, click on:

**Image → Scale Image…**

![Menu: Scale Image](images/image21.webp)

I have placed a comment in the image: as the text says, if you change the resolution, it **does not affect** the size on screen:

![Changing resolution does not change the size](images/image22.webp)

**And how do you change the actual size (px)?**

In that window:

- If you change **Width/Height (px)** → you change the actual size of the image (in the image above it says 48 × 48 px).
- If you change **Resolution X/Y** → you only change the print data (in the image above the values are in pixeles/mm, but it depends on the image: it may be in other length units).

### The "Scale Image" window, translated

![The Scale Image window: at the top the image changes, at the bottom only the paper](images/diagrama_escalar_ventana.webp)

- **Top (Width/Height):** you change the px → the image **does** change.
- **Bottom (Resolution X/Y):** you change the ppp → the image **does not** change, only the "print size".

### And what if my image is already created?

The same window works for both things:

- **Do you only want to change the ppp** (e.g., the printer asks you for 300 ppp)? Open **Image → Scale Image…** and change **only** Resolution X/Y, without touching Width/Height. The image does not lose or gain pixels.
- **Do you want to change the size in px?** Change Width/Height. Careful: if you **reduce**, GIMP throws away pixels that you cannot recover later (save a copy first).
- **Change the size without losing quality or cropping?** Try **Image → Canvas → Canvas Size** for the paper/cropping, or simply export again with another resolution. (The view zoom, as we saw, never changes anything.)

## 6.4 Example with Linux icons (why there are 48×48, 256×256 folders, etc.)

On Linux, icon themes store **several versions** of the same icon at different sizes:

- 16×16, 22×22, 32×32, 48×48…
- 256×256, 512×512…

That way the system can choose the right size and look sharp.

![Size folders in an icon theme (Adwaita)](images/image23.webp)

![The same icon at actual size in 16, 48 and 256 px](images/diagrama_iconos_linux.webp)

### Comparison: the same icon at 48×48 vs 256×256

#### 48×48 icon

![File in 48×48 folder](images/image14.webp)

![Properties of the 48×48 icon](images/image15.webp)

Here the icon is small (48 × 48 px), which is why it takes up little space on screen.

#### 256×256 icon

![File in 256×256 folder](images/image19.webp)

![Properties of the 256×256 icon](images/image20.webp)

Here the icon has more pixels (256 × 256), which is why it can be seen **larger** and usually with **more detail**.

### Watch out: ppp may be the same, but the px size changes everything

Notice that in the 48×48 and 256×256 screenshots the same **píxeles/mm** value appears, but **the size in px** is different. On screen px rules, not ppp.

---

# Chapter 7 · Coming from Windows? It is the same thing with another name

![Path translation: from Windows to GIMP](images/diagrama_ruta_windows_vs_gimp.webp)

You are not lost. Windows already showed you these same numbers, just in other windows and with other names:

| What you did in Windows | Where it is now in GIMP | The number you look at |
| --- | --- | --- |
| Right-click on the photo → **Properties → Details** | **Image → Image Properties** | Pixel size (px) |
| **Paint → Resize** (option "Pixels") | **Image → Scale Image…** | Width / Height in px |
| The "Horizontal resolution: 300 dpi" line in the properties | "Resolution X / Y" in GIMP | It is the ppp (even if it says pixeles/mm or pixeles/cm) |
| **Photos** app → Print button | **File → Print…** | cm on paper + ppp |

👉 It is **the same knowledge in different clothes**. Like when you move to another city: the pharmacy still exists, it is just no longer on the usual corner.

---

# Chapter 8 · Screen or paper? The number translator

![Decision tree: screen or paper?](images/diagrama_decisor.webp)

When GIMP shows you a strange number, ask yourself **only one thing**:

> Is this number talking about **pixels** or **paper**?

| If GIMP shows… | It is… | When does it matter to me? |
| --- | --- | --- |
| `1920 × 1080` with unit **px** | The actual digital size (how many LEGO bricks you have) | **Always** |
| `300` with unit **pixeles/in** | Print density: **300 ppp** | Only when printing |
| `11.81` with unit **pixeles/mm** | **The same as 300 ppp** (300 ÷ 25.4 ≈ 11.81) | Only when printing |
| `118.1` with unit **pixeles/cm** | **The same as 300 ppp** | Only when printing |
| `10.16 × 7.62` with unit **cm** | What it will take up on paper (px ÷ ppp) | Only when printing |

**Foolproof trick so you do not get lost:**

- The unit is **px** → it is **size** (counts little squares).
- The unit is **pixeles/ALGO** (in, mm, cm…) → it is **density for printing**.
- The unit is **only cm/mm** (without "pixeles/") → it is **size on paper**.

## Typical print values (rule of thumb)

| Value | What is it used for? |
| --- | --- |
| **300 ppp** | High quality: magazines, brochures, photos, small text |
| **150 ppp** | Acceptable for large things seen from far away (posters, tarpaulins) |

### 📐 Cheat sheet: how many px do I need to print well (at 300 ppp)

| I want to print… | I need an image of at least… |
| --- | --- |
| Classic 10 × 15 cm photo | ≈ 1181 × 1772 px |
| Full A4 sheet (21 × 29.7 cm) | ≈ 2480 × 3508 px |
| Business card 85 × 55 mm | ≈ 1004 × 650 px |

The calculation is always the same: **centimeters ÷ 2.54 × 300**.

---

# Chapter 9 · 🎓 How much did you understand? (with step-by-step solutions)

This is the most important part of the tutorial: **the easy review**. If you made it this far, you have already seen all the concepts. Now we are going to put them in order the way you would explain them to a friend who just came from Windows and opens GIMP for the first time. 😊

## 🧠 The 30-second review

> 🧱 **px (pixels) = how many LEGO bricks you have.**
> 🖨 **ppp = how tightly you pack those LEGO bricks when you print them.**

And two truths that never change:

1. **On screen only px matter.** Changing ppp does not move a single pixel.
2. **ppp only matters when printing.** It is the translator that converts px → centimeters of paper.

## ✍️ Exercises (with step-by-step solutions)

Do them for real in GIMP if you can: these numbers are learned with your hands. 💪

### Exercise 1 — The avatar for the forum (screen)

You sign up for a Linux forum and it asks for an avatar of **256 × 256 px**. Do you have to worry about ppp?

**Solution:** No. On screen px rules.

1. **File → New**.
2. Width: `256`, Height: `256`, unit **px**.
3. Open **Advanced Options** and leave the resolution as it is (300 ppp by default): it is irrelevant for the screen.
4. Check in **Image → Image Properties**: it should say `256 × 256 pixels`.

### Exercise 2 — The photo for the frame (printing)

You want to print a photo of **10 × 15 cm** with good quality (**300 ppp**). How many px does it need?

**Step-by-step solution:**

- Width: 10 cm ÷ 2.54 = **3.94 inches** → 3.94 × 300 ≈ **1181 px**
- Height: 15 cm ÷ 2.54 = **5.91 inches** → 5.91 × 300 ≈ **1772 px**

And in GIMP you do not even have to calculate:

1. **File → New**.
2. Click on the unit `px` (next to Width) and choose **centimeters**.
3. Type `10` × `15`.
4. In **Advanced Options**, set Resolution X/Y to `300` with unit **pixeles/in**.
5. Change the unit back to **px** and you will see that GIMP has already put ≈ `1181` × `1772`. It calculated it by itself! 🤖

### Exercise 3 — The disguised number

GIMP shows you **Resolution: 11.81 pixeles/mm**. What ppp is that? Does it change how the image looks on screen?

**Solution:** 11.81 × 25.4 ≈ **300 ppp** (because 1 inch = 25.4 mm). It is the same data in another unit, like saying "one kilo" or "a thousand grams". And **no**: on screen nothing changes, it only matters when printing.

### Exercise 4 — Touch only the ppp

Open any image and go to **Image → Scale Image…**. Change **only** Resolution X/Y (for example from 300 to 150) without touching Width/Height. Then look in **Image → Image Properties**.

**Solution:**

- Does sharpness on screen change? **No.**
- Does the file size change? **No.**
- What does change? Only the "print size": at 150 ppp the photo would take up **twice as many centimeters** on paper (the same LEGO bricks, more spread out).

### Exercise 5 — The 3000 px from the tutorial

In Chapter 0 we saw an image **3000 px wide**. How wide will it measure on paper at 300 ppp? And at 150 ppp?

**Solution:**

- 3000 ÷ 300 = **10 inches = 25.4 cm**
- 3000 ÷ 150 = **20 inches = 50.8 cm**

And the digital image **still has 3000 px** in both cases: not a single little square changed. That is exactly the "same image, different print" diagram.

### Exercise 6 — True or false?

Answer before looking at the solution. 😉

1. "If I change the ppp from 300 to 150, the file weighs less on disk."
2. "A 500 × 500 px image works for me for a 50 × 50 cm poster at 300 ppp."
3. "11.81 pixeles/mm and 300 ppp are the same."
4. "For a forum avatar, what matters is ppp."
5. "If I scale a 2000 px image down to 500 px, I lose detail forever."

**Solutions:**

1. ❌ **False.** ppp does not touch the px: the file stays the same.
2. ❌ **False.** 500 px at 300 ppp only give ≈ 4.2 cm. For 50 cm you need ≈ 5906 px.
3. ✅ **True.** 300 ÷ 25.4 ≈ 11.81. Same density, different unit.
4. ❌ **False.** On screen px rules.
5. ✅ **True.** GIMP throws away pixels that you no longer recover. Save a copy before scaling.

### Exercise 7 — The mystery of the Linux icons

Icon themes store **several folders** (16×16, 48×48, 256×256…) and all of them have **the same ppp**. Why so many versions of the same icon?

**Solution:** Because on screen **px rules, not ppp**. The system chooses the size it needs in each place: 48×48 for small lists, 256×256 for large icon views. That way it always looks sharp, neither blurry nor pixelated.

### Exercise 8 — See pixelation with your own eyes

Take a small icon (for example one of **48 × 48 px**) and create an A4 canvas at 300 ppp (**File → New** → 21 × 29.7 cm, 300 ppp). Copy the icon into it and scale it up until it fills the sheet. Now print it… or simply look at it at 100 %.

**Solution / what you will see:** the icon looks **pixelated and blurry**. At 300 ppp, a 48 px icon only measures ≈ **0.41 cm** on paper: to fill the sheet GIMP had to "invent" pixels that did not exist. Moral: **large prints need images with many px**; ppp only decides how much paper is spread out.

## 🎯 Final summary (to remember)

- **px** = actual digital size (the LEGO bricks 🧱).
- **ppp** = print density (converts px ↔ cm/inches).
- Changing **ppp** without changing **px** → changes the "print size", **not** the image on screen or the file.
- Changing **px** (scaling) → **does** change the image, and may lose quality.
- The **zoom** of the view changes nothing: it only enlarges little squares on your screen.
- To **look at** these numbers: **Image → Image Properties**.
- To **change** the size: **Image → Scale Image…** (and you already know which number to touch at the top and which at the bottom).
- **300 ppp = 11.81 pixeles/mm = 118.1 pixeles/cm**. They are the same in a different unit.

> 🎓 **And that is it.** There are no mysterious numbers anymore: in GIMP, just like in Windows, everything is pixels… and one extra piece of data (ppp) that is only used when it is time to print.

---

## 📎 Annex · Index of tutorial images

| Image | What it shows |
| --- | --- |
| `diagrama_lego.png` | The px/LEGO analogy: same px, different print |
| `diagrama_pixeles.png` | What a pixel is (little squares) |
| `diagrama_impresion.png` | Same image, different print |
| `diagrama_misma_imagen_distinta_impresion.png` | The 3000 px at 72/150/300 ppp |
| `diagrama_zoom_vs_calidad.png` | Zoom does not change the image |
| `diagrama_escalar_ventana.png` | The "Scale Image" window translated |
| `diagrama_iconos_linux.png` | 16/48/256 px icons at actual size |
| `diagrama_ruta_windows_vs_gimp.png` | Windows → GIMP path translation |
| `diagrama_decisor.png` | Screen or paper? Decision tree |
| `01…03…png` | "File → New" windows in GIMP |
| `image2…image23…` | Real GIMP screenshots used as examples |
