---
description: "Run a Python script when the computer starts with Fluxbox by adding its full path to the .fluxbox/startup file."
tags:
  - fluxbox
  - python
  - startup
  - scripts
alternate: ES/Fluxbox/20241128-script-python-en-fluxbox/archivo-startup
---
# Run a Python script at Fluxbox startup in the startup file

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/09/ejecutar-script-python-al-inicio-de-fluxbox.html

---

Imagine the following environment:

#### Initial Problem

A user had created a Python script located at the path **/home/wachin/Dev-python/xsct_gui/xsct_gui.py**. When opening a terminal, they entered the directory where the script was and ran it with:

    cd /home/wachin/Dev-python/xsct_gui
    python3 xsct_gui.py

This worked perfectly. However, the user wanted this script to run automatically when starting the computer, using Fluxbox as the window manager

**Solution**

Place in Fluxbox's startup file, located at:

.fluxbox/startup

in this example, the following:

    python3 /home/wachin/Dev-python/xsct_gui/xsct_gui.py

with this it will start on the next login.

that is, you have to put the full path where the file is

Transform

success!
