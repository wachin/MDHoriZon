---
description: "In this post you will find everything needed for LibreOffice to work properly on Linux."
tags:
  - debian
  - mx-linux
  - linux
  - apt
alternate: ES/LibreOffice/20200718-Diccionario-ES-LibreOffice/20260829-Dict-corrección-orto-iconos-reglas-division-palabras/LibreOffice-Master-Tuto
---
# Install Spanish spelling dictionary, thesaurus, icon themes, and hyphenation rules for LibreOffice on Linux

In this post you will find everything needed for LibreOffice to work properly on Linux. You may wonder why all of this is not installed out of the box, but it happens that it is not, because it would take up a lot of space on the operating system ISO and they have not made a tool that automatically checks, depending on the region, the packages needed for the installed language. Until they do, read this tutorial

## This tutorial has been tested on:

- MX Linux 23, 21  
- Debian 12 and derivatives, for example Debian 12 LXQT, etc., etc.

## Important: Update the packages

If you do not do this and you have left a computer without updating for a long time, when you run these or other commands it is possible that they will not work because the packages are not compatible. Enter in the terminal:

```bash
sudo apt update
```

then:

```bash
sudo apt upgrade 
```

## Quick installation

If you want all the Spanish language packages quickly, enter:

**Dictionaries:**

```bash
sudo apt-get install libreoffice libreoffice-l10n-es hunspell-es mythes-es hyphen-es
```

**Icon themes:**

```bash
sudo apt install libreoffice-style-breeze \
libreoffice-style-elementary \
libreoffice-style-karasa-jaga \
libreoffice-style-sifr \
libreoffice-style-sukapura
```

**Note:** At some point the name of a package may change; in that case check the names in Synaptic. Also, more packages may be added at some point.

**Restart** LibreOffice (close it and open it again)

---

## Fonts for Linux

Well, what is the point of having everything installed if we do not have the necessary fonts? I think most people will have to install the Windows fonts, fonts downloaded from the Internet, or fonts created for free users who do not want to use Windows fonts (alternatives to them); please check this section of my blog:

[https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes%20para%20Linux](https://facilitarelsoftwarelibre.blogspot.com/search/label/Fuentes%20para%20Linux)

---

# Install spelling dictionary

On antiX, MX Linux and Debian, LibreOffice's spelling dictionary may not be installed by default; these are the steps to install it

**Note:** I have read that LibreOffice can use hunspell and myspell

## For Hunspell

This is the most widely used one currently. Search in Synaptic (if you do not have it installed, install it) for a Hunspell dictionary, for example Spanish:

```
hunspell-es
```

you can also install it directly from the terminal:

```bash
sudo apt install libreoffice hunspell-es
```

By the way, make sure the main **libreoffice** package is installed (that is why I put it there)

install it:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgC2nNDNsIVtSxzY8DBd4kgNy6y4-aFnKaS4UDMO__3r8obo8RJWXA2D8G9OGN0zIJpmOapKIGYzuoNxD_165cFf-hw7V5W6TrLwTDefEaJ4a2U_-ookU5xHNGfeeaBa4uMFGtodyoOsc6KfgVXfwZ5HRtgM-ZTXx7yCnVuv_rPb82aTJEA2oZRhP-W8P4/s16000/20250509-0012%20busca%20un%20diccionario%20Hunspell%20ejemplo%20espa%C3%B1ol%20en%20Synaptic.png)

There are others there:

### List of common language packages for Hunspell on Linux:

- **hunspell-es** (Spanish)
- **hunspell-en-us** (US English)
- **hunspell-en-gb** (British English)
- **hunspell-fr** (French)
- **hunspell-de-de** (German)
- **hunspell-it** (Italian)
- **hunspell-pt-pt** (Portuguese from Portugal)
- **hunspell-pt-br** (Brazilian Portuguese)
- **hunspell-ru** (Russian)
- **hunspell-nl** (Dutch)
- **hunspell-pl** (Polish)
- **hunspell-sv** (Swedish)
- **hunspell-da** (Danish)
- **hunspell-ca** (Catalan)
- **hunspell-eu** (Basque)
- **hunspell-gl** (Galician)

