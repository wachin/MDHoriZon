---
description: "How to make Dolphin ask again whether you want to run an .sh script on double-click, restoring the Always ask option."
tags:
  - dolphin
  - debian 12
  - scripts
  - bash
  - executable files
alternate: ES/Dolphin/20240801-dolphin-ejecutar-script-bash/recuperar-opcion
---
# How to restore Dolphin's option that asked whether to run a bash .sh script

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-devolver-la-opcion-de-dophin-que-pregunta-por-ejecutar-script.html

---

When I double-clicked a script, for example "Login Manager.sh", a window appeared asking whether I wanted to run the script and I clicked yes, but I set that window to "do not ask again" and that window no longer appears; well, I want it to appear again

To make Dolphin (version 22.12 on Debian 12) ask you again whether you want to run a script when you double-click it, you can reset that setting from Dolphin's preferences. Here is how to do it:

  * Open **Dolphin**.
  * Access the preferences: go to **Settings > Configure Dolphin....**
  * Select the "**General** " tab in the configuration window.
  * Find the "**Confirmations** " section, and there in "**Open executable file** " open the small window and select: "**Always ask** "

![](images/image_001.webp)
