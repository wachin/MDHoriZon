---
description: "I am testing some Linux distributions on a laptop:"
tags:
  - ubuntu
  - mx-linux
  - linux
  - fluxbox
alternate: ES/macOS/20251104-Tratando-de-Instalar-Linux-en-MacBook-Pro-5.5/Tratando-de-instalar-Linux-en-Mac
---
# Trying to install Linux on a MacBook Pro 5.5

![](images/Portada.webp)

I am testing some Linux distributions on a laptop: 

---

## MacBook Pro LAPTOP

* Mac OS X
* Version 10.6.8
* Processor: 2.26 GHz Intel Core 2 Duo
* Memory: 2 GB 1067 MHz DDR3

---

## How I was able to find out the type of computer

In MX Linux 23 (with the Live USB), with the command:

```bash
sudo dmidecode -s system-product-name
```

You can find out the model, and it gives me:

```
MacBookPro5,5
```

---

## Testing with

I have tested the following Linux distributions:

* Zorin OS 18 CORE (Ubuntu 24.04), but graphics do not work well, it sometimes freezes
* Zorin OS 17 CORE (Ubuntu 24.04), but graphics do not work well, it sometimes freezes
* MX Linux 23 Fluxbox, but it does not work well, several F keys do not work
* CachyOS (cachyos-handheld-linux-250824), but I could never get into GRUB (it stays for about 20 minutes)
* Manjaro: I installed it and it worked, but after a few months, when updating it since it is a rolling release (if you update it, it always has the latest version of the operating system), it stopped working; it probably installed an incompatible modern kernel.
* antiX-26_x64-full.iso on Ventoy did not boot in GRUB with `Boot in normal mode`



## deepin-desktop-community-23.1-amd64.iso with Balena Etcher 

It did not boot, it does not work

---

## deepin-desktop-community-23.1-amd64.iso with Ventoy 

It did boot, but 4 options appear in Ventoy:

```
Boot in normal mode
Boot in grub2 mode *
File checksum
Return to previous menu
```

I had to choose the option `Boot in grub2 mode` because it did not advance with the first option. Then these appeared 

```
                                    GNU GRUBU Version 2.04

Try Deepin Desktop 23.1
Install Deepin 23.1 with kernel 6.6 desktop
Install Deepin 23.1 with kernel 6.6 desktop (Safe graphics Please use this mode to install if your graphics
Install Deepin 23.1 with kernel 6.12 desktop
Install Deepin 23.1 with kernel 6.12 desktop (Safe graphics, Please use this mode to Install if your graphics
Check SHA256
```

I used this kernel:

```
Install Deepin 23.1 with kernel 6.6 desktop
```

because it is the oldest, and the installation continued; important, it works

- The touchpad works
- Double-click on the touchpad works