if you need another one you can install more by searching there.

---

## The old Myspell

If for some reason you would like to use the old myspell, you can use it; enter in the terminal for Spanish:

```bash
sudo apt-get install myspell-es
```

close LibreOffice if you had it open and open it again and there it works:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhkERCQZdnqAuFOzPbjc-fXp59QXL_cIkeWGIViyffQJMEDkq7GVZjweuqqDAB0YFYj03D_Pe5PwZIh_IT8MFIdxJa6P-o__hcft1sf3iXRkf2YuQ6hlA6hd8B9ZHAaGVbUDKcUrXb4wFU/s16000/20200817-080330.png)

a list of the available words will be shown:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDS5anmHDZIzudWD-Fv3oOIpNSTaBspko80fHuhhRKNe3ElWJdUgwCO64ajOCwXLJ5YwQ8r8q4wrMnoz9I_VrrXkPhr4i6opjSvnY_FRj40MHQUrLQLSkC4BQ2zfYQ6Hukbs_j3wiDFaM/s16000/20200817-080439.png)

---

## Install spelling dictionary for other languages

In Synaptic you can search for the dictionaries:

### List of MySpell dictionaries

* **myspell-sq** → Albanian (Albanian dictionary)
* **myspell-he** → Hebrew (Hebrew dictionary)
* **myspell-uk** → Ukrainian (Ukrainian dictionary)
* **myspell-fa** → Persian/Farsi (Persian dictionary)
* **myspell-cs** → Czech (Czech dictionary)
* **myspell-en-au** → Australian English (English Australian dictionary)
* **myspell-et** → Estonian (Estonian dictionary)
* **myspell-gv** → Manx Gaelic (Manx Gaelic dictionary)
* **myspell-hu** → Hungarian (Hungarian dictionary)
* **myspell-hy** → Armenian (Armenian dictionary)
* **myspell-nb** → Norwegian Bokmål (Norwegian Bokmål dictionary)
* **myspell-nn** → Norwegian Nynorsk (Norwegian Nynorsk dictionary)
* **myspell-sk** → Slovak (Slovak dictionary)
* **myspell-gd** → Scottish Gaelic (Scots Gaelic dictionary)
* **myspell-el-gr** → Greek (Greek dictionary)
* **myspell-de-de-1901** → Traditional German (Traditional German dictionary)
* **myspell-fr** → French (Hydro-Québec version)
* **myspell-fr-gut** → French (GUTenberg version)
* **myspell-da** → Danish (Comprehensive Danish Dictionary - DSDO)
* **myspell-eo** → Esperanto (Esperanto dictionary)
* **myspell-es** → Spanish (Spanish dictionary)
* **myspell-fo** → Faroese (Faroese dictionary)
* **myspell-tl** → Tagalog (Filipino dictionary)

### Transitional packages (obsolete or migrated to Hunspell)

* **myspell-bg** → Bulgarian (transitional package)
* **myspell-lv** → Latvian (transitional package)
* **myspell-ru** → Russian (transitional package)
* **myspell-pt-br** → Brazilian Portuguese (transition to Hunspell)
* **myspell-pt-pt** → Portuguese from Portugal (transition to Hunspell)
* **myspell-pt** → Portuguese (for Hunspell)
* **myspell-sv-se** → Swedish (dummy)
* **myspell-hr** → Croatian (dummy)
* **myspell-pl** → Polish (dummy)
* **myspell-ga** → Irish

### Important notes

* Some MySpell dictionaries are **obsolete** in Debian 12 and have been replaced by Hunspell.

**REFERENCES:**

