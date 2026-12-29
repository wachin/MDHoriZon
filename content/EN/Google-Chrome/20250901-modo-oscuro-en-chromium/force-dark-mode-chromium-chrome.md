---
description: "Force dark mode in Chromium or Chrome on Debian 12, Ubuntu, Linux Mint and other distributions: auto dark mode for websites and a dark theme."
tags:
  - chromium
  - google chrome
  - dark mode
  - debian
  - ubuntu
alternate: ES/Google Chrome/20250901-modo-oscuro-en-chromium/forzar-dark-theme
---
# How to Force Dark Mode (Dark Theme) in Chromium or Chrome on Debian 12 and Other Distributions such as Ubuntu, Linux Mint, etc

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/09/como-forzar-el-modo-oscuro-en-chromium-chrome.html

---

Have you ever wondered why Chromium does not automatically follow your system's dark theme on Debian 12, Ubuntu or other Linux distributions even though you have dark theme configured at system level? Firefox does, but Chromium or Chrome sometimes need an additional configuration. In this guide I will show you how to fix it easily.

**Update 2026.-** I tell you that I have found an extension for several web browsers that makes all this easier; here it is:

<https://mybrowseraddon.com/dark-mode.html>

![](images/image_001.webp)

well, with this you just press a button, the pages reload, and that's it

I leave the following for reference:

## Why use dark mode?

Before starting, it is important to highlight that dark mode is not just an aesthetic matter. Many users report that:

  * It reduces eye strain, especially when working in low-light environments
  * It reduces energy consumption on devices with OLED screens
  * It can help improve concentration by reducing excessive contrast

## Solution for dark mode in Chromium

### Step 1: Enable dark mode for web content

  1. Open Chromium and in the address bar type:

         chrome://flags

  2. Look for the option "Auto Dark Mode for Web Contents"  

![](images/image_002.webp)

  3. Change the value of **"Default"** to "Enabled"  
  4. Restart the browser when it asks you to

### Step 2: Enable dark mode for the interface

Although the previous step applies dark mode to web pages, the browser interface (tabs, address bar, etc.) might remain in light mode. To fix it:

  1. Click on the three vertical dots in the upper right corner  

![](images/image_003.webp)

  2. Select **"Settings"**
  3. Look for the **"Appearance"** option in the side menu
  4. Under **"Theme"**, select "Dark"  

![](images/image_004.webp)

## This solution applies to:

  * Debian 12 (Bookworm)
  * Ubuntu 22.04 LTS and later
  * Linux Mint 21 and later
  * Other Debian/Ubuntu-based distributions
  * Other Linux distributions with Chromium

## Conclusion

Configuring dark mode in Chromium is simple once you know the right steps. With this configuration, you will not only improve your visual experience but also be able to work more comfortably during long sessions in front of the screen.

**Note:**  _This tutorial was tested on Debian 12 with Chromium version 125. The options may vary slightly depending on the browser version. God bless you_
