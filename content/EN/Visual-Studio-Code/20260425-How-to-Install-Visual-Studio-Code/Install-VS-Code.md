---
description: "This tutorial teaches you how to install Visual Studio Code on Debian-based distributions such as:"
tags:
  - visual studio code
  - debian
  - mx-linux
  - linux
alternate: ES/Visual-Studio-Code/20260425-Cómo-instalar-Visual-Studio-Code/Instalar-VS-Code
---
# How to install Visual Studio Code on Linux (Debian, Ubuntu, MX Linux 23)

![](images/Cómo-instalar-Visual-Studio-Code-en-Linux.webp)

This tutorial teaches you how to install Visual Studio Code on Debian-based distributions such as:

* MX Linux ✅
* Debian 12 ✅
* Ubuntu ✅
* Etc

---

# Method 1 — Easy installation with `.deb` file (RECOMMENDED)

👉 This is the simplest method and the one recommended by Microsoft.

## Step 1: Download VS Code

Go to the official page:

👉 [https://code.visualstudio.com/download](https://code.visualstudio.com/download)

Download the file:

✔ `.deb (64-bit)`

## Step 2: Install the package

### Installation by right-clicking from the file manager

On your Linux distro there should be some tool available to install deb packages; if so, just right-click and install the deb package, follow the instructions. And just in case I have made a post about how to install deb packages on Linux [here](https://facilitarelsoftwarelibre.blogspot.com/2016/09/instalar-paquetes-deb-con-gdebi.html).

### Installation from terminal:

Open a terminal in the folder where you downloaded the file and run:

```bash
sudo apt install ./code_*.deb
```

## If you are on an old distro

If for some reason it fails, use:

```bash
sudo dpkg -i code_*.deb
sudo apt-get install -f
```

## Step 3: Automatic updates

When you install the `.deb`, automatically:

✔ The official repository is added  
✔ The security key is installed  

You can confirm the official repository by checking the following path from your file manager:

```
/etc/apt/sources.list.d/
```

where the file should be:

```
vscode.sources
```

and if you double-click it you will see its content.

You will also be able to see it when you run:

```bash
sudo apt update
```

Example on my machine it shows like this:

```bash
$ sudo apt update
[sudo] contraseña para wachin:     
Lo siento, pruebe otra vez.
[sudo] contraseña para wachin:     
Obj:1 https://mirror.cedia.org.ec/mx-workspace/mx/repo bookworm InRelease
Obj:2 https://dl.google.com/linux/chrome/deb stable InRelease                                      
Obj:3 http://security.debian.org/debian-security bookworm-security InRelease                       
Obj:4 https://brave-browser-apt-release.s3.brave.com stable InRelease                              
Des:5 http://deb.debian.org/debian bookworm-updates InRelease [55,4 kB]                            
Obj:6 https://dl.google.com/linux/chrome-stable/deb stable InRelease                               
Obj:7 http://deb.debian.org/debian bookworm InRelease                                              
Obj:8 https://downloads.cursor.com/aptrepo stable InRelease                                        
Obj:9 https://packages.microsoft.com/repos/code stable InRelease                  
Descargados 55,4 kB en 2s (35,2 kB/s)
Leyendo lista de paquetes... Hecho
Creando árbol de dependencias... Hecho
Leyendo la información de estado... Hecho
Todos los paquetes están actualizados.
```

As you can see, this line is there:

```
https://packages.microsoft.com/repos/code stable InRelease 
```

If you wish, you can go there from the web browser:

[https://packages.microsoft.com/repos/code](https://packages.microsoft.com/repos/code)

and follow this path:

pool > main > c > code

and look for the most recent date, for example as of April 27, 2026 I see this date:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg9LG4uSb9x_9sTmlZLoCJI-Dy9kfluXS6owpFwu2f7GTmOivrFKhpv8Gf2EtPKZDCqsuS5Ur1RrCDl-XPeZRyI1HWAPIfhy49abxDx3BOvy9N6RyVxZfpL0d1d-aTUYXjl45pJc4AKsO4d1cJpeZPkPDo1uRC4v6_mNejhjx51qcAs4FmHQ-fEqEJ_98A/s1048/01%20La%20versión%20de%20VS%20Code%20del%2022%20de%20Abril%202026.png)

and I have in the program:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiT6XG4XsS9nIynifWNXql0uw8RQs_oH0KTULMTgJ003Q3iVMjtuu9-fCDOlUGVuISBgH9XLfcx4-wfFyYcqjPbBcMSwcXEykQXZ6UhWjP54lYcGf7OLfXPWc9W_NJ051_VN0aOnWK-5K5QP8HcJphMqeRvBEqO1CO-P0Tl85Wml1hj2ePGG3GuJgcTYaQ/s648/02%20La%20versión%201.117.0%20de%20VS%20Code%20del%2022%20de%20Abril%202026.png)

VS Code will update when you run `sudo apt install update && sudo apt install upgrade` or from Synaptic when reloading the repositories and marking the updates and applying them, or from your Linux Operating System with some automatic update system, **but when they send the update for Linux**, for that reason when you are using **Visual Studio Code** it is possible that some day a message appears saying that a new version is available, but if you try to install it from the System packages it may not appear, do not worry, the solution is to wait until they send it for Linux.

---


# Method 2 — Manual repository installation (Optional)

This method is more technical, in case someone does not want to install the deb and only wants to install it from the command line:

## Step 1: Install security key

```bash
sudo apt-get install wget gpg &&
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > microsoft.gpg &&
sudo install -D -o root -g root -m 644 microsoft.gpg /usr/share/keyrings/microsoft.gpg &&
rm -f microsoft.gpg
```

## Step 2: Add repository

Only if you know how to use **nano** put:

```bash
sudo nano /etc/apt/sources.list.d/vscode.sources
```

And paste this:

```
Types: deb
URIs: https://packages.microsoft.com/repos/code
Suites: stable
Components: main
Architectures: amd64,arm64,armhf
Signed-By: /usr/share/keyrings/microsoft.gpg
```

Save and close (By the way I have made a tutorial on how to use [nano](https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html))

but if you don't know how to use **nano**, faster use **Gedit**, which has always worked well for me for terminal things with superuser permissions; if you don't have it installed, install it:

```bash
sudo apt install gedit
```

and then:

```bash
sudo gedit /etc/apt/sources.list.d/vscode.sources
```

put the previous content, and Save and close.

## Step 3: Install VS Code

```bash
sudo apt install apt-transport-https &&
sudo apt update &&
sudo apt install code
```

# ▶️ Run Visual Studio Code

From terminal:

```bash
code
```

Or from the applications menu.

# 🔁 Updates

To update:

```bash
sudo apt update && sudo apt upgrade
```

---

# Note 

On Microsoft's site there is a message that says:

👉 Due to the manual signing process and the publishing system we use, the Debian repository might be delayed by up to three hours and not get the latest version of VS Code immediately.

---

# Problems with VS Code on Linux with X11 WM

If you use a minimalist x11 Window Manager such as:

- JWM
- Fluxbobx
- Openbox
- iceWM
- etc, etc

it is possible that some extension does not work, especially if you have installed and configured it yourself; for example for Fluxbox I found a solution:

**Visual Studio Code does not start, does not work with the CodeGeeX extension in Fluxbox**  
[https://facilitarelsoftwarelibre.blogspot.com/2026/04/visual-studio-code-no-arranca-no-funciona-con-la-extension-codegeex-en-fluxbox.html](https://facilitarelsoftwarelibre.blogspot.com/2026/04/visual-studio-code-no-arranca-no-funciona-con-la-extension-codegeex-en-fluxbox.html)

---

God bless you

---