**Spelling and grammar checking in LibreOffice**  
[https://libreoffice.cubava.cu/instalar-corrector-ortografico-y-gramatical-en-libreoffice/](https://libreoffice.cubava.cu/instalar-corrector-ortografico-y-gramatical-en-libreoffice/)  

**Install Libreoffice language pack on Debian**  
[https://unix.stackexchange.com/questions/754026/install-libreoffice-language-pack-on-debian](https://unix.stackexchange.com/questions/754026/install-libreoffice-language-pack-on-debian)  

---

# Back up the Hunspell dictionary

If you want to know how to back up this dictionary and how to add or remove words from the Hunspell dictionary, see my next post:

**Back up the Spelling Dictionary and remove or add words**  
[https://facilitarelsoftwarelibre.blogspot.com/2024/08/respaldar-diccionarios-de-correccion-ortografica-en-linux-de-editores-de-texto.html](https://facilitarelsoftwarelibre.blogspot.com/2024/08/respaldar-diccionarios-de-correccion-ortografica-en-linux-de-editores-de-texto.html)  

---

# How to install the Spanish thesaurus

## INSTALLATION

```bash
sudo apt-get instal mythes-es
```

if LibreOffice was open, close it and open it again

![LibreOffice Thesaurus](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg80zr4Eg4QOa28j6f1ySTaQcS4sA-1vcvTwgfobSQdk6mTHTdibZ80_tbvQPCw70hdiCLbc3JWNqFu1rSWW07i9B9hXh_-49-FgqiuHMt0L70bU102pP-cJV9nCaCdMNKM00BzDHFbku4/s16000/%25C3%2581rea+de+trabajo+1_054.png)

### How to use the thesaurus

* Select a word (e.g. "casa" or the word "grande") and do the following:

  * Tools > Thesaurus
  * or Ctrl + F7 (but on certain keyboards this keyboard shortcut may not work)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjOf1hnILyMNmYBwXmB6J7Zu_ikzWGiRTtGEQEwye4y9wQVmzA96rZoSSxdd3A9tskvenfvAj3C6tc7jIA_oez46VhbdPXk4HjZVgWC61KgwxL4G8nqHYWF-o2UwITIP635-zbZJxD4wE-mBwzkIxkkY2o_XLuPKncgYnYUjihq7nTAGDArSOCdBJ07iT8/s745/Herramienta%20de%20sinónimos.png)

and as you will see, several words with a similar meaning appear.

---

## Install thesauri for other languages

Search in Synaptic:

**mythes**

![Mythes Synaptic](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBzoXE8gllAlXyHPSN_o8h3mDv1dEEhXwSqS30tN-eKN5UtHuBtQnmhgZtA1tvKHvG9BAgMm6HS2S-U8PkTlfptJZZMX7PHbgYdzm-Wq6bjIbulVDbnEFaXL6UjLE47OJxBSXX0arspek/s16000/20211110-090446+mythes.png)

### Complete list of available thesauri

* mythes-ar → Arabic
* mythes-bg → Bulgarian
* mythes-ca → Catalan
* mythes-cs → Czech
* mythes-da → Danish
* mythes-de → German
* mythes-de-ch → Swiss German
* mythes-en-au → Australian English
* mythes-en-us → US English
* mythes-es → Spanish
* mythes-fr → French
* mythes-gl → Galician
* mythes-gug → Guaraní
* mythes-hu → Hungarian
* mythes-id → Indonesian
* mythes-is → Icelandic
* mythes-it → Italian
* mythes-lv → Latvian
* mythes-ne → Nepali
* mythes-no → Norwegian
* mythes-pl → Polish
* mythes-pt-pt → Portuguese
* mythes-ro → Romanian
* mythes-ru → Russian
* mythes-sk → Slovak
* mythes-sl → Slovenian
* mythes-sv → Swedish
* mythes-uk → Ukrainian

### Additional recommendations

There may be an extension related to a thesaurus you want to check. Search from extensions:
   [https://extensions.libreoffice.org/](https://extensions.libreoffice.org/)

### REFERENCE

Thesaurus
[https://help.libreoffice.org/Writer/Thesaurus/es](https://help.libreoffice.org/Writer/Thesaurus/es)

---

# Install icon styles

```bash
sudo apt update && sudo apt upgrade
```

```bash
sudo apt install libreoffice-style-breeze \
libreoffice-style-elementary \
libreoffice-style-karasa-jaga \
libreoffice-style-sifr \
libreoffice-style-sukapura
```

**Note:** At some point the name of a package may change; in that case check the names in Synaptic. Also, more packages may be added at some point.

Path:

**Tools → Options → View → Icon Theme**

![Icon theme](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcy41LGg_vz9pedHCVTfRxtQWJTPpYuM95j1aD19xJFg1yWJXgOOVSovJNxKqC6nyOW3TovhqX5CmaCILmKyV0RnNbhqkMoOPjvGRWjYcJ_QuGE-OTIlhB9maHED4C6SYo-4d6sePLfysAyt2YouSxlX3BaMF70lZcib_8giSpJ27EGAPShP3S7bBwIBE/s16000/20250725-000245%20elige%20otro%20tema%20de%20iconos.png)

and there try the ones you want, for example Elementary:

![Other themes](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrAzCkHaA4qPivefUCgRCQbru0eg5pWi-tVFkZE7xDuz578EkumKXvnAT2_2n7lzkdUinlTbEz8AzUgX_7V-hUN-KZ6zW6SAFB4yi_dUfFVqKiyuAYIOxYrdO0sLwciYKK9jA70QZ_ABZU423zJKsS5CRyb75dayKlmmMmBXIofwQawQaaHxvr76G6s60/s16000/20250725-000509%20podr%C3%A1s%20elegir%20otros%20temas%20de%20iconos.png)

---


# Install hyphenation rules

```bash
sudo apt-get install hyphen-es
```

**Note:** In Synaptic there are also packages for other languages

* **Windows/macOS:**
  It is possible that the hyphenation files come included with the language dictionary extension being used.
  If they are missing, check **Tools > Extensions**.

This package contains the Spanish word hyphenation patterns. You can use these patterns with programs that use libhyphen, such as LibreOffice.

## What does `hyphen-es` do in practice?

The `hyphen-es` package installs **Spanish syllable division patterns**. These patterns are used by programs that use **libhyphen** (such as LibreOffice) to:

👉 **Hyphenate words correctly when they reach the end of a line**

---

## Simple example (without and with hyphen-es)

Suppose you write in LibreOffice:

```
Fomentar el crecimiento a través de la educación formal, aprovechando el 
contexto socio-cultural ecuatoriano.
```

If the text reaches the edge, with `hyphen-es` this can happen:

```
Fomentar el crecimiento a través de la educación formal, aprove-
chando el contexto socio-cultural ecuatoriano.
```

With `hyphen-es` installed, LibreOffice hyphenates the text correctly:

✔ Hyphenates according to real Spanish rules  
✔ Maintains a professional look  
✔ Improves readability in paragraphs that have very long words in which, when justification was applied, the letters looked forced and stretched  

## Real example in documents

### 1. Books or manuals

If you are writing a book or PDF:

* Without hyphen → weird spaces and ugly gaps
* With hyphen → clean editorial-style justified text

👉 Example:

**Without hyphen:**

```
para el procesamiento        de        alimentos
```

**With hyphen:**

```
para el procesa-
miento de alimentos
```

### 2. Articles exported to PDF

* If you export to PDF from LibreOffice
* Or make documents for printing

👉 They look much more professional with correct hyphenation

---

### 3. Justified documents

When you use **justified alignment**:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgopTzD3lhoMy-6iDfcDfaknFpRPVyBGnnNjUZOUN5izI2D7JAD_IZTv7Md9YiH37OK2rX6STgMTbFGg8RzrxUYPeu55F8NApQc9xW7nzePk5wiK0Kc7gwz8D3HK8QQfWeeLGn0wvA2iH6ps7W-XNA23O6zcIIBnJm4N7AL2ePHDwovO7fhJs1AOW__L-8/s667/Herramienta%20Justificado.png)

👉 Without hyphen:

* huge spaces between words 😖

👉 With hyphen:

* uniform text like a magazine 👍

### 4. Other programs that use it

Besides LibreOffice, it can also be useful in:

* advanced text editors  
* PDF generators  
* some browsers or apps with typographic rendering  

---

## When will you NOT notice it?

If:

* You write short text  
* You do not use justification  
* You only make simple notes  

👉 you will barely see a difference 

## How to use Spanish hyphenation in LibreOffice

To use Spanish hyphenation in LibreOffice with the `hyphen-es` rules, enable automatic hyphenation in **Paragraph Styles** or **Paragraph Properties** under the **Text Flow** tab. For immediate, manual control of hyphenation, use the **Tools > Language > Hyphenation** menu.

### Enable automatic hyphenation

* **For a specific paragraph:**

  1. Select a paragraph and right-click.
  2. Select **Paragraph > Paragraph...**.

  
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiaYS-fXDfUA-TneGjILarISlDYZZShgHHVawquDbn0KdCMk1Iyxxs0Fu9A7KR_lw7juI4y3pTTk-AtdDEL0ajA8xTbhQCgPxTwyWL5yiiigCHvTv3Po75DEAnTELp-z3s_VjcCoBvVFzCbW2pwJ-jwCkGDzBp8X13WlwWfx5w-SCniio2ytwJb3oGCIes/s823/Selecciona%20Parrafo%20-%20Parrafo....png)

  3. Go to the **Text Flow** tab and under **Hyphenation**
  4. Check the **Automatically** option  
  5. Click **OK** at the bottom right
  
  ![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjmqoP1KSFe3A-hZxWV1pXrJV6Quyk_TdgzPXmLZCeZ_4n37mjl5sQh-zMZIYdwlecky_kTJ0iJLvDlLd0TzTtKP3TOeLw8XsZGqARMelNUVY7cE5-pxTR9s7h9CMVZ4K_v69DHp7r399rXrrNCs6bcN-AKk-KBmQJmm7mHZg-C2dspQBdCGpZRdrNMwJA/s809/Pestaña%20Flujo%20de%20texto%20-%20Corte%20de%20palabras.png)
  
>Image "**Text Flow Tab**"

* **For the whole document:**

  1. Press `F11` or `Ctrl + Alt + 2` to open the styles menu.
  2. Right-click on **Default Paragraph Style** (or the main style).
  3. Select **Modify**:
  
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEisZ7WLMpG1Rw49yq4UzZLiitU4uC2f1B6awrsteuZyFWpPfK-tXVUdHvbWgmMWzyLN1Fxmpw4f3rkfEed6fogJN3c9kGoKHIk6n-t7sppiFD4jv5sj-gev6Kjswo021hmMlnjkoVnLf9OWiXnMaP7yuRok1lev6rvHG7HhZm1uTPUTP4yxRM3Tew132cY/s612/Modificar%20-%20Estilo%20de%20parrafo%20predeterminado.png)

  4. Go to the **Text Flow** tab and under **Hyphenation**
  5. Check the **Automatically** option 
  6. Click **OK** at the bottom right
  

### FULL EXPLANATION: “TEXT FLOW → HYPHENATION”

This is the explanation of the options in the Image "**Text Flow Tab**"

### 1. Hyphenation

#### ⛔ Do not hyphenate words in CAPS

✔ Prevents words written entirely in uppercase from being hyphenated

👉 Example:

```
ECUADOR → no se divide
```

📌 Useful for:

* Titles
* Acronyms (UN, PDF, HTML)

---

#### ⛔ Do not hyphenate the last word

✔ Prevents the last word of a paragraph from being split

📌 Improves the final look of the paragraph

---

#### 2. HYPHENATION PARAMETERS

These controls fine-tune how a word is hyphenated:

---

### Characters at end of line

✔ Minimum number of letters that must remain **before the hyphen**

👉 Example (value 2):

```
co-mida ✔
c-omida ❌
```

---

### Characters at beginning of line

✔ Minimum number of letters that must remain **after the hyphen**

👉 Example:

```
co-mida ✔
comi-da ✔
com-id ❌
```

---

### Maximum consecutive hyphens

✔ How many consecutive lines may end with a hyphen

📌 Avoid this:

```
proce-
sa-
mien-
to-
```

👉 If you set:

* `0` → no limit
* `2` → maximum 2 consecutive hyphenated lines

---

### Minimum word length in characters

✔ Only hyphenates words that have a certain minimum length

👉 Example:

* Value 5 → short words are not hyphenated

---

### Hyphenation zone

✔ Space near the margin where LibreOffice decides to hyphenate

* 0.00 cm → hyphenates at any possible point
* Higher value → fewer hyphenations

> It is an advanced option (normally left at 0)

---

## 3. PARAGRAPH OPTIONS

### ⛔ Do not split paragraph

✔ Keeps the entire paragraph on a single page

📌 Useful for:

* quotations
* important blocks

### Keep with next paragraph

✔ Prevents a paragraph from being separated from the next one

📌 Useful in:

* headings + content
* lists

---

## 4. TYPOGRAPHIC CONTROL

---

### 🟢 Orphan control

✔ Controls single lines at the end of a page

👉 Orphan = first line alone at the end

- Example (bad):

```
[texto]
[texto]
[texto]
Primera línea del párrafo ↓ (huérfana)
--- salto de página ---
resto del párrafo
```

✔ Solution: require at least X lines

---

### 🟢 Widow control

✔ Controls single lines at the beginning of a page

👉 Widow = last line alone at the top

- Example (bad):

```
--- salto de página ---
última línea del párrafo (viuda)
```

Common values:

* 2 lines (as in your screenshot) → professional standard



### **3. Manual hyphenation**

Select a paragraph and use the menu **Tools > Language > Hyphenation...**:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhe8gQadahU75dBBenCs51af-LsAQlvUoTf-awTBV73XjwiUDym5wJwENucASwwPzQvpyejZTwMlWpte7CKSq7rT0NzOYri5-vYThDISmhE31wPbNQMDrrkM79irFdvkSIuG2yp2EDWZzgIQt81gW_KWcYIyTrDCeipoVC9WRFLTL0Sha70GRJa5v8omBg/s798/Herramientas%20-%20Idioma%20-%20Corte%20de%20palabras.png)

