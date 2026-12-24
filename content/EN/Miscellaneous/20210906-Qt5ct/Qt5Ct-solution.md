---
description: "If you are a user of some Linux distribution and the computer does not have enough resources you can install a lightweight window manager such as:"
tags:
  - debian
  - ubuntu
  - mx-linux
  - linux
alternate: ES/Varios/20210906-Qt5ct/Qt5Ct-solución
---
# Qt5ct does not configure my KDE Qt5 applications, e.g. the Dolphin File Manager, Kdenlive, Kate, Ksnip, etc

![](images/Portada.webp)

**Updated 20260409:** 

## **Who this tutorial is for**

If you are a user of some Linux distribution and the computer does not have enough resources you can install a lightweight window manager such as:

-   Fluxbox
-   JWM
-   Openbox
-   iceWM, etc. 

but for programs written in Qt you will need to be able to configure their themes and icons so they look good, for example the Dolphin file manager (and other applications written in Qt), and it may appear without icons [Dolphin File Manager](https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html) 

**Note:** Most programs use qt5ct, there may be one that needs qt6ct, for example I have made some programs written in Qt6 and there I do install qt6ct to choose, for example, the dark theme, but this is on non-KDE desktops.


### Install qt5ct

First update the repositories and the packages

sudo apt update && sudo apt upgrade 

Install it from the terminal with:

```bash
sudo apt install qt5ct 
```

most programs use Qt5

### Example of a problem with Qt programs 

I tell you that not only if one installs lightweight window managers like iceWM, JWM, Fluxbox, Openbox, etc. do you have to install qt5ct, but also in MX Linux 23 of 64 or 32 bits in the XFCE version the program gives me problems:

-   Ksnip

because it sometimes freezes

Also I cannot customize the fonts in the video editing program:

-   Kdenlive

which is crucial for me because I must make the letters smaller due to my personal monitor configuration

also if it cannot be configured you cannot customize programs like:

-   Dolphin
-   Kate

---

## Solution on MX Linux 23 XFCE: qt5ct does not recognize QT_QPA_PLATFORMTHEME (it stays on gtk2)

If you are using MX Linux with the XFCE environment and when opening qt5ct you see this message:

```
The application is not configured correctly  
The QT_QPA_PLATFORMTHEME environment variable is not set (required value: qt5ct)
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiw1Gky4DkCbK3xzR7IMZ5GuzClHT1zkCdThvYsvnHEp6GcHM0xNDJQRoY78KdLln6qzJ0W3cd6wscovC8enxM_KneIljJowuhTWITNwKnsIGw8dIjdOpQPMcXZJMc1MbyXIxyCA1B0d_I/s16000/20210906-223246+Qt5Ct+The+application+is+not+configured+correctly.png)

even though you have correctly added in `.profile` (which used to work on MX Linux 19, 21 — below in the post are those configurations):

```bash
export QT_QPA_PLATFORMTHEME=qt5ct
```

and when verifying you see this:

```bash
echo $QT_QPA_PLATFORMTHEME

