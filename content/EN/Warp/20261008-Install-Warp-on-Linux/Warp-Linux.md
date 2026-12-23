---
description: "If you are looking for a modern terminal for Linux that combines the power of the command line with artificial intelligence features, Warp is a…"
tags:
  - appimage
  - debian
  - ubuntu
  - linux
alternate: ES/Warp/20261008-Instalar-Warp-en-Linux/Warp-Linux
---
# How to install Warp Terminal on Linux from the `.deb` package and leave it ready to use

![](images/Portada.webp)

If you are looking for a modern terminal for Linux that combines the power of the command line with artificial intelligence features, **Warp** is an option worth trying. In this entry I explain step by step how to install it from the official `.deb` package, how to sign in, and how to adjust the interface so it does not look giant (a very common problem on Linux, especially in X11 environments).

> **Note:** This tutorial is intended for Debian/Ubuntu-based distributions and derivatives, which are the ones that use `.deb` packages. If you use another distro, check Warp's downloads section to see the available formats.

---

## Step 1: Download the `.deb` package

1. Open your browser and go to the official downloads page:  
   **https://www.warp.dev/download**

2. Look for the **Linux** section.

3. You will see different download options (`.deb`, `.rpm`, AppImage, etc.). Choose the **`.deb`** package, which is the native format for Debian, Ubuntu, Linux Mint, Pop!_OS, and other derivative distros.

4. Save the file in your downloads folder or wherever you prefer.

---

## Step 2: Install the package

Open a terminal (it can be your current terminal; it does not need to be Warp yet) and navigate to the folder where you downloaded the file. Then run:

```bash
sudo dpkg -i nombre-del-archivo.deb
```

Replace `nombre-del-archivo.deb` with the real name of the package you downloaded.

If `dpkg` complains about missing dependencies, you can resolve it with:

```bash
sudo apt-get install -f
```

This will automatically install any library that Warp needs and that was not already on your system.

Once it finishes, you can launch Warp from your desktop environment's applications menu or by typing `warp-terminal` in the terminal.

---

## Step 3: Sign in to Warp

The first time you open Warp, it will ask you to **sign in**. This is normal: Warp uses an account to sync your preferences and enable its AI-based features.

The process is simple:

1. Warp will automatically open your **web browser** on the authentication page.
2. Sign in with the method you prefer (email, Google, GitHub, etc.).
3. When the browser confirms authentication, return to Warp: the application will detect that you are already logged in and continue with the initial setup.

If for some reason the browser does not open by itself, Warp usually shows a link that you can copy and paste manually.

---

## Step 4: Adjust the zoom if the interface looks giant

This is a very important detail, because in many Linux installations Warp's interface appears **too large**, with letters and menus several times bigger than normal. This happens especially on systems with fractional scaling or in X11 environments such as Fluxbox, i3, Openbox, etc.

The solution is inside the application itself and is very easy:

1. Once inside Warp, look at the **top right corner** of the window. You will see the **logo or avatar of your user**.
2. Click there to open the menu.
3. Select **"Settings"**.
4. Inside the settings, look for the **"Appearance"** section.
5. Find the **"Zoom"** option. You will see a percentage selector.
6. Choose the percentage that best suits your screen. A value of **50%** usually works well on HiDPI screens or with system scaling, although you can try other values until you find the one that is comfortable for you.

The change applies instantly and affects **the entire interface**: menus, tabs, panels, and text. You do not need to restart Warp.

---

## Final tips

- If you update Warp later with `sudo dpkg -i` over a new version, your settings (including zoom) are preserved.
- If at some point you want to reset the configuration, you can do so from the same *Settings* menu.
- Warp has integration with Thunar and other file managers through custom actions. If you are interested in opening Warp directly in the folder you are viewing, I recommend looking into **Thunar's custom actions**; it is a very practical combination.

---