A window will appear:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgf0nNnkrKexpj4T8k0ldVay7BthFoiMlPqoXqkQuBSwJeerLV08nYm0WRY4E3nl2z1Q2pkrikdAtuteectgE9KKIq3C8QeWWipiNq5sU2ptN40uFy4beg9xmfWu3BdjJtc-43Esdv9tpnvJRovW06FgFytRdiq9H9S9Pg06UeGlA0ccX7_c_jMtQg78ts/s802/Ventana%20Corte%20de%20palabras.png)

there are two buttons: **Hyphenate** and **Hyphenate All**; the first one hyphenates the words one by one that are calculated to be at the right edge and need to be hyphenated, and the other one does all of them at once only on the words where it is required

**Note:** there may be more ways to use this tool.

---

God bless you

---

## References

**Using Hyphenation**  
[https://help.libreoffice.org/latest/en-GB/text/swriter/guide/using_hyphen.html](https://help.libreoffice.org/latest/en-GB/text/swriter/guide/using_hyphen.html)

**Using Hyphenation**  
[https://help.libreoffice.org/latest/en-GB/text/swriter/guide/using_hyphen.html](https://help.libreoffice.org/latest/en-GB/text/swriter/guide/using_hyphen.html)

**LibreOffice Bookshelf | libreOffice is a freely-available, full-featured office suite. It runs on Windows, Linux, and macOS computers**  
[https://books.libreoffice.org/en/](https://books.libreoffice.org/en/)
