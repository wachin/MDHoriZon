---
description: "If you use more than one keyboard layout in Linux, surely you have needed to constantly switch between Spanish, English or other…"
tags:
  - debian
  - mx-linux
  - linux
  - fluxbox
alternate: ES/Teclado/20260614.1-GXKB-Un-sencillo-indicador-de-teclado-para-MX-Linux-23/gxkb-selector-de-teclado
---
# GXKB: A simple keyboard indicator for MX Linux 23

![](images/Portada.webp)

If you use more than one keyboard layout in Linux, surely you have needed to constantly switch between Spanish, English or other languages. Although many desktop environments include tools for this, there is a small utility available in the MX Linux 23 repositories called **GXKB**, which stands out for being lightweight, simple and compatible with practically any window manager.

## What is GXKB?

According to the repository description:

> GXKB is a small indicator for X11 that lets you quickly switch between different keyboard layouts. It shows a flag corresponding to the country of the active keyboard layout in the notification area.

It is written in the **C** language using the **GTK+** library, so it does not depend on GNOME components and consumes very few system resources.

This makes it an excellent option for users of:

* Fluxbox
* Openbox
* IceWM
* JWM
* XFCE
* LXDE
* Other lightweight window managers

## Installation

On MX Linux 23 it can be installed from Synaptic or through the terminal:

```bash
sudo apt install gxkb
```

Once installed, it can be run from the applications menu or from a terminal:

```bash
gxkb
```

## Previous keyboard configuration

GXKB does not configure the keyboard layouts by itself. First you must have several layouts defined on your system.

For example:

```bash
setxkbmap -layout "es,us"
```

This configures the keyboards:

* Spanish
* English (United States)

After running GXKB, you will be able to switch between them with a click.

## How it works

When GXKB is running, a small icon appears in the system tray.

In the following screenshot we can see two configured layouts:

* 🇪🇸 Spanish
* 🇺🇸 English (United States)

and the active layout appears highlighted.

![GXKB showing Spanish and English](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-placeholder/s320/gxkb.png)

In my case I use it to quickly switch between:

* Spanish (Latin American)
* English (US)

without needing to open system settings.

## Advantages of GXKB

### Very lightweight

It consumes very little RAM and practically no CPU.

### Desktop-independent

It works even in minimal environments where there are no built-in keyboard indicators.

### Simple to use

It does not require complicated configurations or heavy dependencies.

### Immediate visual indicator

The flag lets you quickly identify which layout is active.

## Autostart

If you want GXKB to start when your session starts, you can add it to the startup programs.

For example, in Fluxbox you can add:

```bash
gxkb &
```

to the file:

```text
~/.fluxbox/startup
```

In other desktops it can be added through the corresponding startup applications manager.

## My experience

On modest computers and lightweight window managers, GXKB is a very practical solution. It is especially useful when working frequently in Spanish and English, since it lets you see at a glance which layout is active and switch it quickly with a click.

Although more modern alternatives exist, few are as lightweight and simple as GXKB.

## References

### GXKB

```text
https://packages.debian.org/search?keywords=gxkb
```

### MX Linux

```text
https://mxlinux.org/
```

### X Keyboard Extension (XKB)

```text
https://www.x.org/releases/current/doc/xorg-docs/input/XKB-Config.html
```
