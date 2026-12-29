---
description: "How to add a context menu to Dolphin to run Python scripts with python3, using a .desktop file in ServiceMenus (Debian 12)."
tags:
  - dolphin
  - python
  - context menu
  - kde
  - debian 12
alternate: ES/Dolphin/20240801-menu-dolphin-para-python/ejecutar-scripts
---
# Add an option / menu to Dolphin to run / launch Python scripts (Debian 12)

**Source:** https://facilitarelsoftwarelibre.blogspot.com/2024/08/anadir-dolphin-una-opcion-para-ejecutar-scrpts-en-python.html

---

![](images/image_001.webp)

I am using some programs with a graphical interface that I have created; they are simple Python scripts with tkinter and I launch them, for example, as shown in the image

to do that we need:

## Dependencies

You need to have Dolphin installed; if you use some KDE Linux or a Linux based on it you do not need to do anything, but if not, install it like this:

**Correctly install Dolphin File Manager on MX Linux, antiX based on Debian in non-KDE environments (maybe based on Ubuntu too)**

<https://facilitarelsoftwarelibre.blogspot.com/2019/11/instalar-correctamente-dolphin-en-entornos-no-kde.html>

## Installation

1.) First, check where you should install the script:   

    kf5-config --path services

it should appear like this

![](images/image_002.webp)

> wachin@debian12:~$ kf5-config --path services   
> /home/wachin/.local/share/kservices5/:/usr/share/kservices5/

which is fine, only the "ServiceMenus" folder is missing, which we see is not created; well, it could be created, in this case as it is not, to create it I put:

    mkdir -p ~/.local/share/kservices5/ServiceMenus

2.) Now create the file:   

    gedit ~/.local/share/kservices5/ServiceMenus/run_python_script.desktop

If you want you can use nano, see the following tutorial on how to use it -just change the editor to nano-: 

[How to use nano in the Linux terminal to edit text files](https://facilitarelsoftwarelibre.blogspot.com/2024/08/como-usar-nano-en-linux.html)

3.) Copy and paste the following content:

    [Desktop Entry]
    ServiceTypes=KonqPopupMenu/Plugin,application/x-python,text/x-python
    Actions=RunPythonScript
    Type=Service
    X-KDE-Priority=TopLevel

    [Desktop Action RunPythonScript]
    Name=Run Python Script
    Icon=python
    Exec=python3 %f

4.) Save the file and close

5.) Set the correct permissions:   

    chmod 644 ~/.local/share/kservices5/ServiceMenus/run_python_script.desktop

Or you can also set execute permission with right click > Properties > permissions tab. Now you should see the menu when you right-click on any file ending in .py

## Explanation of each line of the .desktop file

The first line:

    [Desktop Entry]

Indicates the start of the desktop entry.

    ServiceTypes=KonqPopupMenu/Plugin,application/x-python,text/x-python

Defines the service types and [MIME](https://facilitarelsoftwarelibre.blogspot.com/2024/05/que-son-los-archivos-mime-type-en-linux.html) to which this menu applies.

    Actions=RunPythonScript

Specifies the name of the action that will be defined later.

    Type=Service

Indicates that this is a service.

    X-KDE-Priority=TopLevel

Sets the priority of the menu at the top level.

    [Desktop Action RunPythonScript]

Starts the definition of the action "RunPythonScript".

    Name=Run Python Script

The name that will appear in the context menu.

    Icon=python

The icon that will be shown next to the menu option, which works with the Papirus icon theme.

    Exec=python3 %f

The command that will be executed. %f represents the selected file.

## Usage:

  1. Right-click on a .py file in Dolphin.
  2. You will see the "Run Python Script" option in the context menu.
  3. Click on this option to run the script.

## About the icon:

For the icon to work correctly, you need the Papirus icon theme. If you use MX Linux it should be pre-installed, but if not you can install it with:

    sudo apt install papirus-icon-theme

If you use Debian, if you want you can [install the MX Linux repositories](https://facilitarelsoftwarelibre.blogspot.com/2023/11/como-anadir-el-repositorio-de-mx-linux-en-basados-en-debian.html) because it is there. 

For the other distributions see:

<https://github.com/PapirusDevelopmentTeam/papirus-icon-theme/>

This theme provides Python icons in several sizes in the following paths: 

/usr/share/icons/Papirus/16x16/apps/python.svg  
/usr/share/icons/Papirus/22x22/apps/python.svg  
/usr/share/icons/Papirus/24x24/apps/python.svg  
/usr/share/icons/Papirus/32x32/apps/python.svg  
/usr/share/icons/Papirus/48x48/apps/python.svg  
/usr/share/icons/Papirus/64x64/apps/python.svg  
/usr/share/icons/Papirus/96x96/apps/python.svg  
/usr/share/icons/Papirus/128x128/apps/python.svg 

And you must select in your Linux distribution to use Papirus as the icon theme. 

If you use Fluxbox or another x11 Window Manager you must use **qt5ct** and in the "icon theme" tab choose it and **Apply** and **OK**.

After installation, restart Dolphin or log out and log back in for the changes to take effect.

God bless you
