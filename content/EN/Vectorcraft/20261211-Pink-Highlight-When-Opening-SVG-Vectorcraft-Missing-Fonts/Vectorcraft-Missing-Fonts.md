---
description: "When we open an SVG file in Vectorcraft and notice that many words appear highlighted with a pink background:"
tags:
  - vectorcraft
  - graphic design
  - fonts
alternate: ES/vectorcraft/20261211-Resaltado-rosado-texto-al-abrir-SVG-Vectorcraft-x-falta-de-fuentes-originales/vectorcraft-falta-de-fuentes-orig
---
# How to Fix Pink Text Highlighting When Opening SVG Files in Vectorcraft Due to Missing Fonts

When we open an SVG file in Vectorcraft and notice that many words appear highlighted with a pink background:

![](images/01-Texto-resaltado-en-colo-rosado-en-vector-k-no-tiene-sus-fuentes-originales.webp)

it may seem that the document has some design problem, that the texts have a background color applied, or that the SVG file is damaged.

However, this behavior has a much simpler explanation: **Vectorcraft is indicating that some of the fonts used in the document are not installed on our operating system.**

In this article we will explain why this happens, how to disable the pink highlighting, how to identify the names of the missing fonts, and how to install the original fonts to restore the document's appearance.

## 1. Why does the pink highlighting appear?

SVG files can contain editable text that uses different font families. For example, a document may use:

- Arial
- Roboto
- Montserrat
- Open Sans
- Lato
- Ubuntu

When someone creates an SVG file on a computer, they use the fonts installed on that operating system. Later, if they share the file with another person, that person may not have those same fonts installed.

When opening the document, Vectorcraft detects that it cannot find one of the original fonts and uses a substitute font to display the text.

To report this situation, Vectorcraft includes a feature called **Highlight Substituted Fonts**.

This feature places a pink background behind text that is being rendered with a substitute font.

It is important to understand that this highlight is only a visual indication from Vectorcraft. It does not modify the content of the SVG file, does not change the original text color, and does not appear when exporting the document to PNG either.

## 2. How do I remove the pink highlighting?

If we only want to stop seeing the pink highlighting while working with our documents, we can disable this feature.

The steps are as follows:

1. Open Vectorcraft.
2. Go to **Edit → Preferences**.
3. Find the **Type** section.
4. Locate the **Highlight Substituted Fonts** option.
5. Disable this option.

![](images/02-vetorcraft-Preferencias_Texto_Resaltar-fuentes-sustitutivas.webp)

Once disabled, the pink background will disappear from text that uses substitute fonts.

Keep in mind that this does not solve the absence of the original fonts. It simply hides the visual indicator. The text will continue to use alternative fonts and therefore may look different from the original design.

## 3. How do I find out the names of the missing fonts?

This is probably the most important step, because to restore the document's original appearance we need to know which fonts we must look for and install.

Vectorcraft has a specific tool for this:

**Type → Find Font**



This tool lets you inspect the fonts used in the document and identify those that are not available on the system.

We can use it as follows:

- Open the SVG file in Vectorcraft.
- Go to the **Text** menu.
- Select **Find Font**

![](images/03-Texto-Buscar-fuente.webp)

- Examine the list of fonts used in the document:

![](images/04-la-herramienta-señala-las-fuentes-faltantes.webp)

- Identify the fonts that appear as missing or substituted.

Vectorcraft distinguishes between different situations:

- **Exact:** the font family and style are available.
- **Substitute:** the family exists, but the requested style is missing; for example, Bold is needed and only the Regular variant is installed.
- **Missing:** the font family is not installed and another one is used as a substitute.

This way we can find out the exact names of the font families we need to recover.

The tool also lets you locate texts that use a particular font and replace one font with another when necessary.

## 4. Where to look for and download the original fonts?

Once we know the names of the missing fonts, we can search for them on the Internet.

It is advisable to use well-known sites and, whenever possible, download fonts from their official pages or from the sites of their respective creators.

Some recommended sites for finding typefaces are:

- **Google Fonts:** https://fonts.google.com/
- **Font Squirrel:** https://www.fontsquirrel.com/
- **DaFont:** https://www.dafont.com/

We can also search directly on Google by typing the font name followed by the word "font".

For example:

`Montserrat font download`

or:

`Roboto font download`

An important recommendation: we must verify that the name of the downloaded family and style match those used in the document. It is not enough to download a font with a similar name.

In addition, it is worth checking the usage license of each typeface, especially if we are going to use it in commercial projects.

## 5. How do I install the downloaded fonts?

After downloading the fonts, we must install them on our operating system.

The most common formats are:

- `.ttf` (TrueType Font).
- `.otf` (OpenType Font).
- `.woff` and `.woff2` (formats used mainly on the web; not all desktop programs support them as installable fonts).

Installation procedures depend on the operating system.

**On Linux:**

We can install fonts for our user by creating the corresponding folder, if it does not already exist:

```bash
mkdir -p ~/.local/share/fonts
```

Then we copy the downloaded `.ttf` and `.otf` files into that folder.

To update the font cache:

```bash
fc-cache -f -v
```

It is also possible to install fonts for all users of the system using `/usr/local/share/fonts/`.

**On Windows:**

We can right-click the `.ttf` or `.otf` file and select Install or Install for all users.

We can also open the font file and click the Install button.

**On macOS:**

We can open the font file with the Font Book application and select Install.

## 6. Close and reopen Vectorcraft

Once the fonts are installed, it is important to close Vectorcraft completely and open it again.

This allows the program to detect the fonts available on the operating system again.

Then:

1. We open Vectorcraft again.
2. We load the SVG file.
3. We check whether the texts are now displayed with their original typeface.
4. If a missing font still appears, we check Type → Find Font again.

If we have correctly installed all the necessary fonts, the texts should recover their original typographic appearance.

## 7. What should I do if I cannot find the original font?

Sometimes a typeface may be commercial, discontinued, or hard to obtain.

In that case we have a few alternatives:

- Look for a legitimate version of the same font family.
- Ask the document's author to provide the font files.
- Look for a visually similar alternative typeface.
- Use Type → Find Font to replace the missing font with another installed one.

Keep in mind that an alternative font can change word widths, character spacing, line breaks, and the overall layout of the design.

Therefore, if we need to preserve the document's appearance exactly, the best option is to obtain and install the original font.

## 8. Recommendation for people who share SVG files

If we are going to share our SVG designs with other people, it is worth keeping in mind that the file may depend on the fonts installed on our computer.

To avoid problems, there are some good practices:

- Also share the names of the fonts used.
- Provide official links to download the typefaces, respecting their licenses.
- When the exact visual appearance must be preserved, convert a copy of the texts to paths or outlines.
- Always keep an editable version of the document before converting the texts to paths.

Converting texts to paths means their appearance does not depend on the fonts installed on the recipient's computer. However, the ability to edit those texts as regular text is lost.

## Conclusion

The pink highlighting that appears when opening certain SVG files in Vectorcraft does not mean the document is damaged or that the texts have a background color applied.

It is a visual safety feature that makes it possible to identify text using substitute fonts because the originals are not installed on the operating system.

The most appropriate solution is to identify the missing fonts with **Type → Find Font**, look for them on the Internet, download them from trusted sources, install them on our operating system, and restart Vectorcraft.

This way we can restore the document's original typographic appearance and work with our SVG files as they were designed.

**Remember!** Disabling Highlight Substituted Fonts removes the pink highlighting, but installing the original fonts is what really makes it possible to restore the design's appearance.