```

it gives you this:

```bash
gtk2
```

which means that qt5ct is not being used

👉 then this tutorial is exactly for you.

---

## ❗ What is really happening?

On MX Linux 23 XFCE, the system **automatically overwrites** the variable:

```
QT_QPA_PLATFORMTHEME
```

This is done by an internal system script that forces the value:

```
gtk2
```

👉 That is, **even if you configure qt5ct, MX Linux ignores it** and applies its own configuration.

---

## 🔍 Where does this happen?

MX Linux 23 uses [a script in](https://github.com/MX-Linux/desktop-defaults-xfce-mx/blob/main/56xfce4-qtconfig):

```
/etc/X11/Xsession.d/56xfce4-qtconfig
```

This script:

* Detects that you are using XFCE
* Automatically sets `QT_QPA_PLATFORMTHEME=gtk2`
* Overwrites any previous configuration

But it also has a built-in solution 👇

---

## ✅ CORRECT SOLUTION (the official way on MX Linux)

MX Linux allows you to change this behavior through a user configuration file.

### Step 1: Create the folder (if it does not exist)

With the following command, the "MX-Linux" folder will be created inside "config" if it does not exist, and if it already exists do not worry, no change will be made:

```bash
mkdir -p ~/.config/MX-Linux
```

### Step 2: Create the configuration file

put the following command which will create the qt_plugin.conf file and write "qt5ct" inside it:

```bash
printf 'qt5ct\n' > ~/.config/MX-Linux/qt_plugin.conf
```

---

### Step 3: Log out COMPLETELY

⚠️ Important: restarting the terminal is not enough.

You must:

* Log out from the menu
* Log back in

---

### Step 4: Verify

```bash
echo $QT_QPA_PLATFORMTHEME
```

It should show:

```bash
qt5ct
```

---

## Result

Now you will be able to open:

```bash
qt5ct
```

without errors, and correctly configure:

* Qt Theme
* Icons
* Fonts
* Visual style

---

## ⚠️ Relation to application problems (e.g. Ksnip)

This problem is not just cosmetic.

Qt applications such as:

* Ksnip

can:

* freeze
* behave strangely
* fail to integrate with GTK

👉 This happens because the system forces the use of `gtk2`, which is an old technology.

By switching to `qt5ct`, many of these instabilities disappear.

### How to change the icon theme for KDE applications like e.g. Dolphin?

There you must go to the "Icon Theme" tab:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhGak_DGb4ubAAOvgM_qt84TET_PTA3XdAlM4hAagB5em5d3n6bm1fZgthGRwSc60QGGDKCWIo8BYi7oHut9HANY8Y4i83NEMdSNqxEyr4nMGQUZU7CzEXNqPZLsPT_6V5q4hP0Xh_2O6M/s640/2019-01-29_11-09-43.png)

by default the icon theme is Adwaita (which has no icons for any of the KDE applications), you must set it to "Breeze" (the one we just installed with breeze) or "Oxygen":

**Breeze icon theme**

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEkt4jXVTTsEWDTeiDL0KGW1WsBmLCCzOh5oGzj23my8_d_V1-NbcUbRvw71gPAYs9B02OWV7q8AeaTxvkKUi_5SFhAhdHBw4UQEvntnEmBs1aEsEtpooyay8Dzctdv4hdF7YyA8pZm7M/s640/2019-01-29_11-12-08.png)

This is how it looks:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhlLSzicaQUBaMv9wMXXOysg-dqFeXYEJul2EoEXUiCbQ3_pVx-j5IApjZvas55ffetbIwAb38l7oGOpcQIQ9_pO3WoGkHf7y3XPcxcD7AG3iiZzpJv1TmF0fjaEHOYjtuI-YyzFVF8Fa8/s16000/2019-01-29_11-15-49.png)

**Oxygen icon theme**

This is how it looks:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjI5aKNooajNVT3grP9Ttgx117Jx9kh8EHL4Sc-0vWW8TNE6rYv8ac0x438cIl6f0-SYauZpe2tVS1FjbRNz0xO5ppkHse_tySg-MDGmGyFQ3Il66bfu6y3EaE7MS0ky4sryvx-BiQUDHI/s16000/2019-01-29_11-16-46.png)

### Choosing another type of typeface

Configuring the type of fonts used, for example FreeSans which I like a lot (there are fonts that even if you use, for example, size 9, have a different size from another type of font, for example DejaVu Sans):

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcnKyLeLHZT8oHcUtKuCFmru5GsLxXfw0OyzEXadx8V5C8E9r6Gn5hzvT8U7B2k3UN26hp-_5b5cz6f6HGEO-g5WsFTBstQRrf60TdDseLHTNgHqku3_pV8-skoH8OseeMSe1esHf15wuktDuVUOPzxvS9SL1L5M9U37K4Bfs7UCeT1YfjkwLxjBu2Ssw/s648/Qt5Ct%20fuentes%20FreeSans.png)


### Customized Kdenlive

Kdenlive does not fit well on the screen I use, so I have to customize it, and it turns out well like this:

- In qt5ct, FreeSans 9 fonts
- Preferences > Color Schemes: Breeze Light
- Preferences > Style: windows

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjz04CDe__VHCpty3fX882h21El3k6qL7ehu2mGMhMGxKqicVOQYz5ow-fCfbHD027lHCfI-6Ik7OKEq9mw3NVY9iKX8GbpQ7YFkRnqYnsPUDP6Xm2h5G-xNeofjvi_AS-K7PAGuTA9akl0QrtyNGztQYAb0cdgoyfGAiNmmhzLjxk787f1Q1_cT0c4gwc/s1359/Kdenlive%20con%20FreeSans%209,%20Esquemas%20de%20color%20Brisa%20claro,%20Estilo%20windows.png)

### References

**Configure Qt5 Application Style, Icons, Fonts And More With Qt5ct ~ Web Upd8: Ubuntu / Linux blog**  
[http://www.webupd8.org/2015/11/configure-qt5-application-style-icons.html](http://www.webupd8.org/2015/11/configure-qt5-application-style-icons.html)  

**desktop-defaults-xfce-mx /56xfce4-qtconfig**   
[https://github.com/MX-Linux/desktop-defaults-xfce-mx/blob/main/56xfce4-qtconfig](https://github.com/MX-Linux/desktop-defaults-xfce-mx/blob/main/56xfce4-qtconfig)  
You can review it to understand how XFCE is detected, `gtk2` is set by default, and overriding is allowed through `qt_plugin.conf`.  

---

## SOLUTION TO FIX IN .PROFILE FOR MX Linux 19, 21, antiX 19, 21, Debian 10, 11

In some file manager, show hidden files and open the file (I opened it with Gedit):

`.profile`

![](https://blogger.googleusercontent.com/img/a/AVvXsEgtUVEujR1SUtxtfEF7iNT9ujlsQjzUvpDX0FF01Z60GDrEwANfO3nHrhDBnrMAUKC3MzK55_1ze1PQXLh24iIioXh4bN1u1F2NyMnvWwhCVyEjbrzswZF7EgpAErphFzBBc8Vp6F6LUdjWTXRr73U9V5pAbmBkA8-oNCa0donZvYJD9mv_3slT4p55=s16000)

there:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgTtSRvrItFXqBB4Lbnx-IYmG3LYMzsbmovo7Cuh3dDU2O6CfHQAsCBVKJyO9JwXS4iUUBwkaZfRKYqF6_PcoOcKdw2LM9oY_kcP3Aa1sq6JgugFXs39yyooNP8_vE_-Rz_ckRUEsLs4680sH-pmBBK9ReluSS-5jK78SIK_i-YLoehIlbGUrsPc2BG=s16000)

there put the following:

```bash
export QT_QPA_PLATFORMTHEME="qt5ct"
```

it should look like this:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhds_Cuhibj-FD46Kp1D5j5Cstxxdx5L2efmwxvujetses0q7evLvVzSvNX3iWnOV6sT3gDkSjpPj5ClYqWNpjLI56rlW6UDz3OeK5Vf3QnpQbCM_iMP7lP0YMDE_vzAekn3Qhrr5WdI4qFEZX-PIYqbFsFinOcRz9JbCWl4Gm_zzkKQIVC2IjR8V5z=s16000)

and save and close

Log out and log back in

Open Qt5Ct, you can launch it if you have it installed from the terminal like this:

```bash
qt5ct
```

or it is also among your applications

and you will see that it works

---

God bless you

---

## References

**[Solved] Getting qt5ct and QT5 themes to work**  
[https://bbs.archlinux.org/viewtopic.php?pid=1930885#p1930885](https://bbs.archlinux.org/viewtopic.php?pid=1930885#p1930885)
