---
description: "When we install MX Linux or antiX, it is common for some programs not to include by default:"
tags:
  - languages
  - dictionaries
  - mx-linux
  - antix
alternate: ES/Varios/20200806-Diccionarios-de-programas-en-MX-Linux/MX-antiX-idiomas-ES
---
# Install dictionaries and languages on MX Linux 23 and antiX 23 for Spanish | Step-by-step guide

![](images/Portada.webp)

When we install **MX Linux** or **antiX**, it is common for some programs not to include by default:

* Full Spanish translation
* Spell-checking dictionary
* Synonyms

This happens because these distributions are **lightweight** and do not install all language packages automatically.

👉 The solution is to manually install the localization (*l10n*) packages.

---

## Quick installation (recommended)

For most users, you can install all the essentials with a single command, for:

- LibreOffice
- Firefox
- VLC

```bash
sudo apt-get install libreoffice-l10n-es firefox-l10n-xpi-es-es vlc-l10n hunspell-es mythes-es
```
Restart if you had LibreOffice and VLC open and they will already be in Spanish

The same with the Firefox Browser

Then, open the Browser and go to:

**Edit > Settings**

by default it is in English:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg4hXTYali2MzzLdAqlRsH60i2OdxPyp3ksv-lmqWQ-Mb8QrDK7B4-i9AEM0qHQY2j6y2dcLco0VK9BJddH56RMHgtlPPWY-x_XFlDhLweQfxNKWVdk829oAMXyg-epNsJFv-qZRIq5MKABTcv1sE_ksiyNw9pztn9i7jneZxPPbpX2CsLX_0cMURxeInw/s16000/Seleccionar%20el%20lenguage%20en%20espa%C3%B1ol%20para%20Firefox.png)

and check in:

**Language**

select:

**Español** (Spanish)

For dictionaries, for example in Spanish or another language, see:

**Firefox, Firefox-ESR Interface Languages & Spell Checkers**  
[https://facilitarelsoftwarelibre.blogspot.com/2020/06/usar-varios-correctores-ortograficos-en-firefox.html](https://facilitarelsoftwarelibre.blogspot.com/2020/06/usar-varios-correctores-ortograficos-en-firefox.html)  

# Tip 

After installing the packages or the ones below:

1. Restart the applications  
2. Check the language in the settings of each program  
3. In LibreOffice:  

   * Tools → Options → Language Settings → Languages  
   
![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgrRHBwd4fOxk5LEEI2WggdfRxqvs5x8aF11nIwYxoXZro0qQy2i10TC6ir77jnXeduDRoVjXxGNBkKOmUrycHX4KUf7Yu-Ys04bX5O8Ws4htmZYe3w5BLFoyzgJrBMuW8FNcNS6nF79dOrXtmDC8tEN45sqiWGRjISAhQZb7Xoe_3KUvvaD4KbemXGHME/s829/Configuración%20de%20los%20idiomas%20en%20LibreOffice.png)

---

## Special case: Firefox ESR

If you use Firefox ESR the Spanish language package is:

```bash
sudo apt-get install firefox-esr-l10n-es-es
```

---

## 📦 Most important language packages, by package
The following are all the packages already seen and also one more:


### LibreOffice

#### 📦 `libreoffice-l10n-es`

Spanish language for the LibreOffice interface

```bash
sudo apt-get install libreoffice-l10n-es
```

#### 📦 `hunspell-es`

Spanish spell checker

```bash
sudo apt-get install hunspell-es
```

**Note:** This dictionary can also be used by other programs

#### 📦 `mythes-es`

Synonym dictionary for LibreOffice

```bash
sudo apt-get install mythes-es
```

**Note:** This dictionary can also be used by other programs

---

### 🌐 Browsers

#### 📦 `firefox-l10n-xpi-es-es`

Spanish language for Firefox

```bash
sudo apt-get install firefox-l10n-xpi-es-es
```

#### 📦 `firefox-esr-l10n-es-es`

Spanish language for Firefox ESR

```bash
sudo apt-get install firefox-esr-l10n-es-es
```

#### 📦 `chromium-l10n`

Spanish language for the Chromium Web Browser

```bash
sudo apt-get install chromium-l10n
```

---

### 🎵 Multimedia

#### 📦 `vlc-l10n`

Spanish language for VLC

```bash
sudo apt-get install vlc-l10n
```

#### 📦 `smplayer-l10n`

Spanish language for SMPlayer

```bash
sudo apt-get install smplayer-l10n
```

---

#### 📦 `qttranslations5-l10n`

Translations for Qt5 applications

```bash
sudo apt-get install qttranslations5-l10n
```

#### 📦 `calligra-l10n-es`

Languages for the Calligra suite

```bash
sudo apt-get install calligra-l10n-es
```

#### 📦 `qterminal-l10n`

Language for QTerminal

```bash
sudo apt-get install qterminal-l10n
```

---

### Internet and others

#### 📦 `thunderbird-l10n-es-es`

Spanish language for Thunderbird

```bash
sudo apt-get install thunderbird-l10n-es-es
```

#### 📦 `aegisub-l10n`

Language for Aegisub (subtitle editor)

```bash
sudo apt-get install aegisub-l10n
```

---

### Design

#### 📦 `aspell-es`

Spanish spell checker (used by programs like Inkscape)

```bash
sudo apt-get install aspell-es
```

---

## How to find more language packages


### From Synaptic
You can search for language packages in Synaptic by searching for the word:

l10n

**Note:** That "l" is the letter L followed by the number ten and then the letter N.


### From the terminal

You can search for language packages with:

```bash
apt search l10n
```

💡 Tip:
Search by combining the program name with `l10n`, for example:

* `vlc-l10n`
* `chromium-l10n`

---

## ⚠️ Why does this happen?

MX Linux and antiX prioritize:

* ⚡ Lightness
* 💾 Low space consumption
* 🧩 Modular installation

That is why many language packages **do not come installed by default** (on other Operating Systems all languages are installed but the ISO is larger)

---

God bless you

---
