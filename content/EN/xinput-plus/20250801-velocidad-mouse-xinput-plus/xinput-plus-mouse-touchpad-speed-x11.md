---
description: "How to use xinput-plus, a PyQt6 graphical interface to adjust mouse or touchpad speed in X11 window managers such as Openbox, Fluxbox or JWM."
tags:
  - xinput-plus
  - mouse
  - touchpad
  - x11
  - pyqt6
alternate: ES/xinput-plus/20250801-velocidad-mouse-xinput-plus/touchpad-en-x11
---
# 🖱️ xinput-plus Adjust the speed of your mouse or touchpad in X11 Window Manager

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2025/08/xinput-plus-ajusta-la-velocidad-de-tu-mouse-o-touchpad-en-Linux-X11-WM.html

---

# 🖱️ xinput-plus

# Adjust the speed of your mouse or touchpad (very easy!)

This program is for **Linux** and allows you to **change the pointer speed** (the mouse or touchpad cursor) graphically to use it in X11 Window Manager such as: Openbox, JWM, iceWM, Fluxbox, and other minimalist window managers or administrators that do not have a GUI program to do it, without having to write complicated commands. It is ideal if you use external keyboards that come with an **integrated touchpad keyboard**, such as the **Logitech K400**, or even for your laptop's touchpad if you feel the cursor moves very slowly.

* * *

## 🎯 What is it for?

  * ✅ Increase or decrease the speed of the mouse or touchpad.
  * ✅ Save the configuration so it is not lost when restarting.
  * ✅ Works with devices such as: 
    * Keyboards with touchpad (e.g.: Logitech K400)
    * USB mice
    * Laptop touchpads
* * *

## 🖥️ Requirements

Before using it, make sure you have the following installed on your Linux computer:

    sudo apt install xinput git libinput-tools python3-pyqt6

  1. ⚠️ This program only works on **X11**, not on Wayland.  
  2. It is only for X11 WM such as Openbox, JWM, iceWM, Fluxbox, Xubuntu, etc
  3. In 2025, for example in GNOME or KDE, before logging in you can select X11 to log in instead of Wayland.

* * *

## 🚀 How to use the program

### **1st OPTION: Download the repository**

At:

<https://github.com/wachin/xinput-plus>

click on the sort of down arrow in Code:

**< > Code ▼**

and click on:

**Download ZIP**

unzip it, and inside the folder is the file `xinput-plus.py`.

or you can clone it:

### **2nd OPTION: Clone the repository**

**1.-** Since we already have git installed, open a terminal in a folder where you keep Linux programs:

    git clone https://github.com/wachin/xinput-plus

**2.-** Give it execution permissions

You can do it with right click in the **file manager** and in the “**Permissions** ” tab check that it is marked as executable

or from the terminal with:

    chmod +x xinput-plus.py

## Running with Launcher.sh

Make sure the `Launcher.sh` script is executable, right-click it in the file manager and in the “**Permissions** ” tab make sure that “**is executable** ”

Double-click the `Launcher.sh` script and click `Run`

👉 A window will open with two controls:

![](images/image_001.webp)

## Running xinput-plus

**1.-** **Open a terminal**  
**2.-** **Go to the folder** where the `xinput-plus.py` file is, or open a terminal there from your file manager  
**3.-** **Run the program** with this command:

    python3 xinput-plus.py

and it will open.

> 💡 On some Linux you can right-click on the `xinput-plus.py` file and open with python.

* * *

## 🎛️ How to use it

  1. When you open the program.
  2. In the list on the left, **click on your device** (for example: “Logitech K400”).
  3. Use the slider to change the speed: 
     * ← Slower
     * → Faster (up to 2 times faster!)
  4. When you find the perfect speed, click on **“Save configuration”**.

✅ Done! The change is applied instantly and saved for next time. But once you have turned on the computer again and opened the program, you must click on its window, and click on the device you are going to use so that the saved changes are applied.

* * *

## 💾 Where is the configuration saved?

The program saves your settings in this file (do not delete it if you do not want to lose the configuration):

    ~/.config/libinput-gui.json

* * *

## 🤓 How does it work inside?

It uses Linux commands with `xinput` to change the device speed in real time.  
But to use it: the interface does everything for you!

* * *

## 🛠️ Do you want to improve this program?

This code is made in Python with PyQt6, perfect for students who want to learn about:

  * Graphical interfaces
  * Automation on Linux
  * Hardware control

Feel free to modify it, improve it or use it in your projects!

* * *

## 🙌 About this program

  * Created by: **Washington Indacochea Delgado**
  * License: **GNU GPL3** (free and open source)

✨ Thanks for using `xinput-plus`!

For those who love X11 and minimalist window managers. 👀💙

* * *

> 🌟 If it helped you, give it a star ⭐ on GitHub. It helps a lot! ```

God bless you
